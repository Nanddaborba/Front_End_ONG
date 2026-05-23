import { Stack } from 'expo-router';

import { AuthProvider } from '../context/authContext';

export default function Layout() {

  return (

    <AuthProvider>

      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >

        {/* PRIMEIRA TELA */}
        <Stack.Screen name="splash" />

        {/* TABS */}
        <Stack.Screen name="(tabs)" />

      </Stack>

    </AuthProvider>

  );
}