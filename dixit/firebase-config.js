// Configuração compartilhada do Firebase e utilitários do Dixit
const TOTAL_CARTAS = 180;
const PONTOS_VITORIA = 30;

const firebaseConfig = {
  apiKey: "AIzaSyDxCSYH31D5NjuvtTOpqs4XLUaee2fZ_iU",
  authDomain: "werewolf-877af.firebaseapp.com",
  projectId: "werewolf-877af",
  storageBucket: "werewolf-877af.firebasestorage.app",
  messagingSenderId: "177329283782",
  appId: "1:177329283782:web:30a6c6cf8732df0f802dc7"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const db = firebase.database();

/**
 * Normaliza o nome do jogador para uso seguro como chave no Firebase RTDB.
 */
function sanitizarChaveJogador(nome) {
  return String(nome || "")
    .trim()
    .toUpperCase()
    .replace(/[.#$[\]/]/g, "");
}

/**
 * Retorna uma cópia embaralhada de um array usando Fisher-Yates.
 */
function embaralharArray(lista) {
  const copia = Array.isArray(lista) ? [...lista] : [];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copia[i];
    copia[i] = copia[j];
    copia[j] = temp;
  }
  return copia;
}

/**
 * Converte valores do Firebase RTDB em array seguro (lida com undefined e escalares).
 */
function normalizarArray(valor) {
  if (Array.isArray(valor)) {
    return valor.filter(item => item !== null && item !== undefined && item !== "");
  }
  if (valor !== null && valor !== undefined && valor !== "") {
    return [valor];
  }
  return [];
}
