package com.bookstore.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class AddToCartRequest {
    @NotNull
    private Long bookId;
    @Min(1)
    private int quantity = 1;
}
