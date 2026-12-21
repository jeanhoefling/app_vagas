package com.jean.app_vagas.specification;

import java.math.BigDecimal;
import java.util.List;

import org.hibernate.query.criteria.HibernateCriteriaBuilder;
import org.springframework.data.jpa.domain.Specification;

import com.jean.app_vagas.dto.VagaFiltroDto;
import com.jean.app_vagas.entity.UserVaga;
import com.jean.app_vagas.entity.Vaga;
import com.jean.app_vagas.enums.Modalidade;
import com.jean.app_vagas.enums.Nivel;

public class VagaSpecification {
    public static Specification<Vaga> filtrar (VagaFiltroDto filtros, Integer userId) {
        return Specification
            .where(userLogado(userId))
            .and(nivelIgual(filtros.nivel()))
            .and(modalidadeEm(filtros.modalidade()))
            .and(cargaHorariaMaxima(filtros.cargaHorariaMax()))
            .and(valorMinimo(filtros.valorMin()));
    }

    private static Specification<Vaga> userLogado (Integer userId) {
        return (root, query, cb) -> {
            var sub = query.subquery(Integer.class); 
            var uv = sub.from(UserVaga.class);

            sub.select(cb.literal(1))
            .where(
                cb.equal(uv.get("vaga"), root),
                cb.equal(uv.get("user").get("id"), userId),
                cb.isFalse(uv.get("oculta")));

            return cb.exists(sub);
        };
    }

    private static Specification<Vaga> nivelIgual (Nivel nivel) {
        return (root, query, cb) -> {
            if (nivel == null) {
                return cb.conjunction();
            }

            return cb.equal(root.get("nivel"), nivel);
        };
    }

    private static Specification<Vaga> modalidadeEm (List<Modalidade> modalidades) {
        return (root, query, cb) -> {
            if (modalidades == null || modalidades.isEmpty()) {
                return cb.conjunction();
            }

            var hcb = (HibernateCriteriaBuilder) cb;
            return hcb.arrayIntersects(root.<Modalidade[]>get("modalidade"),
                modalidades.toArray(Modalidade[]::new));
        };
    }

    private static Specification<Vaga> cargaHorariaMaxima (Integer cargaHorariaMax) {
        return (root, query, cb) -> {
            if (cargaHorariaMax == null) {
                return cb.conjunction();
            }

            return cb.lessThanOrEqualTo(root.get("cargaHoraria"), cargaHorariaMax);
        };
    }

    private static Specification<Vaga> valorMinimo (BigDecimal valor) {
        return (root, query, cb) -> {
            if (valor == null) {
                return cb.conjunction();
            }

            return cb.greaterThanOrEqualTo(root.get("valor"), valor);
        };
    }
}
 