import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },

  scrollContent: {
    paddingBottom: 30,
  },

  content: {
    flex: 1,
    padding: 20,
  },

  subText: {
    color: "#888",
    marginBottom: 10,
  },

  tabs: {
    flexDirection: "row",
    gap: 20,
    marginBottom: 15,
  },

  tabText: {
    fontSize: 16,
    color: "#aaa",
  },

  tabAtiva: {
    color: "#000",
    fontWeight: "bold",
    borderBottomWidth: 2,
    borderBottomColor: "#6a0dad",
    paddingBottom: 5,
  },

  calendarBox: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 15,
    overflow: "hidden",
  },

  lista: {
    gap: 10,
  },

  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.08,
    shadowRadius: 4,

    elevation: 3,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  titulo: {
    fontWeight: "bold",
    fontSize: 15,
    flex: 1,
    marginRight: 10,
  },

  status: {
    fontWeight: "bold",
    textTransform: "capitalize",
    fontSize: 12,
  },

  statusPendente: {
    color: "#e6a700",
  },

  statusRealizado: {
    color: "green",
  },

  statusCancelado: {
    color: "red",
  },

  sub: {
    color: "#777",
    fontSize: 12,
    marginTop: 10,
    fontWeight: "bold",
  },

  info: {
    marginTop: 5,
    fontSize: 13,
    color: "#333",
  },

  detalhes: {
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingTop: 10,
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    gap: 10,
  },

  botaoCancelar: {
    flex: 1,
    backgroundColor: "#d9534f",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  botaoRealizado: {
    flex: 1,
    backgroundColor: "#5cb85c",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
  },

});