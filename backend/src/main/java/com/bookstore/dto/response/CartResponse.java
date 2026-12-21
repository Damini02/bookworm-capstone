package com.bookstore.dto.response;

import lombok.*;
import java.math.BigDecimal;
import java.util.List;

@Data @AllArgsConstructor @NoArgsConstructor @Builder
public class CartResponse {
    private Long id;
    private List<CartItemResponse> items;
    private int totalItems;
    private BigDecimal totalPrice;

    @Data @AllArgsConstructor @NoArgsConstructor @Builder
    public static class CartItemResponse {
        private Long id;
        private BookResponse book;
        private int quantity;
        private BigDecimal unitPrice;
        private BigDecimal subtotal;
    }
}
