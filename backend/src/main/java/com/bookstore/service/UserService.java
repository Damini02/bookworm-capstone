package com.bookstore.service;

import com.bookstore.dto.request.AddressRequest;
import com.bookstore.dto.response.OrderResponse;
import com.bookstore.entity.*;
import com.bookstore.exception.ResourceNotFoundException;
import com.bookstore.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final AddressRepository addressRepository;
    private final GiftPointsRepository giftPointsRepository;

    public User getCurrentUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    public List<Address> getAddresses(Long userId) {
        return addressRepository.findByUserId(userId);
    }

    @Transactional
    public Address addAddress(Long userId, AddressRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Address address = Address.builder()
                .user(user)
                .label(request.getLabel())
                .recipientName(request.getRecipientName())
                .street(request.getStreet())
                .city(request.getCity())
                .state(request.getState())
                .postalCode(request.getPostalCode())
                .country(request.getCountry() != null ? request.getCountry() : "India")
                .phone(request.getPhone())
                .build();
        return addressRepository.save(address);
    }

    public GiftPoints getGiftPoints(Long userId) {
        return giftPointsRepository.findByUserId(userId)
                .orElse(GiftPoints.builder().balance(0).lifetimeEarned(0).build());
    }

    public OrderResponse.AddressResponse toAddressResponse(Address a) {
        return OrderResponse.AddressResponse.builder()
                .id(a.getId()).label(a.getLabel()).recipientName(a.getRecipientName())
                .street(a.getStreet()).city(a.getCity()).state(a.getState())
                .postalCode(a.getPostalCode()).country(a.getCountry()).phone(a.getPhone())
                .build();
    }
}
