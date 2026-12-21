package com.bookstore.dto.response;

import lombok.*;
import java.math.BigDecimal;
import java.util.List;

@Data @AllArgsConstructor @NoArgsConstructor @Builder
public class BookResponse {
    private Long id;
    private String title;
    private List<String> authorNames;
    private String categoryName;
    private BigDecimal price;
    private String coverImageUrl;
    private Double averageRating;
    private Long reviewCount;
    // Detail fields (null in list view)
    private String description;
    private String isbn;
    private Integer publishedYear;
    private String language;
    private Integer pages;
    private Integer stock;
    private Boolean featured;
}
