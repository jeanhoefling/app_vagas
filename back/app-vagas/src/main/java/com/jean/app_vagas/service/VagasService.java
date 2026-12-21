package com.jean.app_vagas.service;

import java.util.List;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.jean.app_vagas.dto.VagaFiltroDto;
import com.jean.app_vagas.entity.Vaga;
import com.jean.app_vagas.repository.VagasRepository;
import com.jean.app_vagas.specification.VagaSpecification;

@Service
public class VagasService {
    
    private final VagasRepository vagasRepository;

    public VagasService (VagasRepository vagasRepository) {
        this.vagasRepository = vagasRepository;
    }

    public List<Vaga> listarVagas (VagaFiltroDto filtros) {
        Specification<Vaga> spec = VagaSpecification.filtrar(filtros);

        return vagasRepository.findAll(spec);
    }


}
