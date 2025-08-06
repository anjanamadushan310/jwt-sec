package com.example.aqualink.security.util;

import com.example.aqualink.entity.Role;
import com.example.aqualink.entity.User;
import com.example.aqualink.security.repo.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Set;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initUsers(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (!userRepository.existsByEmail("admin@aqualink.com")) {
                User admin = new User(
                        "admin@aqualink.com",
                        passwordEncoder.encode("admin123"),
                        "123456789V",
                        Set.of(Role.ADMIN)
                );
                userRepository.save(admin);
            }

            if (!userRepository.existsByEmail("shop@aqualink.com")) {
                User shop = new User(
                        "shop@aqualink.com",
                        passwordEncoder.encode("shop123"),
                        "987654321V",
                        Set.of(Role.SHOPOWNER)
                );
                userRepository.save(shop);
            }

            if (!userRepository.existsByEmail("farm@aqualink.com")) {
                User farm = new User(
                        "farm@aqualink.com",
                        passwordEncoder.encode("farm123"),
                        "112233445V",
                        Set.of(Role.FARMOWNER, Role.ADMIN)
                );
                userRepository.save(farm);
            }

            if (!userRepository.existsByEmail("delivery@aqualink.com")) {
                User delivery = new User(
                        "delivery@aqualink.com",
                        passwordEncoder.encode("delivery123"),
                        "556677889V",
                        Set.of(Role.DELIVERYGUY)
                );
                userRepository.save(delivery);
            }
        };
    }
}