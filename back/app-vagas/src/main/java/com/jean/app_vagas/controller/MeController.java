package com.jean.app_vagas.controller;

import java.util.UUID;

import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jean.app_vagas.dto.UserDto;
import com.jean.app_vagas.entity.User;
import com.jean.app_vagas.service.UserService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/me")
@RequiredArgsConstructor
public class MeController {

    private final UserService service;

    @GetMapping
    public UserDto me(@AuthenticationPrincipal Jwt jwt) {
        User user = service.obterOuCriar(UUID.fromString(jwt.getSubject()));
        return UserDto.from(user);
    }
}