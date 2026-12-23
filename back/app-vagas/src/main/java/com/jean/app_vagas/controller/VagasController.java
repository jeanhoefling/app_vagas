package com.jean.app_vagas.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jean.app_vagas.dto.VagaFiltroDto;
import com.jean.app_vagas.dto.VagaGeminiDto;
import com.jean.app_vagas.entity.Vaga;
import com.jean.app_vagas.service.VagasService;

import java.util.List;
import java.util.UUID;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;




@RequestMapping("api/vagas")
@RestController
public class VagasController {

    private final VagasService vagasService;

    public VagasController (VagasService vagasService) {
        this.vagasService = vagasService;
    }

    @GetMapping
    public List<Vaga> listarVagas(@AuthenticationPrincipal Jwt jwt,
        @ModelAttribute VagaFiltroDto filtros) {

        return vagasService.listarVagas(UUID.fromString(jwt.getSubject()), filtros);
    }

    @PostMapping("/buscar")
    public List<VagaGeminiDto> buscarVagas(@AuthenticationPrincipal Jwt jwt,
        @ModelAttribute VagaFiltroDto filtros) {

        return vagasService.buscarVagas(UUID.fromString(jwt.getSubject()), filtros);
    }
    
    
}