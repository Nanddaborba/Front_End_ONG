

import { Redirect } from 'expo-router'; // Importa o componente Redirect do expo-router, usado para redirecionar o usuário para outra rota.
import React from 'react'; // Importa o React para utilizar componentes funcionais.

export default function HomeScreens() {
  // Retorna um redirecionamento para a tela de splash
  return (<Redirect href="/splash" />);
 
}

