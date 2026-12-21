package com.bookstore.service;

import com.bookstore.entity.*;
import com.bookstore.exception.BusinessException;
import com.bookstore.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    @Mock private OrderRepository orderRepository;
    @Mock private CartRepository cartRepository;
    @Mock private AddressRepository addressRepository;
    @Mock private GiftPointsRepository giftPointsRepository;
    @Mock private BookService bookService;
    @Mock private CartService cartService;

    @InjectMocks
    private OrderService orderService;

    private User sampleUser;
    private Order sampleOrder;

    @BeforeEach
    void setUp() {
        sampleUser = User.builder().id(1L).email("arjun@demo.com").build();
        sampleOrder = Order.builder()
                .id(10L)
                .user(sampleUser)
                .status(Order.OrderStatus.CONFIRMED)
                .totalAmount(BigDecimal.valueOf(699))
                .giftPointsUsed(0)
                .createdAt(LocalDateTime.now())
                .items(new java.util.ArrayList<>())
                .build();
    }

    @Test
    void cancel_withinWindow_succeeds() {
        when(orderRepository.findById(10L)).thenReturn(Optional.of(sampleOrder));
        when(orderRepository.save(any())).thenReturn(sampleOrder);

        orderService.cancel(10L, 1L);

        verify(orderRepository).save(argThat(o -> o.getStatus() == Order.OrderStatus.CANCELLED));
    }

    @Test
    void cancel_outsideWindow_throwsBusinessException() {
        sampleOrder.setCreatedAt(LocalDateTime.now().minusHours(50));
        when(orderRepository.findById(10L)).thenReturn(Optional.of(sampleOrder));

        assertThatThrownBy(() -> orderService.cancel(10L, 1L))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("48 hours");
    }

    @Test
    void cancel_wrongUser_throwsBusinessException() {
        when(orderRepository.findById(10L)).thenReturn(Optional.of(sampleOrder));

        assertThatThrownBy(() -> orderService.cancel(10L, 999L))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("Access denied");
    }
}
