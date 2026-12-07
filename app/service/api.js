const API_LOCAL = "http://localhost:3000";

// ID 23 — GET na API Fake (Times)
export async function buscarTimes() {
  const response = await fetch(`${API_LOCAL}/times`);
  if (!response.ok) {
    throw new Error(`Erro ao carregar times (HTTP ${response.status})`);
  }
  return response.json();
}

// ID 23 — GET na API Fake (Partidas)
export async function buscarPartidas() {
  const response = await fetch(`${API_LOCAL}/partidas`);
  if (!response.ok) {
    throw new Error(`Erro ao carregar partidas (HTTP ${response.status})`);
  }
  return response.json();
}

// ID 22 — POST na API Fake (Gravar Súmula)
export async function salvarPartida(dadosPartida) {
  const response = await fetch(`${API_LOCAL}/partidas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dadosPartida),
  });
  if (!response.ok) {
    throw new Error(`Erro ao salvar partida (HTTP ${response.status})`);
  }
  return response.json();
}

// ID 24 — API Pública 1: Open-Meteo (Clima da sede em Candói-PR)
export async function buscarClimaSede() {
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=-25.57&longitude=-52.03&current_weather=true";
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Falha na API de clima (HTTP ${response.status})`);
  }
  return response.json();
}

// ID 24 — API Pública 2: ViaCEP (Endereço do campo)
export async function buscarEnderecoPorCep(cepLimpo) {
  const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
  if (!response.ok) {
    throw new Error(`Falha na API ViaCEP (HTTP ${response.status})`);
  }
  const dados = await response.json();
  if (dados.erro) {
    throw new Error("CEP não encontrado.");
  }
  return dados;
}
