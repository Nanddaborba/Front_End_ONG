import { useState } from "react";

import {
  FlatList,
  View,
} from "react-native";

import DefaultSpinner from "../../components/DefaultSpinner";
import MenuSuperior from "../../components/MenuSuperior";
import ModalMensagem from "../../components/modal";
import ModalEditarEvento from "../../components/modalEdiçãoFuncionario";
import PostCard from "../../components/PostCard";

import { useFeed } from "../../hooks/feed";
import { styles } from "../../style/feed";

export default function FeedFuncionario() {

  const {
    posts,
    loading,
    refreshing,
    atualizarFeed
  } = useFeed();

  const [modalVisible, setModalVisible] =
    useState(false);

  const [modalMensagemVisible,
    setModalMensagemVisible] =
    useState(false);

  const [mensagem, setMensagem] =
    useState("");

  const [status, setStatus] =
    useState("");

  const [titulo, setTitulo] =
    useState("");

  const [descricao, setDescricao] =
    useState("");

  const [data, setData] =
    useState("");

  const [horario, setHorario] =
    useState("");

  const [duracao, setDuracao] =
    useState("");

  const [local, setLocal] =
    useState("");

  function editarEvento(post) {

    setTitulo(post.titulo);
    setDescricao(post.descricao);
    setData(post.data);
    setHorario(post.horario);
    setDuracao(post.duracao);
    setLocal(post.local);

    setModalVisible(true);
  }

  function salvarEvento() {

    setMensagem(
      `Evento "${titulo}" atualizado com sucesso!`
    );

    setStatus("success");

    setModalMensagemVisible(true);

    setModalVisible(false);
  }

  function excluirEvento() {

    setMensagem(
      `Evento "${titulo}" excluído com sucesso!`
    );

    setStatus("success");

    setModalMensagemVisible(true);

    setModalVisible(false);
  }

  return (

    <View style={styles.container}>

      <MenuSuperior
        title="Home"
        backgroundColor="#f4d003"
        showFuncionario={false}
      />

      <FlatList
        data={posts}

        keyExtractor={(item) =>
          item.id.toString()
        }

        renderItem={({ item }) => (

          <PostCard
            post={item}
            tipoUsuario="funcionario"
            onPressEditar={editarEvento}
          />

        )}

        refreshing={refreshing}

        onRefresh={atualizarFeed}

        showsVerticalScrollIndicator={false}
      />

      {/* MODAL EDITAR */}
      <ModalEditarEvento

        visible={modalVisible}

        titulo={titulo}
        setTitulo={setTitulo}

        descricao={descricao}
        setDescricao={setDescricao}

        data={data}
        setData={setData}

        horario={horario}
        setHorario={setHorario}

        duracao={duracao}
        setDuracao={setDuracao}

        local={local}
        setLocal={setLocal}

        onSalvar={salvarEvento}

        onExcluir={excluirEvento}

        onClose={() =>
          setModalVisible(false)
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