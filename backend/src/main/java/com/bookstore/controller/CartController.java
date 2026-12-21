package com.bookstore.controller;

import com.bookstore.dto.request.*;
import com.bookstore.dto.response.CartResponse;
import com.bookstore.entity.User;
import com.bookstore.service.CartService;
import com.bookstore.service.UserService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class CartController {

    private final CartService cartService;
    private final UserService userService;

    @GetMapping
    public ResponseEntity<CartResponse> getCart(@AuthenticationPrincipal UserDetails principal) {
        Long userId = resolveUserId(principal);
        return ResponseEntity.ok(cartService.getCart(userId));
    }

    @PostMapping("/items")
    public ResponseEntity<CartResponse> addItem(@AuthenticationPrincipal UserDetails principal,
                                                 @Valid @RequestBody AddToCartRequest request) {
        Long userId = resolveUserId(principal);
        return ResponseEntity.ok(cartService.addItem(userId, request));
    }

    @PutMapping("/items/{itemId}")
    public ResponseEntity<CartResponse> updateItem(@AuthenticationPrincipal UserDetails principal,
                                                    @PathVariable Long itemId,
                                                    @Valid @RequestBody UpdateCartItemRequest request) {
        Long userId = resolveUserId(principal);
        return ResponseEntity.ok(cartService.updateItem(userId, itemId, request));
    }

    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<CartResponse> removeItem(@AuthenticationPrincipal UserDetails principal,
                                                    @PathVariable Long itemId) {
        Long userId = resolveUserId(principal);
        return ResponseEntity.ok(cartService.removeItem(userId, itemId));
    }

    @PostMapping("/buy-again/{orderId}")
    public ResponseEntity<CartResponse> buyAgain(@AuthenticationPrincipal UserDetails principal,
                                                  @PathVariable Long orderId) {
        Long userId = resolveUserId(principal);
        return ResponseEntity.ok(cartService.buyAgain(userId, orderId));
    }

    private Long resolveUserId(UserDetails principal) {
        User user = userService.getCurrentUser(principal.getUsername());
        return user.getId();
    }
}
