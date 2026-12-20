package com.jean.app_vagas.service;

import java.util.UUID;

import org.springframework.stereotype.Service;

import com.jean.app_vagas.entity.User;
import com.jean.app_vagas.repository.UsersRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UsersRepository repo;

    @Transactional
    public User obterOuCriar(UUID keycloakId) {
        return repo.findByKeycloakId(keycloakId).orElseGet(() -> {
            repo.inserirSeNaoExiste(keycloakId);
            return repo.findByKeycloakId(keycloakId).orElseThrow();
        });
    }
}