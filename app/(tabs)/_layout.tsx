import { Tabs } from 'expo-router';
import { Image } from 'react-native';

import { useAuth } from '../../context/authContext';

export default function TabLayout() {

  const { tipoUsuario } = useAuth();

  return (

    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#000",
        tabBarInactiveTintColor: "#000",
      }}
    >

      {/* ================= USUÁRIO ================= */}

      <Tabs.Screen
        name="feedUsuario"
        options={{
          href: tipoUsuario === "usuario"
            ? "/feedUsuario"
            : null,

          title: "Home",

          tabBarIcon: ({ color, size }) => (

            <Image
              source={require("../../assets/images/home.png")}
              style={{
                width: size,
                height: size,
                tintColor: color,
              }}
              resizeMode="contain"
            />

          ),
        }}
      />

      <Tabs.Screen
        name="doacoes"
        options={{
          href: tipoUsuario === "usuario"
            ? "/doacoes"
            : null,

          title: "Doações",

          tabBarIcon: ({ color, size }) => (

            <Image
              source={require("../../assets/images/doacao.png")}
              style={{
                width: size,
                height: size,
                tintColor: color,
              }}
              resizeMode="contain"
            />

          ),
        }}
      />

      {/* ================= FUNCIONÁRIO ================= */}

      <Tabs.Screen
        name="feedFuncionario"
        options={{
          href: tipoUsuario === "funcionario"
            ? "/feedFuncionario"
            : null,

          title: "Home",

          tabBarIcon: ({ color, size }) => (

            <Image
              source={require("../../assets/images/home.png")}
              style={{
                width: size,
                height: size,
                tintColor: color,
              }}
              resizeMode="contain"
            />

          ),
        }}
      />

      <Tabs.Screen
        name="publicarPosts"
        options={{
          href: tipoUsuario === "funcionario"
            ? "/publicarPosts"
            : null,

          title: "Publicações",

          tabBarIcon: ({ color, size }) => (

            <Image
              source={require("../../assets/images/adicionarFoto.png")}
              style={{
                width: size,
                height: size,
                tintColor: color,
              }}
              resizeMode="contain"
            />

          ),
        }}
      />

      <Tabs.Screen
        name="calendario"
        options={{
          href: tipoUsuario === "funcionario"
            ? "/calendario"
            : null,

          title: "Calendário",

          tabBarIcon: ({ color, size }) => (

            <Image
              source={require("../../assets/images/calendario.png")}
              style={{
                width: size,
                height: size,
                tintColor: color,
              }}
              resizeMode="contain"
            />

          ),
        }}
      />

      {/* ================= OCULTAS ================= */}

      <Tabs.Screen
        name="agendamento"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="transferencia"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="loginFunc"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="index"
        options={{
          href: null,
        }}
      />

    </Tabs>

  );
}