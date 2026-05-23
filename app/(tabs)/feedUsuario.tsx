import { useState } from "react";
import { FlatList, View } from "react-native";

import DefaultSpinner from "../../components/DefaultSpinner";
import MenuSuperior from "../../components/MenuSuperior";
import ModalMensagem from "../../components/modal";
import ModalParticipacao from "../../components/modalParticipação";
import PostCard from "../../components/PostCard";

import { useFeed } from "../../hooks/feed";
import { styles } from "../../style/feed";

export default function FeedUsuario() {

  const {
    posts,
    loading,
    refreshing,
    atualizarFeed
  } = useFeed();

  const [modalVisible, setModalVisible] = useState(false);

  const [eventoSelecionado, setEventoSelecionado] =
    useState(null);

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");

  const [mensagem, setMensagem] = useState("");
  const [status, setStatus] = useState("");

  const [
    modalMensagemVisible,
    setModalMensagemVisible
  ] = useState(false);

  function participarEvento(post) {
    setEventoSelecionado(post);
    setModalVisible(true);
  }

  function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function formatarTelefone(valor) {

    const numeros = valor.replace(/\D/g, "");

    const limitado = numeros.slice(0, 11);

    if (limitado.length <= 10) {

      return limitado.replace(
        /(\d{2})(\d{4})(\d{0,4})/,
        (_, p1, p2, p3) =>
          p3
            ? `(${p1}) ${p2}-${p3}`
            : `(${p1}) ${p2}`
      );

    }

    return limitado.replace(
      /(\d{2})(\d{5})(\d{0,4})/,
      (_, p1, p2, p3) =>
        p3
          ? `(${p1}) ${p2}-${p3}`
          : `(${p1}) ${p2}`
    );
  }

  function confirmarParticipacao() {

    if (!nome.trim()) {

      setMensagem("Informe seu nome.");
      setStatus("error");
      setModalMensagemVisible(true);

      return;
    }

    if (!email.trim()) {

      setMensagem("Informe seu e-mail.");
      setStatus("error");
      setModalMensagemVisible(true);

      return;
    }

    if (!validarEmail(email)) {

      setMensagem("E-mail inválido.");
      setStatus("error");
      setModalMensagemVisible(true);

      return;
    }

    const telefoneLimpo =
      telefone.replace(/\D/g, "");

    if (!telefoneLimpo) {

      setMensagem("Informe seu telefone.");
      setStatus("error");
      setModalMensagemVisible(true);

      return;
    }

    if (
      telefoneLimpo.length < 10 ||
      telefoneLimpo.length > 11
    ) {

      setMensagem("Telefone inválido.");
      setStatus("error");
      setModalMensagemVisible(true);

      return;
    }

    setMensagem(
      `Participação confirmada no evento: ${eventoSelecionado?.titulo}`
    );

    setStatus("success");

    setModalMensagemVisible(true);

    setNome("");
    setEmail("");
    setTelefone("");

    setModalVisible(false);
  }

  return (

    <View style={styles.container}>

      <MenuSuperior
        title="Home"
        backgroundColor="#f4d003"
      />

      <FlatList
        data={posts}
        keyExtractor={(item) =>
          item.id.toString()
        }

        renderItem={({ item }) => (

          <PostCard
            post={item}
            tipoUsuario="usuario"
            onPressParticipar={participarEvento}
          />

        )}

        refreshing={refreshing}
        onRefresh={atualizarFeed}
        showsVerticalScrollIndicator={false}
      />

      {/* MODAL PARTICIPAÇÃO */}
      <ModalParticipacao
        visible={modalVisible}

        evento={
          eventoSelecionado?.titulo || ""
        }

        nome={nome}
        setNome={setNome}

        email={email}
        setEmail={setEmail}

        telefone={telefone}

        setTelefone={(text) =>
          setTelefone(
            formatarTelefone(text)
          )
        }

        onClose={() =>
          setModalVisible(false)
        }

        onConfirmar={
          confirmarParticipacao
        }
      />

      {/* MODAL MENSAGEM */}
      <ModalMensagem
        visible={modalMensagemVisible}

        mensagem={mensagem}

        status={status}

        onClose={() =>
          setModalMensagemVisible(false)
        }
      />

      {/* LOADING */}
      {loading && (

        <View style={styles.loadingOverlay}>
          <DefaultSpinner />
        </View>

      )}

    </View>
  );
}