package com.bookstore.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "gift_points")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class GiftPoints {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(nullable = false)
    private Integer balance = 0;

    @Column(nullable = false)
    private Integer lifetimeEarned = 0;
}
