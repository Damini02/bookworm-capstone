package com.bookstore.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class PaymentRequest {
    @NotBlank
    private String cardHolderName;
    @NotBlank
    private String cardNumberMasked;   // frontend sends only last 4 digits as ****-****-****-XXXX
    private String paymentMethod = "CREDIT_CARD";
}
