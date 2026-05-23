import DateTimePicker from '@react-native-community/datetimepicker';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

import DefaultSpinner from '../../components/DefaultSpinner';
import MenuSuperior from '../../components/MenuSuperior';
import ModalMensagem from '../../components/modal';
import { styles } from '../../style/agendamentoStyle';

// HOOK
import { useAgendamento } from '../../hooks/agendamento';

export default function Agendamento() {

  const router = useRouter();

  const {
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
    status,

    setMensagem // IMPORTANTE
  } = useAgendamento();

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);

  // ABRIR MODAL
  useEffect(() => {

    if (mensagem && mensagem.trim() !== '') {
      setModalVisible(true);
    }

  }, [mensagem]);

  const onChangeDate = (event, selectedDate) => {

    setShowDatePicker(false);

    if (selectedDate) {
      setDate(selectedDate);
    }

  };

  const onChangeTime = (event, selectedTime) => {

    setShowTimePicker(false);

    if (selectedTime) {
      setTime(selectedTime);
    }

  };

  const formatarTelefone = (valor) => {

    const numeros = valor.replace(/\D/g, '');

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

  };

  const handleAgendar = async () => {

    if (loading) return;

    await agendar();

  };

  const fecharModal = () => {

    setModalVisible(false);

    // LIMPA A MENSAGEM
    setMensagem('');

  };

  return (

    <View style={styles.container}>

      <MenuSuperior
        title="Agendar uma doação"
        backgroundColor="#09BAE1"
      />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.containerTitulo}>
          <Text style={styles.subText}>
            Faça um agendamento para realizar uma doação presencial:
          </Text>
        </View>

        <View style={styles.containerDados}>

          <Text style={styles.categoryText}>
            Descreva o item:
          </Text>

          <View style={styles.dadosBox}>
            <TextInput
              style={styles.dadosText}
              value={descricao}
              onChangeText={setDescricao}
              placeholder="ex: Camiseta branca P"
              placeholderTextColor="#999"
            />
          </View>

          <Text style={styles.categoryText}>
            Nome:
          </Text>

          <View style={styles.dadosBox}>
            <TextInput
              style={styles.dadosText}
              value={nomeDoador}
              onChangeText={setNomeDoador}
              placeholder="João Silva"
              placeholderTextColor="#999"
            />
          </View>

          <Text style={styles.categoryText}>
            E-mail:
          </Text>

          <View style={styles.dadosBox}>
            <TextInput
              style={styles.dadosText}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              placeholder="email@gmail.com"
              placeholderTextColor="#999"
            />
          </View>

          <Text style={styles.categoryText}>
            Telefone:
          </Text>

          <View style={styles.dadosBox}>
            <TextInput
              style={styles.dadosText}
              value={telefone}
              onChangeText={(text) =>
                setTelefone(formatarTelefone(text))
              }
              keyboardType="phone-pad"
              placeholder="(11) 91234-5678"
              placeholderTextColor="#999"
            />
          </View>

          <Text style={styles.categoryText}>
            Data:
          </Text>

          <TouchableOpacity
            onPress={() => setShowDatePicker(true)}
            style={styles.dadosBox}
          >

            <Text style={styles.dadosText}>
              {date.toLocaleDateString()}
            </Text>

            <Image
              source={require('../../assets/images/calendario.png')}
              style={{ width: 20, height: 20 }}
            />

          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              onChange={onChangeDate}
            />
          )}

          <Text style={styles.categoryText}>
            Hora:
          </Text>

          <TouchableOpacity
            onPress={() => setShowTimePicker(true)}
            style={styles.dadosBox}
          >

            <Text style={styles.dadosText}>
              {time.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </Text>

            <Image
              source={require('../../assets/images/relogio.png')}
              style={styles.icon}
            />

          </TouchableOpacity>

          {showTimePicker && (
            <DateTimePicker
              value={time}
              mode="time"
              onChange={onChangeTime}
            />
          )}

        </View>

        <View style={styles.containerButton}>

          <TouchableOpacity
            style={styles.botaoAgendar}
            onPress={handleAgendar}
            disabled={loading}
          >

            <Text style={styles.botaoText}>
              Agendar
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

      {/* MODAL */}
      <ModalMensagem
        visible={modalVisible}
        mensagem={mensagem}
        status={status}
        onClose={fecharModal}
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