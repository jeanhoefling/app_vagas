package com.jean.app_vagas.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import com.jean.app_vagas.enums.Modalidade;
import com.jean.app_vagas.enums.Nivel;

public record VagaRequestDto (
    String link, 
    String titulo, 
    String empresa,
    List<Modalidade> modalidades, 
    Nivel nivel, 
    Integer cargaHoraria,
    LocalDate dataFim, 
    BigDecimal valor, 
    List<String> tecnologias
) {}
