import { StyleSheet } from 'react-native'; // Importa o módulo StyleSheet do React Native para criar estilos

// Cria um objeto de estilos usando StyleSheet.create
export const styles = StyleSheet.create({
  
  // Estilo para o container principal da tela
  container: {
    flex: 1, // O container ocupa todo o espaço disponível
    backgroundColor: '#fff', // Define a cor de fundo como branco
  },


  // Estilo para o container do título
  containerTitulo: {
    justifyContent: 'left', // Alinha o conteúdo à esquerda
    alignItems: 'left', // Alinha o conteúdo à esquerda
    margin: 13, // Margem de 13 unidades ao redor do container
  },

  // Estilo para o texto secundário
  subText: {
    marginTop: 10, // Margem superior de 10 unidades
    fontSize: 14, // Tamanho da fonte como 14 unidades
    color: '#fff', // Define a cor do texto como branco
    fontFamily: 'Montserrat-Medium', // Fonte como 'Montserrat-Medium'
    color: '#B1B1B1', // Sobrescreve a cor do texto como um cinza claro
  },

  // Estilo para o container de dados
  containerDados: {
   width: 280,
  height: 380,
  backgroundColor: '#F4F4F4',
  borderRadius: 10,
  padding: 20,
  gap: 10,
  alignSelf: 'center', // centraliza horizontalmente
  justifyContent: 'center', // alinha itens internos verticalmente
  alignItems: 'center', // alinha itens internos horizontalmente
  marginTop: 50,

},
 QRCODE:{
   width: 190,
  height: 190,
 }
 
 
});
