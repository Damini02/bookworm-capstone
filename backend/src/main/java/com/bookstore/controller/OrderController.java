package com.bookstore.controller;

import com.bookstore.dto.request.*;
import com.bookstore.dto.response.OrderResponse;
import com.bookstore.entity.User;
import com.bookstore.service.OrderService;
import com.bookstore.service.UserService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class OrderController {

    private final OrderService orderService;
    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<OrderResponse>> list(@AuthenticationPrincipal UserDetails principal) {
        Long userId = resolveUserId(principal);
        return ResponseEntity.ok(orderService.listOrders(userId));
    }

    @PostMapping
    public ResponseEntity<OrderResponse> placeOrder(@AuthenticationPrincipal UserDetails principal,
                                                     @Valid @RequestBody PlaceOrderRequest request) {
        Long userId = resolveUserId(principal);
        return ResponseEntity.status(HttpStatus.CREATED).body(orderService.placeOrder(userId, request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrderResponse> getById(@AuthenticationPrincipal UserDetails principal,
                                                  @PathVariable Long id) {
        Long userId = resolveUserId(principal);
        return ResponseEntity.ok(orderService.getById(id, userId));
    }

    @PostMapping("/{id}/pay")
    public ResponseEntity<OrderResponse> pay(@AuthenticationPrincipal UserDetails principal,
                                              @PathVariable Long id,
                                              @Valid @RequestBody PaymentRequest request) {
        Long userId = resolveUserId(principal);
        return ResponseEntity.ok(orderService.pay(id, userId, request));
    }

    @PatchMapping("/{id}/cancel")
    public ResponseEntity<OrderResponse> cancel(@AuthenticationPrincipal UserDetails principal,
                                                 @PathVariable Long id) {
        Long userId = resolveUserId(principal);
        return ResponseEntity.ok(orderService.cancel(id, userId));
    }

    private Long resolveUserId(UserDetails principal) {
        User user = userService.getCurrentUser(principal.getUsername());
        return user.getId();
    }
}
