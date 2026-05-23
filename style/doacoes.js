import { StyleSheet } from 'react-native'; // Importa o módulo StyleSheet do React Native para criar estilos

// Cria um objeto de estilos usando StyleSheet.create
export const styles = StyleSheet.create({
  
  // Estilo para o container principal da tela
  container: {
    flex: 1, // O container ocupa todo o espaço disponível
    backgroundColor: '#fff', // Define a cor de fundo como branco
  },

  // Estilo para o menu superior
  menuContainer: {
    flexDirection: 'row', // Alinha os itens do menu em uma linha
    justifyContent: 'space-around', // Espaço igual entre os itens
    alignItems: 'center', // Alinha os itens verticalmente ao centro
    backgroundColor: '#09BAE1', // Cor de fundo do menu
    paddingVertical: 10, // Espaçamento vertical no menu
    position: 'relative', // Mantém o menu fixo na parte superior
    top: 0, // Alinha ao topo da tela
    left: 0, // Alinha à esquerda
    right: 0, // Alinha à direita
    height: 65, // Define a altura do menu
  },


  // Estilo para o container do título
  containerTitulo: {
    justifyContent: 'left', // Alinha o conteúdo à esquerda
    alignItems: 'left', // Alinha o conteúdo à esquerda
    margin: 13, // Margem de 13 unidades ao redor do container
  },


  // Estilo para o texto principal
  mainText: {
    marginTop: 15, // Margem superior de 15 unidades
    fontSize: 20, // Tamanho da fonte como 20 unidades
    color: '#000000', // Cor do texto como preto
    fontFamily: 'Montserrat-Bold', // Fonte como 'Montserrat-Bold'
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
    justifyContent: 'center', // Alinha o conteúdo à esquerda
    alignItems: 'center', // Alinha o conteúdo à esquerda
    margin: 13, // Margem de 13 unidades ao redor do container
  },

  
  // Estilo para o botão de desconectar
  botaoDoacao: {
  borderRadius: 10,
  borderWidth: 1,
  borderColor: '#B1B1B1',
  borderStyle: 'solid',
  width: 350,
  height: 40,
  flexDirection: 'row',       // mesmo ajuste para o outro botão
  justifyContent: 'flex-start',
  alignItems: 'center',
  paddingLeft: 10,
  marginTop: 8, 
    
  },

  // Estilo para o botão de alterar
  botaoTransferir: {
  borderRadius: 10,
  borderWidth: 1,
  borderColor: '#B1B1B1',
  borderStyle: 'solid',
  width: 350,
  height: 40,
  flexDirection: 'row',       // mesmo ajuste para o outro botão
  justifyContent: 'flex-start',
  alignItems: 'center',
  paddingLeft: 10,
  marginTop: 8, 
  },


 botaoImage: {
  width: 24,    // Ajuste o tamanho que quiser
  height: 24,
  marginRight: 8,  // Espaço entre imagem e texto
  resizeMode: 'contain',
},

 Seta: {
  width: 15,    // Ajuste o tamanho que quiser
  height: 15,
  marginLeft: 170, // Espaço entre imagem e texto
  resizeMode: 'contain',
},

  // Estilo para o texto do botão
  botaoText: {
    color: '#000000', // Cor do texto como preto
    fontFamily: 'Montserrat-Medium', // Fonte como 'Montserrat-Medium'
  },


});
