package com.jean.app_vagas.dto;

import java.math.BigDecimal;
import java.util.List;

import com.jean.app_vagas.enums.Modalidade;
import com.jean.app_vagas.enums.Nivel;


public record VagaFiltroDto (
    Nivel nivel,
    List<Modalidade> modalidade,
    Integer cargaHorariaMax,
    BigDecimal valorMin
) {}