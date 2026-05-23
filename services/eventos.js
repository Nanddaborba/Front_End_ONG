import { api } from "./api";

export async function criarEvento(dados) {
  const response = await api.post("/eventos", dados);
  return response.data;
}