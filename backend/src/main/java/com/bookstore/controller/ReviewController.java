package com.bookstore.controller;

import com.bookstore.dto.request.ReviewRequest;
import com.bookstore.entity.Review;
import com.bookstore.entity.User;
import com.bookstore.service.ReviewService;
import com.bookstore.service.UserService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/books")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class ReviewController {

    private final ReviewService reviewService;
    private final UserService userService;

    @GetMapping("/{id}/reviews")
    public ResponseEntity<List<Object>> getReviews(@PathVariable Long id) {
        List<Object> reviews = reviewService.getReviews(id).stream()
                .map(reviewService::toResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(reviews);
    }

    @PostMapping("/{id}/reviews")
    public ResponseEntity<Object> addReview(@AuthenticationPrincipal UserDetails principal,
                                             @PathVariable Long id,
                                             @Valid @RequestBody ReviewRequest request) {
        User user = userService.getCurrentUser(principal.getUsername());
        Review review = reviewService.addReview(id, user.getId(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(reviewService.toResponse(review));
    }
}
