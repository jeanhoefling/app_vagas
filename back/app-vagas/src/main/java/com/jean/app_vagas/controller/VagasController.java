package com.jean.app_vagas.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jean.app_vagas.dto.VagaFiltroDto;
import com.jean.app_vagas.dto.VagaGeminiDto;
import com.jean.app_vagas.dto.VagaRequestDto;
import com.jean.app_vagas.dto.VagaResponseDto;
import com.jean.app_vagas.entity.Vaga;
import com.jean.app_vagas.service.VagasService;

import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;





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

    @PatchMapping("/{vagaId}/ocultar")
    public ResponseEntity<Void> ocultarVaga (@AuthenticationPrincipal Jwt jwt,
        @PathVariable Integer vagaId) {

            vagasService.ocultarVaga(UUID.fromString(jwt.getSubject()), vagaId);

            return ResponseEntity.noContent().build();
    }

    @PostMapping()
    public ResponseEntity<List<VagaResponseDto>> cadastrarVagas (@AuthenticationPrincipal Jwt jwt,
        @RequestBody List<VagaRequestDto> vagas) {

        List<VagaResponseDto> vagasResponse = vagasService.cadastrarVagas(
            UUID.fromString(jwt.getSubject()), vagas);

        return ResponseEntity.status(HttpStatus.CREATED).body(vagasResponse);
    }
    

    // Não funciona no momento porque o plano free do gemini não permite google search para buscar
    // as vagas
    @PostMapping("/buscar")
    public List<VagaGeminiDto> buscarVagas(@AuthenticationPrincipal Jwt jwt,
        @ModelAttribute VagaFiltroDto filtros) {

        return vagasService.buscarVagas(UUID.fromString(jwt.getSubject()), filtros);
    }
    
    
}