import { useRouter } from 'expo-router';

import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useAuth } from '../context/authContext';

export default function MenuSuperior({
  title,
  backgroundColor,
  showFuncionario = true
}) {

  const router = useRouter();

  const {
    tipoUsuario,
    setTipoUsuario
  } = useAuth();

  function handleLogout() {

    // VOLTA PARA USUÁRIO
    setTipoUsuario('usuario');

    // REDIRECIONA
    router.replace('/feedUsuario');

  }

  return (

    <View
      style={[
        styles.container,
        { backgroundColor }
      ]}
    >

      <Text style={styles.title}>
        {title}
      </Text>

      {/* ================= USUÁRIO ================= */}

      {showFuncionario &&
        tipoUsuario !== 'funcionario' && (

        <TouchableOpacity
          style={styles.botaoFuncionario}
          onPress={() =>
            router.push('/loginFunc')
          }
        >

          <Text style={styles.textoBotao}>
            Área Funcionário
          </Text>

        </TouchableOpacity>

      )}

      {/* ================= FUNCIONÁRIO ================= */}

      {tipoUsuario === 'funcionario' && (

        <TouchableOpacity
          style={styles.botaoFuncionario}
          onPress={handleLogout}
        >

          <Text style={styles.textoBotao}>
            Sair
          </Text>

        </TouchableOpacity>

      )}

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    width: '100%',
    height: 80,

    justifyContent: 'center',

    paddingTop: 30,
    paddingHorizontal: 10,
  },

  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  botaoFuncionario: {
    position: 'absolute',
    right: 15,
    top: 40,
  },

  textoBotao: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },

});