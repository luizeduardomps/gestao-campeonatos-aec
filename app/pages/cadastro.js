import {
  buscarTimes,
  salvarPartida,
  buscarEnderecoPorCep,
} from "../service/api.js";
import {
  validarTelefone,
  salvarRascunho,
  lerRascunho,
  limparRascunho,
} from "../util/validators.js";

const TIMES_PADRAO = [
  "AEC Master",
  "Tijuca Rovers",
  "Candói FC",
  "Atlético Serra",
  "União Esporte",
  "Real Campina",
];

// Preenche os <select> de times usando a API Fake (com fallback se o servidor estiver offline)
async function preencherSelectsTimes() {
  let nomes = TIMES_PADRAO;
  try {
    const times = await buscarTimes();
    nomes = times.map((t) => t.nome);
  } catch (erro) {
    console.warn("JSON Server offline, usando lista padrão nos selects.", erro);
  }

  const $mandante = $("#timeMandante");
  const $visitante = $("#timeVisitante");

  nomes.forEach((nome) => {
    $mandante.append(`<option value="${nome}">${nome}</option>`);
    $visitante.append(`<option value="${nome}">${nome}</option>`);
  });
}

// Coleta todos os campos (incluindo select, radio e checkbox — ID 13)
function coletarDadosFormulario() {
  return {
    timeMandante: $("#timeMandante").val(),
    timeVisitante: $("#timeVisitante").val(),
    golsMandante: Number($("#golsMandante").val()),
    golsVisitante: Number($("#golsVisitante").val()),
    status: $('input[name="status"]:checked').val() || "Tempo Normal",
    telefoneArbitro: $("#telefone").val(),
    cep: $("#cep").val(),
    logradouro: $("#logradouro").val(),
    bairro: $("#bairro").val(),
    cidade: $("#cidade").val(),
    confirmacaoSumula: $("#confirmacaoSumula").is(":checked"),
  };
}

// ID 14 — Restaura o rascunho do localStorage ao abrir a página
function restaurarRascunho() {
  const rascunho = lerRascunho();
  if (!rascunho) return;

  $("#timeMandante").val(rascunho.timeMandante || "");
  $("#timeVisitante").val(rascunho.timeVisitante || "");
  $("#golsMandante").val(rascunho.golsMandante ?? "");
  $("#golsVisitante").val(rascunho.golsVisitante ?? "");
  $(`input[name="status"][value="${rascunho.status}"]`).prop("checked", true);
  $("#telefone").val(rascunho.telefoneArbitro || "");
  $("#cep").val(rascunho.cep || "");
  $("#logradouro").val(rascunho.logradouro || "");
  $("#bairro").val(rascunho.bairro || "");
  $("#cidade").val(rascunho.cidade || "");
  $("#confirmacaoSumula").prop("checked", Boolean(rascunho.confirmacaoSumula));

  $("#aviso-rascunho").removeClass("d-none").hide().fadeIn(300);
}

// ID 11 + ID 12 — Validação customizada do telefone com Regex e setCustomValidity
function validarCampoTelefone() {
  const inputTel = document.getElementById("telefone");
  if (!validarTelefone(inputTel.value)) {
    inputTel.setCustomValidity(
      "Informe um celular válido no formato (XX) XXXXX-XXXX.",
    );
  } else {
    inputTel.setCustomValidity("");
  }
}

// ID 11 — Impede selecionar o mesmo time como mandante e visitante
function validarTimesDiferentes() {
  const mandante = document.getElementById("timeMandante");
  const visitante = document.getElementById("timeVisitante");
  if (mandante.value && visitante.value && mandante.value === visitante.value) {
    visitante.setCustomValidity(
      "O time visitante deve ser diferente do mandante.",
    );
  } else {
    visitante.setCustomValidity("");
  }
}

function exibirFeedback(tipo, mensagem) {
  const $alerta = $("#alerta-formulario");
  $alerta
    .removeClass("d-none alert-success alert-danger")
    .addClass(tipo === "sucesso" ? "alert-success" : "alert-danger")
    .text(mensagem)
    .hide()
    .fadeIn(300);
}

$(document).ready(async () => {
  // ID 21 — Plugin jQuery Mask
  $("#telefone").mask("(00) 00000-0000");
  $("#cep").mask("00000-000");

  await preencherSelectsTimes();
  restaurarRascunho();

  // ID 14 — Salva rascunho no localStorage a cada alteração
  $("#form-sumula").on("input change", () => {
    salvarRascunho(coletarDadosFormulario());
  });

  // ID 12 — Revalida o telefone ao digitar
  $("#telefone").on("input", validarCampoTelefone);
  $("#timeMandante, #timeVisitante").on("change", validarTimesDiferentes);

  // ID 24 — API Pública ViaCEP com tratamento de erro (mantém campos editáveis se falhar)
  $("#cep").on("blur", async function () {
    const cepLimpo = $(this).val().replace(/\D/g, "");
    const $erroCep = $("#erro-cep");
    $erroCep.addClass("d-none");

    if (cepLimpo.length !== 8) return;

    try {
      const endereco = await buscarEnderecoPorCep(cepLimpo);
      $("#logradouro").val(endereco.logradouro || "");
      $("#bairro").val(endereco.bairro || "");
      $("#cidade").val(endereco.localidade || "");
      salvarRascunho(coletarDadosFormulario());
    } catch (erro) {
      console.error("Erro no ViaCEP:", erro);
      $erroCep
        .text(
          "CEP não encontrado ou serviço indisponível. Preencha o endereço manualmente.",
        )
        .removeClass("d-none");
    }
  });

  // ID 11 + ID 12 + ID 13 + ID 22 — Envio da súmula (POST para JSON Server)
  $("#form-sumula").on("submit", async function (event) {
    event.preventDefault();
    validarCampoTelefone();
    validarTimesDiferentes();

    const form = this;
    form.classList.add("was-validated");

    if (!form.checkValidity()) {
      form.reportValidity();
      exibirFeedback(
        "erro",
        "Corrija os campos destacados antes de enviar a súmula.",
      );
      return;
    }

    const dados = coletarDadosFormulario();

    try {
      const salvo = await salvarPartida(dados);
      limparRascunho();
      $("#aviso-rascunho").addClass("d-none");
      form.reset();
      form.classList.remove("was-validated");
      exibirFeedback(
        "sucesso",
        `Súmula #${salvo.id} (${salvo.timeMandante} ${salvo.golsMandante} x ${salvo.golsVisitante} ${salvo.timeVisitante}) registrada com sucesso!`,
      );
    } catch (erro) {
      console.error("Erro no POST:", erro);
      exibirFeedback(
        "erro",
        "Não foi possível salvar a súmula. Verifique se o JSON Server está rodando em localhost:3000.",
      );
    }
  });
});
