import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Animated, Image, Text, View } from 'react-native';
import { useFadeAnimation } from '../Animation/splash';
import { styles } from '../style/splashS';

export default function SplashScreens() {
    const fadeAnim = useFadeAnimation(1000);
    const router = useRouter();

    useEffect(() => {
        const timeout = setTimeout(() => {
           router.replace("/(tabs)/feedUsuario"); // ajuste conforme sua estrutura
        }, 3000);

        return () => clearTimeout(timeout);
    }, [router]);

    return (
        <View style={styles.container}>
            <Image
                source={require("../assets/images/logoOng.png")}
                style={styles.logo}
            />

            <Text style={styles.mainText}>
                O Amor Ganhando Forma
            </Text>

            <Animated.Text style={[styles.loadingText, { opacity: fadeAnim }]}>
                Carregando...
            </Animated.Text>
        </View>
    );
}