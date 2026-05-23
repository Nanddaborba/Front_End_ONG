import { useState } from "react";

import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import {
  Calendar,
  LocaleConfig,
} from "react-native-calendars";

import MenuSuperior from "../../components/MenuSuperior";

import { useCalendario } from "../../hooks/calendario";

import { styles } from "../../style/calendario";

/* PT-BR */
LocaleConfig.locales["pt-br"] = {

  monthNames: [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ],

  monthNamesShort: [
    "Jan",
    "Fev",
    "Mar",
    "Abr",
    "Mai",
    "Jun",
    "Jul",
    "Ago",
    "Set",
    "Out",
    "Nov",
    "Dez",
  ],

  dayNames: [
    "Domingo",
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado",
  ],

  dayNamesShort: [
    "Dom",
    "Seg",
    "Ter",
    "Qua",
    "Qui",
    "Sex",
    "Sáb",
  ],

  today: "Hoje",
};

LocaleConfig.defaultLocale = "pt-br";

export default function Calendario() {

 
  const tipoUsuario = "funcionario";

  const {
    abaAtiva,
    setAbaAtiva,
    dadosExibidos,
    setDataSelecionada,
    markedDates,
  } = useCalendario();

  const [itemSelecionado, setItemSelecionado] =
    useState(null);

  return (

    <View style={styles.container}>

      <MenuSuperior
        title="Calendário"
        showFuncionario={false}
        backgroundColor="#4B0082"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        <View style={styles.content}>

          <Text style={styles.subText}>
            Confira as datas das doações e dos próximos eventos
          </Text>

          {/* ABAS */}
          <View style={styles.tabs}>

            <TouchableOpacity
              onPress={() => {
                setAbaAtiva("eventos");
                setItemSelecionado(null);
              }}
            >
              <Text
                style={[
                  styles.tabText,
                  abaAtiva === "eventos" &&
                  styles.tabAtiva,
                ]}
              >
                Eventos
              </Text>
            </TouchableOpacity>

            {/* SOMENTE FUNCIONÁRIO */}
            {tipoUsuario === "funcionario" && (

              <TouchableOpacity
                onPress={() => {
                  setAbaAtiva("agendamentos");
                  setItemSelecionado(null);
                }}
              >
                <Text
                  style={[
                    styles.tabText,
                    abaAtiva === "agendamentos" &&
                    styles.tabAtiva,
                  ]}
                >
                  Doações
                </Text>
              </TouchableOpacity>

            )}

          </View>

          {/* CALENDÁRIO */}
          <View style={styles.calendarBox}>

            <Calendar
              onDayPress={(day) => {
                setDataSelecionada(day.dateString);
                setItemSelecionado(null);
              }}

              markedDates={markedDates}

              theme={{
                todayTextColor: "#6a0dad",
                selectedDayBackgroundColor: "#6a0dad",
                arrowColor: "#000",
                monthTextColor: "#6a0dad",
                textDayFontWeight: "500",
                textMonthFontWeight: "bold",
              }}
            />

          </View>

          {/* LISTA */}
          <View style={styles.lista}>

            {dadosExibidos.length === 0 ? (

              <Text style={{ color: "#999" }}>
                Nenhum registro para este dia.
              </Text>

            ) : (

              dadosExibidos.map((item) => (

                <TouchableOpacity
                  key={item.id}
                  style={styles.card}
                  activeOpacity={0.9}
                  onPress={() =>
                    setItemSelecionado(
                      itemSelecionado?.id === item.id
                        ? null
                        : item
                    )
                  }
                >

                  {/* TOPO */}
                  <View style={styles.cardHeader}>

                    <Text style={styles.titulo}>

                      {abaAtiva === "eventos"
                        ? item.titulo
                        : `Doação de ${item.nome}`}

                    </Text>

                    <Text
                      style={[
                        styles.status,

                        item.status === "cancelado" &&
                        styles.statusCancelado,

                        item.status === "realizado" &&
                        styles.statusRealizado,

                        item.status === "pendente" &&
                        styles.statusPendente,
                      ]}
                    >
                      {item.status}
                    </Text>

                  </View>

                  <Text style={styles.info}>
                    {item.data} - {item.horario}
                  </Text>

                  {/* DETALHES */}
                  {itemSelecionado?.id === item.id && (

                    <View style={styles.detalhes}>

                      <Text style={styles.sub}>
                        Descrição
                      </Text>

                      <Text style={styles.info}>
                        {item.descricao}
                      </Text>

                      {abaAtiva === "eventos" ? (

                        <>

                          <Text style={styles.sub}>
                            Local
                          </Text>

                          <Text style={styles.info}>
                            {item.local}
                          </Text>

                          <Text style={styles.sub}>
                            Duração
                          </Text>

                          <Text style={styles.info}>
                            {item.duracao}
                          </Text>

                        </>

                      ) : (

                        <>

                          <Text style={styles.sub}>
                            Participante
                          </Text>

                          <Text style={styles.info}>
                            {item.nome}
                          </Text>

                          <Text style={styles.info}>
                            {item.telefone}
                          </Text>

                          <Text style={styles.info}>
                            {item.email}
                          </Text>

                        </>

                      )}

                      {/* BOTÕES SOMENTE FUNCIONÁRIO */}
                      {tipoUsuario === "funcionario" &&
                        item.status === "pendente" && (

                        <View style={styles.actions}>

                          <TouchableOpacity
                            style={styles.botaoCancelar}
                          >
                            <Text style={styles.textoBotao}>
                              Cancelar
                            </Text>
                          </TouchableOpacity>

                          <TouchableOpacity
                            style={styles.botaoRealizado}
                          >
                            <Text style={styles.textoBotao}>
                              Realizado
                            </Text>
                          </TouchableOpacity>

                        </View>

                      )}

                    </View>

                  )}

                </TouchableOpacity>

              ))

            )}

          </View>

        </View>

      </ScrollView>

    </View>
  );
}