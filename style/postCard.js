import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 12,
    padding: 12,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  /* HEADER */
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  titulo: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
    flex: 1,
    marginRight: 10,
  },

  /* BOTÃO EDITAR */
  botaoEditar: {
    backgroundColor: "#f4d003",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
  },

  textoEditar: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 13,
  },

  image: {
    width: "100%",
    height: 180,
    borderRadius: 8,
    marginBottom: 10,
  },

  content: {
    gap: 6,
  },

  text: {
    fontSize: 13,
    color: "#333",
  },

  bold: {
    fontWeight: "bold",
    color: "#000",
  },

  /* FOOTER */
  footer: {
    width: "100%",
    alignItems: "flex-end",
    marginTop: 15,
  },

  /* BOTÃO PARTICIPAR */
  botaoParticipar: {
    backgroundColor: "#f4d003",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },

  textoParticipar: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 14,
  },
});