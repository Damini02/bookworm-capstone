package com.bookstore.service;

import com.bookstore.dto.request.AddToCartRequest;
import com.bookstore.dto.response.CartResponse;
import com.bookstore.entity.*;
import com.bookstore.repository.*;
import org.junit.jupiter.api.*;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.*;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CartServiceTest {

    @Mock private CartRepository cartRepository;
    @Mock private BookRepository bookRepository;
    @Mock private OrderRepository orderRepository;
    @Mock private BookService bookService;

    @InjectMocks
    private CartService cartService;

    private Book sampleBook;
    private Cart sampleCart;

    @BeforeEach
    void setUp() {
        sampleBook = Book.builder()
                .id(1L).title("Atomic Habits")
                .price(BigDecimal.valueOf(499))
                .authors(new ArrayList<>()).reviews(new ArrayList<>())
                .build();

        User user = User.builder().id(1L).build();
        sampleCart = Cart.builder().id(1L).user(user).items(new ArrayList<>()).build();
    }

    @Test
    void addItem_newBook_addsToCart() {
        AddToCartRequest req = new AddToCartRequest();
        req.setBookId(1L);
        req.setQuantity(2);

        when(cartRepository.findByUserId(1L)).thenReturn(Optional.of(sampleCart));
        when(bookRepository.findById(1L)).thenReturn(Optional.of(sampleBook));
        when(cartRepository.save(any())).thenReturn(sampleCart);
        when(bookService.toSummary(any())).thenReturn(null);

        CartResponse response = cartService.addItem(1L, req);
        // Cart should have one item with quantity 2
        assertThat(sampleCart.getItems()).hasSize(1);
        assertThat(sampleCart.getItems().get(0).getQuantity()).isEqualTo(2);
    }

    @Test
    void addItem_existingBook_incrementsQuantity() {
        CartItem existing = CartItem.builder().id(1L).book(sampleBook).quantity(1).unitPrice(BigDecimal.valueOf(499)).cart(sampleCart).build();
        sampleCart.getItems().add(existing);

        AddToCartRequest req = new AddToCartRequest();
        req.setBookId(1L);
        req.setQuantity(3);

        when(cartRepository.findByUserId(1L)).thenReturn(Optional.of(sampleCart));
        when(bookRepository.findById(1L)).thenReturn(Optional.of(sampleBook));
        when(cartRepository.save(any())).thenReturn(sampleCart);
        when(bookService.toSummary(any())).thenReturn(null);

        cartService.addItem(1L, req);
        assertThat(sampleCart.getItems().get(0).getQuantity()).isEqualTo(4); // 1 + 3
    }
}
