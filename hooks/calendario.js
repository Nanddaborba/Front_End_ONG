import { useState } from "react";

export function useCalendario() {

  const [abaAtiva, setAbaAtiva] = useState("eventos");

  const hoje = new Date().toISOString().split("T")[0];

  const [dataSelecionada, setDataSelecionada] = useState(hoje);

  /* EVENTOS */
  const eventos = [
    {
      id: 1,
      titulo: "Evento para doação de roupas",
      descricao: "Evento beneficente para arrecadação de roupas.",
      local: "Centro Comunitário",
      duracao: "6 horas",
      data: hoje,
      horario: "12:00 até as 18:00",
      status: "pendente",
    },

    {
      id: 2,
      titulo: "Entrega de alimentos",
      descricao: "Distribuição de alimentos para famílias.",
      local: "Ginásio Municipal",
      duracao: "3 horas",
      data: hoje,
      horario: "09:00",
      status: "realizado",
    },

    {
      id: 3,
      titulo: "Campanha do agasalho",
      descricao: "Arrecadação de roupas de inverno.",
      local: "Praça Central",
      duracao: "4 horas",
      data: hoje,
      horario: "15:00",
      status: "cancelado",
    },
  ];

  /* DOAÇÕES */
  const agendamentos = [
    {
      id: 101,
      nome: "João Silva",
      descricao: "Doação de brinquedos.",
      telefone: "(11) 96666-4444",
      email: "joao@email.com",
      data: hoje,
      horario: "14:00",
      status: "pendente",
    },

    {
      id: 102,
      nome: "Fernanda Lima",
      descricao: "Doação de alimentos.",
      telefone: "(11) 95555-5555",
      email: "fernanda@email.com",
      data: hoje,
      horario: "10:00",
      status: "realizado",
    },
  ];

  const lista =
    abaAtiva === "eventos"
      ? eventos
      : agendamentos;

  /* FILTRA POR DATA */
  const dadosExibidos = lista.filter(
    (item) => item.data === dataSelecionada
  );

  /* MARCAÇÕES CALENDÁRIO */
  const markedDates = {};

  lista.forEach((item) => {
    markedDates[item.data] = {
      marked: true,
      dotColor: "#6a0dad",
    };
  });

  /* DIA SELECIONADO */
  markedDates[dataSelecionada] = {
    ...(markedDates[dataSelecionada] || {}),
    selected: true,
    selectedColor: "#6a0dad",
  };

  return {
    abaAtiva,
    setAbaAtiva,
    dadosExibidos,
    dataSelecionada,
    setDataSelecionada,
    markedDates,
  };
}