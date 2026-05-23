import { useRouter } from 'expo-router';
import React from "react";
import { Image, Text, TouchableOpacity, View } from 'react-native';
import MenuSuperior from "../../components/MenuSuperior";
import { styles } from '../../style/doacoes';

export default function Doacao() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      
      {/* ✅ NOVO MENU SUPERIOR */}
      <MenuSuperior title="Doações" backgroundColor="#09BAE1" />

      <View style={styles.containerTitulo}>
        <Text style={styles.subText}>
          Faça um agendamento para realizar uma doação ou transfira um valor
        </Text>
      </View>

      <View style={styles.containerDados}>
        <TouchableOpacity
          style={styles.botaoDoacao}
          onPress={() => router.push("/agendamento")}
        >
          <Image
            source={require('../../assets/images/agendamento.png')}
            style={styles.botaoImage}
          />
          <Text style={styles.botaoText}>Agendar Doação</Text>
          <Image
            source={require('../../assets/images/seta-direita.png')}
            style={styles.Seta}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoTransferir}
          onPress={() => router.push("/(tabs)/transferencia")}
        >
          <Image
            source={require('../../assets/images/transferir.png')}
            style={styles.botaoImage}
          />
          <Text style={styles.botaoText}>Transferir Valor</Text>
          <Image
            source={require('../../assets/images/seta-direita.png')}
            style={styles.Seta}
          />
        </TouchableOpacity>
      </View>

    </View>
  );
}