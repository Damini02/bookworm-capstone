package com.bookstore.service;

import com.bookstore.dto.response.BookResponse;
import com.bookstore.entity.Book;
import com.bookstore.exception.ResourceNotFoundException;
import com.bookstore.repository.BookRepository;
import com.bookstore.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookService {

    private final BookRepository bookRepository;
    private final CategoryRepository categoryRepository;

    public Page<BookResponse> listBooks(String search, Long categoryId, Long authorId,
                                        Boolean featured, String sort, int page, int size) {
        Sort sortObj = switch (sort == null ? "newest" : sort) {
            case "price_asc"  -> Sort.by("price").ascending();
            case "price_desc" -> Sort.by("price").descending();
            default           -> Sort.by("id").descending();
        };
        Pageable pageable = PageRequest.of(page, size, sortObj);

        // Choose the right query based on what filters are present
        Page<Book> books;
        if (search != null && !search.isBlank()) {
            if (categoryId != null) {
                books = bookRepository.findByTitleContainingIgnoreCaseAndCategoryId(search, categoryId, pageable);
            } else {
                books = bookRepository.findByTitleContainingIgnoreCase(search, pageable);
            }
        } else if (categoryId != null && featured != null) {
            books = bookRepository.findByCategoryIdAndFeatured(categoryId, featured, pageable);
        } else if (categoryId != null) {
            books = bookRepository.findByCategoryId(categoryId, pageable);
        } else if (featured != null) {
            books = bookRepository.findByFeatured(featured, pageable);
        } else {
            books = bookRepository.findAll(pageable);
        }
        return books.map(this::toSummary);
    }

    public BookResponse getById(Long id) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found: " + id));
        return toDetail(book);
    }

    public List<BookResponse> getRelated(Long id) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found: " + id));
        if (book.getCategory() == null) return List.of();
        List<Book> related = bookRepository.findByCategoryIdAndIdNot(
                book.getCategory().getId(), id, PageRequest.of(0, 6));
        return related.stream().map(this::toSummary).collect(Collectors.toList());
    }

    public BookResponse toSummary(Book book) {
        double avg = book.getReviews().stream()
                .mapToInt(r -> r.getRating()).average().orElse(0.0);
        return BookResponse.builder()
                .id(book.getId())
                .title(book.getTitle())
                .authorNames(book.getAuthors().stream().map(a -> a.getName()).collect(Collectors.toList()))
                .categoryName(book.getCategory() != null ? book.getCategory().getName() : null)
                .price(book.getPrice())
                .coverImageUrl(book.getCoverImageUrl())
                .averageRating(Math.round(avg * 10.0) / 10.0)
                .reviewCount((long) book.getReviews().size())
                .featured(book.getFeatured())
                .build();
    }

    public BookResponse toDetail(Book book) {
        BookResponse r = toSummary(book);
        r.setDescription(book.getDescription());
        r.setIsbn(book.getIsbn());
        r.setPublishedYear(book.getPublishedYear());
        r.setLanguage(book.getLanguage());
        r.setPages(book.getPages());
        r.setStock(book.getStock());
        return r;
    }
}
