// ID 12 — Expressão Regular para celular brasileiro: (XX) XXXXX-XXXX
export const REGEX_TELEFONE = /^\(\d{2}\) \d{5}-\d{4}$/;

export function validarTelefone(valor) {
  return REGEX_TELEFONE.test(valor);
}

// ID 14 — Web Storage (Escrita e Leitura com JSON)
const CHAVE_RASCUNHO = "aec_rascunho_sumula";

export function salvarRascunho(dados) {
  localStorage.setItem(CHAVE_RASCUNHO, JSON.stringify(dados));
}

export function lerRascunho() {
  const texto = localStorage.getItem(CHAVE_RASCUNHO);
  return texto ? JSON.parse(texto) : null;
}

export function limparRascunho() {
  localStorage.removeItem(CHAVE_RASCUNHO);
}
