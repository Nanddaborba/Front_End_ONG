import {
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { styles } from "../style/postCard";

export default function PostCard({
  post,
  tipoUsuario,
  onPressParticipar,
  onPressEditar,
}) {

  return (
    <View style={styles.card}>

      {/* TOPO */}
      <View style={styles.header}>

        <Text style={styles.titulo}>
          {post.titulo}
        </Text>

        {tipoUsuario === "funcionario" && (
          <TouchableOpacity
            style={styles.botaoEditar}
            onPress={() => onPressEditar(post)}
          >
            <Text style={styles.textoEditar}>
              Editar
            </Text>
          </TouchableOpacity>
        )}

      </View>

      <Image
        source={
          typeof post.imagem === "string"
            ? { uri: post.imagem }
            : post.imagem
        }
        style={styles.image}
      />

      <View style={styles.content}>

        <Text style={styles.text}>
          <Text style={styles.bold}>Descrição: </Text>
          {post.descricao}
        </Text>

        <Text style={styles.text}>
          <Text style={styles.bold}>Horário do evento: </Text>
          {post.horario}
        </Text>

        <Text style={styles.text}>
          <Text style={styles.bold}>Data do evento: </Text>
          {post.data}
        </Text>

        <Text style={styles.text}>
          <Text style={styles.bold}>Duração do evento: </Text>
          {post.duracao}
        </Text>

        <Text style={styles.text}>
          <Text style={styles.bold}>Local do evento: </Text>
          {post.local}
        </Text>

        {/* BOTÃO USUÁRIO */}
        {tipoUsuario === "usuario" && (
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.botaoParticipar}
              onPress={() => onPressParticipar(post)}
            >
              <Text style={styles.textoParticipar}>
                Participar
              </Text>
            </TouchableOpacity>
          </View>
        )}

      </View>

    </View>
  );
}