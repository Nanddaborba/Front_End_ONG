import { useState } from "react";

export function usePublicarEvento() {

  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [local, setLocal] = useState("");
  const [duracao, setDuracao] = useState("");
  const [imagem, setImagem] = useState(null);

  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState(new Date());

  const [loading, setLoading] = useState(false);

  const [mensagem, setMensagem] = useState("");
  const [status, setStatus] = useState("");

  function prepararDados() {

    return {
      titulo,
      descricao,
      duracao,
      local,
      imagem,
      data: date.toISOString(),
      hora: time.toISOString(),
    };

  }

  function erro(msg) {

    setStatus("error");
    setMensagem(msg);

    return false;

  }

  function validar() {

    if (!titulo.trim()) {
      return erro("Informe o título");
    }

    if (!descricao.trim()) {
      return erro("Informe a descrição");
    }

     if (!duracao.trim()) {
      return erro("Informe a duração");
    }

    if (!local.trim()) {
      return erro("Informe o local");
    }

   

    if (!imagem) {
      return erro("Selecione uma imagem");
    }

    return true;

  }

  async function publicar() {

    const valido = validar();

    if (!valido) return;

    setLoading(true);

    try {

      const dados = prepararDados();

      console.log("Enviando:", dados);

      // simulação
      await new Promise((resolve) =>
        setTimeout(resolve, 1500)
      );

      setStatus("success");

      setMensagem(
        "Evento publicado com sucesso!"
      );

      limpar();

    } catch (error) {

      setStatus("error");

      setMensagem(
        "Erro ao publicar evento"
      );

    } finally {

      setLoading(false);

    }

  }

  function limpar() {

    setTitulo("");
    setDescricao("");
    setLocal("");
    setDuracao("");
    setImagem(null);

  }

  return {

    titulo,
    setTitulo,

    descricao,
    setDescricao,

    local,
    setLocal,

    duracao,
    setDuracao,

    imagem,
    setImagem,

    date,
    setDate,

    time,
    setTime,

    publicar,

    loading,

    mensagem,
    setMensagem,

    status,
    setStatus

  };

}