package com.jean.app_vagas.service;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.jean.app_vagas.dto.GeminiContextoDto;
import com.jean.app_vagas.dto.VagaFiltroDto;
import com.jean.app_vagas.dto.VagaGeminiDto;
import com.jean.app_vagas.entity.User;
import com.jean.app_vagas.entity.Vaga;
import com.jean.app_vagas.repository.VagasRepository;
import com.jean.app_vagas.specification.VagaSpecification;

@Service
public class VagasService {

    private final VagasRepository vagasRepository;
    private final UserService userService;
    private final GeminiService geminiService;

    public VagasService (VagasRepository vagasRepository, UserService userService,
        GeminiService geminiService
    ) {
        this.vagasRepository = vagasRepository;
        this.userService = userService;
        this.geminiService = geminiService;
    }

    public List<Vaga> listarVagas (UUID keycloakId, VagaFiltroDto filtros) {
        User user = userService.obterOuCriar(keycloakId);

        Specification<Vaga> spec = VagaSpecification.filtrar(filtros, user.getId());

        return vagasRepository.findAll(spec);
    }

    public List<VagaGeminiDto>  buscarVagas (UUID keycloakId, VagaFiltroDto filtros) {

        User user = userService.obterOuCriar(keycloakId);

        GeminiContextoDto contexto = new GeminiContextoDto(user.getCurriculo(), user.getTecnologias(),
            user.getPreferencias(), filtros);

        return geminiService.buscarVagas(contexto);

    }
}
