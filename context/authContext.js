import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [tipoUsuario, setTipoUsuario] = useState("usuario");

  return (

    <AuthContext.Provider
      value={{
        tipoUsuario,
        setTipoUsuario,
      }}
    >

      {children}

    </AuthContext.Provider>

  );
}

export function useAuth() {

  return useContext(AuthContext);

}