package com.bookstore.controller;

import com.bookstore.dto.request.AddressRequest;
import com.bookstore.dto.response.OrderResponse;
import com.bookstore.entity.*;
import com.bookstore.service.UserService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public ResponseEntity<Map<String, Object>> getProfile(@AuthenticationPrincipal UserDetails principal) {
        User user = userService.getCurrentUser(principal.getUsername());
        Map<String, Object> resp = new LinkedHashMap<>();
        resp.put("id", user.getId());
        resp.put("name", user.getName());
        resp.put("email", user.getEmail());
        resp.put("createdAt", user.getCreatedAt());
        return ResponseEntity.ok(resp);
    }

    @GetMapping("/me/addresses")
    public ResponseEntity<List<OrderResponse.AddressResponse>> getAddresses(
            @AuthenticationPrincipal UserDetails principal) {
        User user = userService.getCurrentUser(principal.getUsername());
        List<Address> addresses = userService.getAddresses(user.getId());
        List<OrderResponse.AddressResponse> result = addresses.stream()
                .map(userService::toAddressResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(result);
    }

    @PostMapping("/me/addresses")
    public ResponseEntity<OrderResponse.AddressResponse> addAddress(
            @AuthenticationPrincipal UserDetails principal,
            @Valid @RequestBody AddressRequest request) {
        User user = userService.getCurrentUser(principal.getUsername());
        Address address = userService.addAddress(user.getId(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(userService.toAddressResponse(address));
    }

    @GetMapping("/me/gift-points")
    public ResponseEntity<Map<String, Object>> getGiftPoints(@AuthenticationPrincipal UserDetails principal) {
        User user = userService.getCurrentUser(principal.getUsername());
        GiftPoints gp = userService.getGiftPoints(user.getId());
        Map<String, Object> resp = new LinkedHashMap<>();
        resp.put("userId", user.getId());
        resp.put("balance", gp.getBalance());
        resp.put("lifetimeEarned", gp.getLifetimeEarned());
        return ResponseEntity.ok(resp);
    }
}
