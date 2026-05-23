
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  containerTitulo: {
    margin: 13,
  },

  subText: {
    marginTop: 10,
    fontSize: 14,
    color: '#B1B1B1',
    fontFamily: 'Montserrat-Medium',
  },

  containerDados: {
    margin: 13,
    gap: 10,
  },

  categoryText: {
    marginTop: 15,
    fontSize: 15,
    color: '#000',
    fontFamily: 'Montserrat-Bold',
  },

  dadosBox: {
   marginTop: 1,
    backgroundColor: '#f8e9e926',

    width: '100%', 
    height: 47,

    borderRadius: 8,
    borderColor: '#B1B1B1',
    borderWidth: 1,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 12, 
  },

  dadosText: {
    color: '#000',
    flex: 1,
  },

  botaoAgendar: {
    backgroundColor: '#09BAE1',
    borderRadius: 30,
    width: 300,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  },

  botaoText: {
    color: '#fff',
    fontFamily: 'Montserrat-Medium',
  },

  containerButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    width: 20,
    height: 20,
    marginLeft: 10, 
  },


loadingOverlay:{
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.1)',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 999,
},



});