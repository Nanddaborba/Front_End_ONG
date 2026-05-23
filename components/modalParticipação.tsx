import React from "react";

import {
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { styles } from "../style/modalParticipacao";

type Props = {
  visible: boolean;

  evento: string;

  nome: string;
  setNome: (value: string) => void;

  email: string;
  setEmail: (value: string) => void;

  telefone: string;
  setTelefone: (value: string) => void;

  onClose: () => void;

  onConfirmar: () => void;
};

export default function ModalParticipacao({

  visible,

  evento,

  nome,
  setNome,

  email,
  setEmail,

  telefone,
  setTelefone,

  onClose,

  onConfirmar,

}: Props) {

  return (

    <Modal
      transparent
      visible={visible}
      animationType="fade"
    >

      <View style={styles.overlay}>

        <View style={styles.container}>

          <Text style={styles.titulo}>
            Participar do Evento
          </Text>

          <Text style={styles.evento}>
            {evento}
          </Text>

          {/* NOME */}
          <TextInput
            placeholder="Nome"
            value={nome}
            onChangeText={setNome}
            style={styles.input}
          />

          {/* EMAIL */}
          <TextInput
            placeholder="E-mail"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            style={styles.input}
          />

          {/* TELEFONE */}
          <TextInput
            placeholder="Telefone"
            value={telefone}
            onChangeText={setTelefone}
            keyboardType="phone-pad"
            style={styles.input}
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
              onPress={onConfirmar}
            >
              <Text style={styles.confirmar}>
                Confirmar
              </Text>
            </TouchableOpacity>

          </View>

        </View>

      </View>

    </Modal>

  );
}