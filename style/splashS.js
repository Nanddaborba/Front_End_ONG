import { StyleSheet } from 'react-native'; // Importa o módulo StyleSheet do React Native para criar estilos

// Cria um objeto de estilos usando StyleSheet.create
export const styles = StyleSheet.create({
  // Estilo para o container principal
  container: {
    flex: 1, // Define que o container ocupará todo o espaço disponível
    backgroundColor: '#FF007A', // Define a cor de fundo como rosa (#FF007A)
    justifyContent: 'center', // Alinha os itens no centro ao longo do eixo vertical
    alignItems: 'center', // Alinha os itens no centro ao longo do eixo horizontal
  },

  // Estilo para a imagem do logo
  logo: {
    width: 200, // Define a largura do logo como 200 unidades
    height: 200, // Define a altura do logo como 200 unidades
  },

  // Estilo para o texto principal (título)
  mainText: {
    marginTop: 40, // Define uma margem superior de 40 unidades
    fontSize: 23, // Define o tamanho da fonte como 23 unidades
    color: '#fff', // Define a cor do texto como branco (#fff)
    fontFamily: 'Montserrat-Bold', // Define a fonte utilizada como 'Montserrat-Bold'
  },

  // Estilo para o texto de carregamento
  loadingText: {
    marginTop: 40, // Define uma margem superior de 40 unidades
    fontSize: 15, // Define o tamanho da fonte como 15 unidades
    color: '#fff', // Define a cor do texto como branco (#fff)
    fontFamily: 'Montserrat-Medium', // Define a fonte utilizada como 'Montserrat-Medium'
  },
});
