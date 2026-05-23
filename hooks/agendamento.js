import { useState } from "react";

export function useAgendamento() {

  const [descricao, setDescricao] = useState('');
  const [nomeDoador, setNomeDoador] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState(new Date());

  const [loading, setLoading] = useState(false);

  const [mensagem, setMensagem] = useState('');
  const [status, setStatus] = useState('');

  function validarEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  }

  function erro(msg) {

    setStatus('error');
    setMensagem(msg);

    return false;

  }

  function validar() {

    if (!descricao.trim()) {
      return erro('Descreva o item.');
    }

    if (!nomeDoador.trim()) {
      return erro('Informe seu nome.');
    }

    if (!email.trim()) {
      return erro('Informe seu e-mail.');
    }

    if (!validarEmail(email)) {
      return erro('E-mail inválido.');
    }

    const telLimpo = telefone.replace(/\D/g, '');

    if (!telLimpo) {
      return erro('Informe seu telefone.');
    }

    if (telLimpo.length < 10 || telLimpo.length > 11) {
      return erro('Telefone inválido.');
    }

    return true;

  }

  function prepararDados() {

    return {
      descricao,
      nomeDoador,
      email,
      telefone: telefone.replace(/\D/g, ''),
      data: date.toISOString(),
      hora: time.toISOString(),
    };

  }

  async function agendar() {

    const valido = validar();

    if (!valido) return;

    setLoading(true);

    try {

      const dados = prepararDados();

      console.log('Enviando:', dados);

      // simulação
      await new Promise((resolve) =>
        setTimeout(resolve, 1500)
      );

      setStatus('success');

      setMensagem(
        'Agendamento realizado com sucesso!'
      );

      limpar();

    } catch (error) {

      setStatus('error');

      setMensagem(
        'Erro ao realizar agendamento.'
      );

    } finally {

      setLoading(false);

    }

  }

  function limpar() {

    setDescricao('');
    setNomeDoador('');
    setEmail('');
    setTelefone('');

  }

  return {

    descricao,
    setDescricao,

    nomeDoador,
    setNomeDoador,

    email,
    setEmail,

    telefone,
    setTelefone,

    date,
    setDate,

    time,
    setTime,

    agendar,

    loading,

    mensagem,
    setMensagem,

    status,
    setStatus

  };

}