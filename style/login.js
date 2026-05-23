import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#fff",
   
  },

  content:{
flex: 1,
  padding: 20,
  },

  title: {
    fontSize: 26,
    textAlign: "center",
    fontWeight: "bold",
    color: "#ff007a",
    marginVertical: 20,
  },

  input: {
    marginBottom: 10,
  },

  errorText: {
    color: "red",
    fontSize: 14,
    marginBottom: 10,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },

  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: "#ff007a",
    marginRight: 8,
  },

  checkboxChecked: {
    backgroundColor: "#ff007a",
  },

  checkboxLabel: {
    fontSize: 14,
  },

  button: {
    backgroundColor: "#ff007a",
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    marginTop: 20,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

});