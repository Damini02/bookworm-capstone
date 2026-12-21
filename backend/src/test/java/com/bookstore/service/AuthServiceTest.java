package com.bookstore.service;

import com.bookstore.dto.request.LoginRequest;
import com.bookstore.dto.response.AuthResponse;
import com.bookstore.entity.*;
import com.bookstore.exception.BusinessException;
import com.bookstore.repository.*;
import com.bookstore.security.JwtTokenProvider;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock private UserRepository userRepository;
    @Mock private CartRepository cartRepository;
    @Mock private GiftPointsRepository giftPointsRepository;
    @Mock private JwtTokenProvider jwtTokenProvider;
    @Mock private AuthenticationManager authenticationManager;
    @Spy  private PasswordEncoder passwordEncoder = new BCryptPasswordEncoder(10);

    @InjectMocks
    private AuthService authService;

    private User sampleUser;

    @BeforeEach
    void setUp() {
        sampleUser = User.builder()
                .id(1L)
                .name("Arjun Sharma")
                .email("arjun@demo.com")
                .passwordHash(passwordEncoder.encode("password123"))
                .build();
    }

    @Test
    void login_validCredentials_returnsToken() {
        LoginRequest request = new LoginRequest();
        request.setEmail("arjun@demo.com");
        request.setPassword("password123");

        when(authenticationManager.authenticate(any())).thenReturn(null);
        when(userRepository.findByEmail("arjun@demo.com")).thenReturn(Optional.of(sampleUser));
        when(jwtTokenProvider.generateToken("arjun@demo.com")).thenReturn("test.jwt.token");

        AuthResponse response = authService.login(request);

        assertThat(response.getToken()).isEqualTo("test.jwt.token");
        assertThat(response.getEmail()).isEqualTo("arjun@demo.com");
        assertThat(response.getName()).isEqualTo("Arjun Sharma");
    }

    @Test
    void login_invalidCredentials_throwsBusinessException() {
        LoginRequest request = new LoginRequest();
        request.setEmail("arjun@demo.com");
        request.setPassword("wrongpassword");

        doThrow(new BadCredentialsException("Bad credentials"))
                .when(authenticationManager).authenticate(any());

        assertThatThrownBy(() -> authService.login(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("Invalid email or password");
    }

    @Test
    void register_duplicateEmail_throwsBusinessException() {
        when(userRepository.existsByEmail("arjun@demo.com")).thenReturn(true);

        com.bookstore.dto.request.RegisterRequest req = new com.bookstore.dto.request.RegisterRequest();
        req.setName("Test");
        req.setEmail("arjun@demo.com");
        req.setPassword("password123");

        assertThatThrownBy(() -> authService.register(req))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("Email already in use");
    }
}
