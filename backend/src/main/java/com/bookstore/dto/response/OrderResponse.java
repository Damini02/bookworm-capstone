package com.bookstore.dto.response;

import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data @AllArgsConstructor @NoArgsConstructor @Builder
public class OrderResponse {
    private Long id;
    private String status;
    private BigDecimal totalAmount;
    private Integer giftPointsUsed;
    private String paymentMethod;
    private String cardMasked;
    private LocalDateTime createdAt;
    private List<OrderItemResponse> items;
    private AddressResponse deliveryAddress;

    @Data @AllArgsConstructor @NoArgsConstructor @Builder
    public static class OrderItemResponse {
        private Long id;
        private BookResponse book;
        private int quantity;
        private BigDecimal unitPrice;
        private BigDecimal subtotal;
    }

    @Data @AllArgsConstructor @NoArgsConstructor @Builder
    public static class AddressResponse {
        private Long id;
        private String label;
        private String recipientName;
        private String street;
        private String city;
        private String state;
        private String postalCode;
        private String country;
        private String phone;
    }
}
