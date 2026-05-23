import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },

  modalContainer: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },

  modalText: {
    fontSize: 16,
    marginBottom: 15,
    textAlign: 'center',
  },

  modalButton: {
    backgroundColor: '#09BAE1',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  modalButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
   cancelar: {
    color: "#999",
    fontSize: 16,
  },

  confirmar: {
    color: "#ceaf02",
    fontWeight: "bold",
    fontSize: 16,
  },
   actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 15,
    marginTop: 10,
  },

});