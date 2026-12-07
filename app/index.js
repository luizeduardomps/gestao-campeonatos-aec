import { buscarTimes, buscarPartidas, buscarClimaSede } from "./service/api.js";

// ID 23 + ID 20 — Busca times na API Fake e monta a tabela com jQuery
async function carregarClassificacao() {
  const $tbody = $("#tabela-classificacao");
  const $erro = $("#erro-classificacao");

  try {
    const times = await buscarTimes();
    times.sort((a, b) => b.pontos - a.pontos || b.gols - a.gols);

    $erro.addClass("d-none");
    $tbody.empty();

    times.forEach((time, index) => {
      const linha = `
        <tr style="display: none;">
          <td class="fw-bold">${index + 1}º</td>
          <td>
            <span class="badge bg-primary me-2">${time.sigla}</span>
            ${time.nome}
          </td>
          <td class="fw-bold">${time.pontos}</td>
          <td>${time.vitorias}</td>
          <td>${time.gols}</td>
        </tr>
      `;
      $tbody.append(linha);
    });

    // Animação com jQuery (ID 20)
    $tbody.find("tr").fadeIn(400);
  } catch (erro) {
    console.error("Erro na classificação:", erro);
    $tbody.empty();
    $erro
      .text(
        "Não foi possível carregar a classificação agora. Verifique se o JSON Server está ligado em localhost:3000.",
      )
      .removeClass("d-none");
  }
}

// ID 23 + ID 20 — Lista as súmulas gravadas na API Fake
async function carregarPartidas() {
  const $lista = $("#lista-partidas");
  const $erro = $("#erro-partidas");

  try {
    const partidas = await buscarPartidas();
    $erro.addClass("d-none");
    $lista.empty();

    if (partidas.length === 0) {
      $lista.append(
        '<p class="text-muted mb-0">Nenhuma súmula registrada ainda.</p>',
      );
      return;
    }

    partidas.reverse().forEach((p) => {
      const card = `
        <div class="border rounded p-2 mb-2 bg-light" style="display: none;">
          <div class="d-flex justify-content-between align-items-center">
            <strong>${p.timeMandante} ${p.golsMandante} x ${p.golsVisitante} ${p.timeVisitante}</strong>
            <span class="badge bg-warning text-dark">${p.status}</span>
          </div>
          <small class="text-muted">Local: ${p.cidade || "Sede AEC"} • Árbitro: ${p.telefoneArbitro}</small>
        </div>
      `;
      $lista.append(card);
    });

    $lista.find("div").fadeIn(400);
  } catch (erro) {
    console.error("Erro nas partidas:", erro);
    $lista.empty();
    $erro
      .text("Não foi possível carregar as partidas registradas agora.")
      .removeClass("d-none");
  }
}

// ID 24 — API Pública (Open-Meteo) com tratamento de erro
async function carregarClima() {
  const $temp = $("#clima-temp");
  const $desc = $("#clima-desc");

  try {
    const dados = await buscarClimaSede();
    const { temperature, weathercode } = dados.current_weather;

    const textoClima =
      weathercode <= 3
        ? "☀️ Tempo firme para jogo!"
        : "🌧️ Atenção: possibilidade de chuva.";
    $temp.text(`${Math.round(temperature)}°C`);
    $desc.text(textoClima).removeClass("text-danger");
  } catch (erro) {
    console.error("Erro ao buscar o clima:", erro);
    $temp.text("--°C ❌");
    $desc.text("Clima indisponível no momento.").addClass("text-danger");
  }
}

$(document).ready(() => {
  carregarClassificacao();
  carregarPartidas();
  carregarClima();
});
