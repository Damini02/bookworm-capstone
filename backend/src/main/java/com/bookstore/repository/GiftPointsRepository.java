package com.bookstore.repository;

import com.bookstore.entity.GiftPoints;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface GiftPointsRepository extends JpaRepository<GiftPoints, Long> {
    Optional<GiftPoints> findByUserId(Long userId);
}
