import DateTimePicker from '@react-native-community/datetimepicker';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';

import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import DefaultSpinner from '../../components/DefaultSpinner';
import MenuSuperior from '../../components/MenuSuperior';
import ModalMensagem from '../../components/modal';

import { usePublicarEvento } from '../../hooks/publicarEventos';

import { styles } from '../../style/publicarPosts';

export default function PublicarEvento() {

  const router = useRouter();

  const {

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
    setStatus,

  } = usePublicarEvento();

  const [showDatePicker, setShowDatePicker] =
    useState(false);

  const [showTimePicker, setShowTimePicker] =
    useState(false);

  const [modalVisible, setModalVisible] =
    useState(false);

  /* ================= MODAL ================= */

  useEffect(() => {

    if (
      mensagem &&
      mensagem.trim() !== ''
    ) {

      setModalVisible(true);

    }

  }, [mensagem]);

  const fecharModal = () => {

    setModalVisible(false);

    setMensagem('');
    setStatus('');

  };

  /* ================= DATA ================= */

  const onChangeDate = (
    event,
    selectedDate
  ) => {

    setShowDatePicker(false);

    if (selectedDate) {

      setDate(selectedDate);

    }

  };

  /* ================= HORA ================= */

  const onChangeTime = (
    event,
    selectedTime
  ) => {

    setShowTimePicker(false);

    if (selectedTime) {

      setTime(selectedTime);

    }

  };

  /* ================= IMAGEM ================= */

  const escolherImagem = async () => {

    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {

      alert(
        'Permissão para acessar a galeria é necessária!'
      );

      return;

    }

    const result =
      await ImagePicker.launchImageLibraryAsync({

        mediaTypes:
          ImagePicker.MediaTypeOptions.Images,

        quality: 1,

      });

    if (!result.canceled) {

      setImagem(result.assets[0].uri);

    }

  };

  /* ================= PUBLICAR ================= */

  const handlePublicar = async () => {

    if (loading) return;

    await publicar();

  };

  return (

    <View style={styles.container}>

      <MenuSuperior
        title="Postagem de eventos"
        backgroundColor="#f4d003"
        showFuncionario={false}
      />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingBottom: 30
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        <View style={styles.containerTitulo}>

          <Text style={styles.subText}>
            Realize a postagem de eventos abaixo:
          </Text>

        </View>

        <View style={styles.containerDados}>

          {/* TÍTULO */}

          <Text style={styles.categoryText}>
            Título do evento:
          </Text>

          <View style={styles.dadosBox}>

            <TextInput
              style={styles.dadosText}
              value={titulo}
              onChangeText={setTitulo}
              placeholder="Evento Amor Ganhando Forma"
              placeholderTextColor="#999"
            />

          </View>

          {/* DESCRIÇÃO */}

          <Text style={styles.categoryText}>
            Descrição:
          </Text>

          <View style={styles.dadosBoxDesc}>

            <TextInput
              style={styles.dadosTextDesc}
              value={descricao}
              onChangeText={setDescricao}
              placeholder="Descrição do Evento"
              placeholderTextColor="#999"
              multiline
              numberOfLines={4}
            />

          </View>

          {/* DATA */}

          <Text style={styles.categoryText}>
            Informe a data do evento:
          </Text>

          <TouchableOpacity
            onPress={() =>
              setShowDatePicker(true)
            }
            style={styles.dadosBox}
          >

            <View
              style={{
                flexDirection: 'row',
                justifyContent:
                  'space-between',
                alignItems: 'center',
              }}
            >

              <Text style={styles.dadosText}>

                {date.toLocaleDateString()}

              </Text>

              <Image
                source={require('../../assets/images/calendario.png')}
                style={{
                  width: 20,
                  height: 20
                }}
              />

            </View>

          </TouchableOpacity>

          {showDatePicker && (

            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              onChange={onChangeDate}
              minimumDate={new Date()}
            />

          )}

          {/* HORA */}

          <Text style={styles.categoryText}>
            Informe o horário do evento:
          </Text>

          <TouchableOpacity
            onPress={() =>
              setShowTimePicker(true)
            }
            style={styles.dadosBox}
          >

            <View
              style={{
                flexDirection: 'row',
                justifyContent:
                  'space-between',
                alignItems: 'center',
              }}
            >

              <Text style={styles.dadosText}>

                {time.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}

              </Text>

              <Image
                source={require('../../assets/images/relogio.png')}
                style={styles.icon}
              />

            </View>

          </TouchableOpacity>

          {showTimePicker && (

            <DateTimePicker
              value={time}
              mode="time"
              display="default"
              onChange={onChangeTime}
            />

          )}

          {/* DURAÇÃO */}

          <Text style={styles.categoryText}>
            Duração do evento:
          </Text>

          <View style={styles.dadosBox}>

            <TextInput
              style={styles.dadosText}
              value={duracao}
              onChangeText={setDuracao}
              placeholder="ex: 30 minutos"
              placeholderTextColor="#999"
            />

          </View>

          {/* LOCAL */}

          <Text style={styles.categoryText}>
            Local do evento:
          </Text>

          <View style={styles.dadosBox}>

            <TextInput
              style={styles.dadosText}
              value={local}
              onChangeText={setLocal}
              placeholder="Rua Brasil 123 - CEP: 01234-567"
              placeholderTextColor="#999"
            />

          </View>

          {/* IMAGEM */}

          <Text style={styles.categoryText}>
            Imagem do evento:
          </Text>

          <TouchableOpacity
            style={styles.uploadBox}
            onPress={escolherImagem}
            activeOpacity={0.8}
          >

            {!imagem ? (

              <View
                style={{
                  alignItems: 'center'
                }}
              >

                <Image
                  source={require('../../assets/images/adicionarFoto.png')}
                  style={styles.uploadIcon}
                />

                <Text style={styles.uploadText}>
                  Toque para selecionar uma imagem
                </Text>

              </View>

            ) : (

              <View style={styles.imageContainer}>

                <Image
                  source={{ uri: imagem }}
                  style={styles.previewImage}
                />

                <View style={styles.overlay}>

                  <Text style={styles.overlayText}>
                    Clique para substituir
                  </Text>

                </View>

              </View>

            )}

          </TouchableOpacity>

        </View>

        {/* BOTÃO */}

        <View style={styles.containerButton}>

          <TouchableOpacity
            style={styles.botaoPublicar}
            onPress={handlePublicar}
            disabled={loading}
          >

            <Text style={styles.botaoText}>
              Publicar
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