import { router } from "expo-router";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Text, TouchableOpacity, View } from "react-native";
import { TextInput } from "react-native-paper";

import DefaultSpinner from "../../components/DefaultSpinner";
import MenuSuperior from "../../components/MenuSuperior";
import { styles } from "../../style/login";

import { useAuth } from "../../context/authContext";

const LoginScreen = () => {

  const { setTipoUsuario } = useAuth();

  const [statusRememberMe, setStatusRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const [responseError, setResponseError] = useState("");
  const [loading, setLoading] = useState(false);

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

  function changeRememberMe() {
    setStatusRememberMe(!statusRememberMe);
  }

  async function onSubmit(data: any) {

    setResponseError("");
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
        router.replace("/(tabs)/feedFuncionario");

      } else {

        setResponseError("Matrícula ou senha inválida.");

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

                setValue("matricula", text.toUpperCase());
                clearErrors("matricula");
                setResponseError("");

              }}
              onSubmitEditing={() => passwordRef.current?.focus()}
              error={!!errors.matricula}
            />

            {errors.matricula && (
              <Text style={styles.errorText}>
                {String(errors.matricula.message)}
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
                  icon={showPassword ? "eye" : "eye-off"}
                  onPress={() => setShowPassword(!showPassword)}
                />
              }
            />

            {errors.password && (
              <Text style={styles.errorText}>
                {String(errors.password.message)}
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
                    statusRememberMe && styles.checkboxChecked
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
            >

              <Text style={styles.buttonText}>
                Entrar
              </Text>

            </TouchableOpacity>

            {/* ERRO */}
            {responseError !== "" && (

              <Text style={styles.errorText}>
                {responseError}
              </Text>

            )}

          </>

        )}

      </View>

    </View>

  );
};

export default LoginScreen;