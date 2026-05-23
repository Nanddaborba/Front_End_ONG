import { useEffect, useState } from "react";
import { imagens } from "../constants/images";

export function useFeed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  

  async function buscarPosts() {
    setLoading(true);

    try {
      // simulação de API
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const fakePosts = [
        {
          id: 1,
          titulo: "Evento Teste",
          descricao: "Imagem consiste em colheita de flores...",
          imagem: imagens.flores,
          horario: "12:00 Tarde",
          data: "31/12/2030",
          duracao: "1H30",
          local: "Rua Brasil 123 - CEP: 01234-567",
        },
        {
          id: 2,
          titulo: "Evento Teste",
          descricao: "Imagem consiste em cookies enfeitados...",
          imagem: imagens.cookies,
          horario: "12:00 Tarde",
          data: "31/12/2030",
          duracao: "1H30",
          local: "Rua Brasil 123 - CEP: 01234-567",
        },
      ];

      setPosts(fakePosts);
    } catch (error) {
      console.log("Erro ao buscar posts");
    } finally {
      setLoading(false);
    }
  }

  async function atualizarFeed() {
    if (refreshing) return;

    setRefreshing(true);
    await buscarPosts();
    setRefreshing(false);
  }

  useEffect(() => {
    buscarPosts();
  }, []);

  return {
    posts,
    loading,
    refreshing,
    atualizarFeed,
  };
}