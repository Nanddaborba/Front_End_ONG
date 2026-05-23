import { router } from "expo-router";

import {
  useRef,
  useState
} from "react";

import { useForm } from "react-hook-form";

import {
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { TextInput } from "react-native-paper";

import DefaultSpinner from "../../components/DefaultSpinner";
import MenuSuperior from "../../components/MenuSuperior";
import ModalMensagem from "../../components/modal";

import { styles } from "../../style/login";

import { useAuth } from "../../context/authContext";

const LoginScreen = () => {

  const { setTipoUsuario } = useAuth();

  const [statusRememberMe, setStatusRememberMe] =
    useState(false);

  const [showPassword, setShowPassword] =
    useState(true);

  const [loading, setLoading] =
    useState(false);

  /* ================= MODAL ================= */

  const [modalVisible, setModalVisible] =
    useState(false);

  const [mensagem, setMensagem] =
    useState("");

  const [status, setStatus] =
    useState("");

  const matriculaRef = useRef(null);

  const passwordRef = useRef(null);

  const {
    handleSubmit,
    setValue,
    watch,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm();

  /* ================= CHECKBOX ================= */

  function changeRememberMe() {

    setStatusRememberMe(!statusRememberMe);

  }

  /* ================= FECHAR MODAL ================= */

  function fecharModal() {

    setModalVisible(false);

    setMensagem("");
    setStatus("");

  }

  /* ================= LOGIN ================= */

  async function onSubmit(data: any) {

    setLoading(true);

    setTimeout(() => {

      setLoading(false);

      if (
        data.matricula === "ADM1234" &&
        data.password === "123"
      ) {

        reset();

        // ALTERA O TIPO
        setTipoUsuario("funcionario");

        // REDIRECIONA
        router.replace("/feedFuncionario");

      } else {

        // ERRO
        setStatus("error");

        setMensagem(
          "Matrícula ou senha inválida."
        );

        setModalVisible(true);

      }

    }, 1500);

  }

  return (

    <View style={styles.container}>

      <MenuSuperior
        title=""
        showFuncionario={false}
        backgroundColor="#FF007A"
      />

      <View style={styles.content}>

        {loading ? (

          <View style={styles.loadingContainer}>

            <DefaultSpinner />

          </View>

        ) : (

          <>

            {/* TITLE */}

            <Text style={styles.title}>
              Login Funcionário
            </Text>

            {/* MATRÍCULA */}

            <TextInput
              label="Matrícula"
              mode="outlined"
              style={styles.input}
              autoCapitalize="characters"
              value={watch("matricula")}
              onChangeText={(text) => {

                setValue(
                  "matricula",
                  text.toUpperCase()
                );

                clearErrors("matricula");

              }}
              onSubmitEditing={() =>
                passwordRef.current?.focus()
              }
              error={!!errors.matricula}
            />

            {errors.matricula && (

              <Text style={styles.errorText}>
                {String(
                  errors.matricula.message
                )}
              </Text>

            )}

            {/* SENHA */}

            <TextInput
              label="Senha"
              mode="outlined"
              style={styles.input}
              secureTextEntry={showPassword}
              value={watch("password")}
              onChangeText={(text) => {

                setValue("password", text);

                clearErrors("password");

              }}
              error={!!errors.password}
              ref={passwordRef}
              right={

                <TextInput.Icon
                  icon={
                    showPassword
                      ? "eye"
                      : "eye-off"
                  }
                  onPress={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                />

              }
            />

            {errors.password && (

              <Text style={styles.errorText}>
                {String(
                  errors.password.message
                )}
              </Text>

            )}

            {/* CHECKBOX */}

            <View style={styles.container}>

              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={changeRememberMe}
              >

                <View
                  style={[
                    styles.checkbox,

                    statusRememberMe &&
                    styles.checkboxChecked
                  ]}
                />

                <Text style={styles.checkboxLabel}>
                  Lembre-se de mim
                </Text>

              </TouchableOpacity>

            </View>

            {/* BOTÃO */}

            <TouchableOpacity
              style={styles.button}
              onPress={handleSubmit(onSubmit)}
              disabled={loading}
            >

              <Text style={styles.buttonText}>
                Entrar
              </Text>

            </TouchableOpacity>

          </>

        )}

      </View>

      {/* ================= MODAL ================= */}

      <ModalMensagem
        visible={modalVisible}
        mensagem={mensagem}
        status={status}
        onClose={fecharModal}
      />

    </View>

  );

};

export default LoginScreen;