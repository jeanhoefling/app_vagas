package com.jean.app_vagas.service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

//import com.jean.app_vagas.dto.GeminiContextoDto;
import com.jean.app_vagas.dto.VagaFiltroDto;
//import com.jean.app_vagas.dto.VagaGeminiDto;
import com.jean.app_vagas.dto.VagaRequestDto;
import com.jean.app_vagas.dto.VagaResponseDto;
import com.jean.app_vagas.entity.User;
import com.jean.app_vagas.entity.UserVaga;
import com.jean.app_vagas.entity.UserVagaId;
import com.jean.app_vagas.entity.Vaga;
import com.jean.app_vagas.enums.Modalidade;
import com.jean.app_vagas.exception.UserVagaNotFoundException;
import com.jean.app_vagas.repository.UsersVagasRepository;
import com.jean.app_vagas.repository.VagasRepository;
import com.jean.app_vagas.specification.VagaSpecification;

@Service
public class VagasService {

    private final VagasRepository vagasRepository;
    private final UsersVagasRepository usersVagasRepository;
    private final UserService userService;
    /* private final GeminiService geminiService */;

    public VagasService (VagasRepository vagasRepository, UserService userService,
        /*GeminiService geminiService,*/ UsersVagasRepository usersVagasRepository
    ) {
        this.vagasRepository = vagasRepository;
        this.usersVagasRepository = usersVagasRepository;
        this.userService = userService;
        /*this.geminiService = geminiService;*/
    }

    public List<Vaga> listarVagas (UUID keycloakId, VagaFiltroDto filtros) {
        User user = userService.obterOuCriar(keycloakId);

        Specification<Vaga> spec = VagaSpecification.filtrar(filtros, user.getId());

        return vagasRepository.findAll(spec);
    }

    public void ocultarVaga (UUID keycloakId, Integer vagaId) {

        User user = userService.obterOuCriar(keycloakId);
        
        UserVagaId userVagaId = new UserVagaId(user.getId(), vagaId);

        UserVaga userVaga = usersVagasRepository.findById(userVagaId).orElseThrow(
            () -> new UserVagaNotFoundException("Associação entre usuário e vaga não encontrada")
        );

        userVaga.setOculta(true);
        
        usersVagasRepository.save(userVaga);
    }

    public List<VagaResponseDto> cadastrarVagas (UUID keycloakId, List<VagaRequestDto> vagas) {
        User user  = userService.obterOuCriar(keycloakId);

        List<VagaResponseDto> vagasResponse = new ArrayList<>();

        for (VagaRequestDto vaga : vagas) {

            Vaga entityVaga = vagasRepository.findByLink(vaga.link()).orElse(null);

            if (entityVaga == null) {
                entityVaga = new Vaga(null, vaga.link(), true, vaga.titulo(), vaga.empresa(), 
                    vaga.modalidades().toArray(new Modalidade[0]), vaga.nivel(), vaga.cargaHoraria(), 
                    vaga.dataFim(), vaga.valor(), vaga.tecnologias().toArray(new String[0])
                );
            }

            vagasRepository.save(entityVaga);

            UserVaga userVaga = new UserVaga();

            userVaga.setUser(user);
            userVaga.setVaga(entityVaga);
            userVaga.setDataEncontrada(LocalDate.now());

            usersVagasRepository.save(userVaga);

            vagasResponse.add(new VagaResponseDto(entityVaga.getId(), entityVaga.getTitulo(), 
                entityVaga.getEmpresa()));
            
        } 

        return vagasResponse;
    }


    /* Não funciona no momento porque o plano free do gemini não permite google search para buscar
    as vagas
    public List<VagaGeminiDto>  buscarVagas (UUID keycloakId, VagaFiltroDto filtros) {

        User user = userService.obterOuCriar(keycloakId);

        GeminiContextoDto contexto = new GeminiContextoDto(user.getCurriculo(), user.getTecnologias(),
            user.getPreferencias(), filtros);

        return geminiService.buscarVagas(contexto);

    }
    */
}
