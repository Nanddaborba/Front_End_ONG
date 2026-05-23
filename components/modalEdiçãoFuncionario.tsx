import React from "react";

import {
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { styles } from "../style/modal";

type Props = {
  visible: boolean;

  titulo: string;
  setTitulo: (value: string) => void;

  descricao: string;
  setDescricao: (value: string) => void;

  data: string;
  setData: (value: string) => void;

  horario: string;
  setHorario: (value: string) => void;

  duracao: string;
  setDuracao: (value: string) => void;

  local: string;
  setLocal: (value: string) => void;

  onSalvar: () => void;
  onExcluir: () => void;
  onClose: () => void;
};

export default function ModalEditarEvento({

  visible,

  titulo,
  setTitulo,

  descricao,
  setDescricao,

  data,
  setData,

  horario,
  setHorario,

  duracao,
  setDuracao,

  local,
  setLocal,

  onSalvar,
  onExcluir,
  onClose,

}: Props) {

  return (

    <Modal
      transparent={true}
      visible={visible}
      animationType="fade"
    >

      <View style={styles.modalOverlay}>

        <View
          style={[
            styles.modalContainer,
            {
              width: "92%",
              maxHeight: "90%",
            }
          ]}
        >

          {/* EXCLUIR */}
          <TouchableOpacity
            onPress={onExcluir}
            style={{
              alignSelf: "flex-end",
              marginBottom: 10,
            }}
          >
            <Text
              style={{
                color: "#d11a2a",
                fontWeight: "bold",
                fontSize: 12,
              }}
            >
              Excluir Evento
            </Text>
          </TouchableOpacity>

          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ width: "100%" }}
          >

            <Text
              style={[
                styles.modalText,
                {
                  fontWeight: "bold",
                  fontSize: 20,
                }
              ]}
            >
              Editar Evento
            </Text>

            {/* TÍTULO */}
            <TextInput
              placeholder="Título"
              value={titulo}
              onChangeText={setTitulo}

              style={{
                width: "100%",
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 8,
                padding: 10,
                marginBottom: 10,
              }}
            />

            {/* DESCRIÇÃO */}
            <TextInput
              placeholder="Descrição"
              value={descricao}
              onChangeText={setDescricao}

              multiline

              style={{
                width: "100%",
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 8,
                padding: 10,
                marginBottom: 10,
                height: 100,
                textAlignVertical: "top",
              }}
            />

            {/* DATA */}
            <TextInput
              placeholder="Data"
              value={data}
              onChangeText={setData}

              style={{
                width: "100%",
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 8,
                padding: 10,
                marginBottom: 10,
              }}
            />

            {/* HORÁRIO */}
            <TextInput
              placeholder="Horário"
              value={horario}
              onChangeText={setHorario}

              style={{
                width: "100%",
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 8,
                padding: 10,
                marginBottom: 10,
              }}
            />

            {/* DURAÇÃO */}
            <TextInput
              placeholder="Duração"
              value={duracao}
              onChangeText={setDuracao}

              style={{
                width: "100%",
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 8,
                padding: 10,
                marginBottom: 10,
              }}
            />

            {/* LOCAL */}
            <TextInput
              placeholder="Local"
              value={local}
              onChangeText={setLocal}

              style={{
                width: "100%",
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 8,
                padding: 10,
                marginBottom: 20,
              }}
            />

                       {/* BOTÕES */}
            <View style={styles.actions}>

              <TouchableOpacity
                onPress={onClose}
              >
                <Text style={styles.cancelar}>
                  Cancelar
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={onSalvar}
              >
                <Text style={styles.confirmar}>
                  Confirmar
                </Text>
              </TouchableOpacity>

            </View>

          </ScrollView>

        </View>

      </View>

    </Modal>
  );
}