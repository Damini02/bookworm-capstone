package com.bookstore.service;

import com.bookstore.dto.request.PaymentRequest;
import com.bookstore.dto.request.PlaceOrderRequest;
import com.bookstore.dto.response.OrderResponse;
import com.bookstore.entity.*;
import com.bookstore.exception.BusinessException;
import com.bookstore.exception.ResourceNotFoundException;
import com.bookstore.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final AddressRepository addressRepository;
    private final GiftPointsRepository giftPointsRepository;
    private final UserRepository userRepository;
    private final BookService bookService;
    private final CartService cartService;

    public List<OrderResponse> listOrders(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public OrderResponse getById(Long orderId, Long userId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + orderId));
        if (!order.getUser().getId().equals(userId)) {
            throw new BusinessException("Access denied");
        }
        return toResponse(order);
    }

    @Transactional
    public OrderResponse placeOrder(Long userId, PlaceOrderRequest request) {
        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new BusinessException("Cart is empty"));
        if (cart.getItems().isEmpty()) {
            throw new BusinessException("Cart is empty");
        }

        Address address = addressRepository.findById(request.getAddressId())
                .orElseThrow(() -> new ResourceNotFoundException("Address not found"));

        // Calculate totals
        BigDecimal subtotal = cart.getItems().stream()
                .map(i -> i.getUnitPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Handle gift points
        int pointsToRedeem = request.getGiftPointsToRedeem();
        GiftPoints gp = giftPointsRepository.findByUserId(userId).orElse(null);
        if (pointsToRedeem > 0) {
            if (gp == null || gp.getBalance() < pointsToRedeem) {
                throw new BusinessException("Insufficient gift points");
            }
            gp.setBalance(gp.getBalance() - pointsToRedeem);
            giftPointsRepository.save(gp);
        }

        BigDecimal discount = BigDecimal.valueOf(pointsToRedeem);
        BigDecimal total = subtotal.subtract(discount).max(BigDecimal.ZERO);

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Order order = Order.builder()
                .user(user)
                .deliveryAddress(address)
                .status(Order.OrderStatus.PENDING)
                .totalAmount(total)
                .giftPointsUsed(pointsToRedeem)
                .build();

        // Build order items
        List<OrderItem> orderItems = cart.getItems().stream().map(ci -> OrderItem.builder()
                .order(order)
                .book(ci.getBook())
                .quantity(ci.getQuantity())
                .unitPrice(ci.getUnitPrice())
                .build()).collect(Collectors.toList());
        order.getItems().addAll(orderItems);

        Order saved = orderRepository.save(order);

        // Clear cart
        cartService.clearCart(cart);

        return toResponse(saved);
    }

    @Transactional
    public OrderResponse pay(Long orderId, Long userId, PaymentRequest request) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + orderId));
        if (!order.getUser().getId().equals(userId)) {
            throw new BusinessException("Access denied");
        }
        order.setStatus(Order.OrderStatus.CONFIRMED);
        order.setPaymentMethod(request.getPaymentMethod());
        order.setCardMasked(request.getCardNumberMasked());

        // Award gift points: 1 point per ₹10 spent
        int earnedPoints = order.getTotalAmount().intValue() / 10;
        if (earnedPoints > 0) {
            GiftPoints gp = giftPointsRepository.findByUserId(userId)
                    .orElse(GiftPoints.builder().user(order.getUser()).balance(0).lifetimeEarned(0).build());
            gp.setBalance(gp.getBalance() + earnedPoints);
            gp.setLifetimeEarned(gp.getLifetimeEarned() + earnedPoints);
            giftPointsRepository.save(gp);
        }

        return toResponse(orderRepository.save(order));
    }

    @Transactional
    public OrderResponse cancel(Long orderId, Long userId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + orderId));
        if (!order.getUser().getId().equals(userId)) {
            throw new BusinessException("Access denied");
        }
        if (order.getStatus() == Order.OrderStatus.CANCELLED ||
                order.getStatus() == Order.OrderStatus.DELIVERED) {
            throw new BusinessException("Cannot cancel this order");
        }
        LocalDateTime cutoff = order.getCreatedAt().plusHours(48);
        if (LocalDateTime.now().isAfter(cutoff)) {
            throw new BusinessException("Cancellation window (48 hours) has expired");
        }

        // Refund gift points if used
        if (order.getGiftPointsUsed() != null && order.getGiftPointsUsed() > 0) {
            giftPointsRepository.findByUserId(userId).ifPresent(gp -> {
                gp.setBalance(gp.getBalance() + order.getGiftPointsUsed());
                giftPointsRepository.save(gp);
            });
        }

        order.setStatus(Order.OrderStatus.CANCELLED);
        return toResponse(orderRepository.save(order));
    }

    private OrderResponse toResponse(Order order) {
        List<OrderResponse.OrderItemResponse> items = order.getItems().stream().map(oi -> {
            BigDecimal subtotal = oi.getUnitPrice().multiply(BigDecimal.valueOf(oi.getQuantity()));
            return OrderResponse.OrderItemResponse.builder()
                    .id(oi.getId())
                    .book(bookService.toSummary(oi.getBook()))
                    .quantity(oi.getQuantity())
                    .unitPrice(oi.getUnitPrice())
                    .subtotal(subtotal)
                    .build();
        }).collect(Collectors.toList());

        OrderResponse.AddressResponse addr = null;
        if (order.getDeliveryAddress() != null) {
            Address a = order.getDeliveryAddress();
            addr = OrderResponse.AddressResponse.builder()
                    .id(a.getId()).label(a.getLabel()).recipientName(a.getRecipientName())
                    .street(a.getStreet()).city(a.getCity()).state(a.getState())
                    .postalCode(a.getPostalCode()).country(a.getCountry()).phone(a.getPhone())
                    .build();
        }

        return OrderResponse.builder()
                .id(order.getId())
                .status(order.getStatus().name())
                .totalAmount(order.getTotalAmount())
                .giftPointsUsed(order.getGiftPointsUsed())
                .paymentMethod(order.getPaymentMethod())
                .cardMasked(order.getCardMasked())
                .createdAt(order.getCreatedAt())
                .items(items)
                .deliveryAddress(addr)
                .build();
    }
}
