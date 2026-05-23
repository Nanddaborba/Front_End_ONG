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
  
  dadosTextDesc: {
    color: '#000',
    flex: 1,
    textAlignVertical: 'top',
    height: 100,
  },

  botaoPublicar: {
    backgroundColor: '#f4d003',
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

dadosBoxDesc: {
    marginTop: 1,
    backgroundColor: '#f8e9e926',

    width: '100%', 
    height: 120,

    borderRadius: 8,
    borderColor: '#B1B1B1',
    borderWidth: 1,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 12, 
  },

  uploadBox: {
  height: 227,
  borderWidth: 1,
  borderColor: '#B1B1B1',
  borderRadius: 8,
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: 15,
},

previewImage: {
  width: '100%',
  height: '100%',
  borderRadius: 8,
},

uploadIcon: {
  width: 40,
  height: 40,
  marginBottom: 8,
  opacity: 0.6,
},

uploadText: {
  color: '#999',
  fontSize: 14,
  textAlign: 'center',
},


overlay: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.5)', 
  justifyContent: 'center',
  alignItems: 'center',
},

overlayText: {
  color: '#fff',
  fontWeight: 'bold',
  fontSize: 14,
},

imageContainer: {
  width: '100%',
  height: '100%',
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