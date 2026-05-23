import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Image, Text, View } from 'react-native';
import MenuSuperior from '../../components/MenuSuperior';
import { styles } from '../../style/transferencia';

export default function Agendamento() {

   const navigation = useNavigation();

  return (
    <View style={styles.container}>
     <MenuSuperior 
             title="Transferir valor" 
             backgroundColor="#09BAE1" 
           />


      {/* Título */}
      <View style={styles.containerTitulo}>
        <Text style={styles.subText}>Leia o QRCODE para ser redirecionado ao nosso chat do whatsApp e efetuar a tranferência:</Text>
      </View>

      {/* Campos de entrada */}
      <View style={styles.containerDados}>
         <Image source={require("../../assets/images/QRCode.png")} style={styles.QRCODE}/>
        <Text>O Amor ganhando forma</Text>
       
      </View>
    </View>
  );
}
