package com.bookstore.repository;

import com.bookstore.entity.Book;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface BookRepository extends JpaRepository<Book, Long> {

    // Category + featured filter (no LOWER)
    Page<Book> findByCategoryIdAndFeatured(Long categoryId, Boolean featured, Pageable pageable);
    Page<Book> findByCategoryId(Long categoryId, Pageable pageable);
    Page<Book> findByFeatured(Boolean featured, Pageable pageable);

    // Title search using Spring Data derived query (handles types safely)
    Page<Book> findByTitleContainingIgnoreCase(String title, Pageable pageable);
    Page<Book> findByTitleContainingIgnoreCaseAndCategoryId(String title, Long categoryId, Pageable pageable);

    // Author name search
    @Query("SELECT DISTINCT b FROM Book b JOIN b.authors a WHERE UPPER(a.name) LIKE UPPER(CONCAT('%', :name, '%'))")
    List<Book> findByAuthorNameContaining(@Param("name") String name);

    List<Book> findByCategoryIdAndIdNot(Long categoryId, Long bookId, Pageable pageable);
}
