import { useEffect, useRef } from 'react'; // Importa os hooks useRef e useEffect do React
import { Animated } from 'react-native'; // Importa o módulo Animated do React Native para criar animações

// Função customizada para criar uma animação de fade (desaparecer/aparecer)
export const useFadeAnimation = (duration = 1000) => { // Recebe a duração da animação (valor padrão de 1000ms)
    const fadeAnim = useRef(new Animated.Value(0)).current; // Cria uma referência para o valor animado, iniciando com opacidade 0

    // Função que executa a animação de fade in (aparecer) e fade out (desaparecer)
    const fadeInOut = () => {
        Animated.sequence([ // Cria uma sequência de animações
            Animated.timing(fadeAnim, { // Animação de fade in (opacidade de 0 a 1)
                toValue: 1, // Define o valor final da opacidade como 1 (completamente visível)
                duration: duration, // Define a duração da animação (passada como argumento)
                useNativeDriver: true, // Usa o driver nativo para melhor desempenho
            }),
            Animated.timing(fadeAnim, { // Animação de fade out (opacidade de 1 a 0)
                toValue: 0, // Define o valor final da opacidade como 0 (completamente invisível)
                duration: duration, // Define a duração da animação
                useNativeDriver: true, // Usa o driver nativo para melhor desempenho
            }),
        ]).start(() => fadeInOut()); // Inicia a sequência e repete a animação indefinidamente após o término
    };

    // Hook useEffect para iniciar a animação ao montar o componente
    useEffect(() => {
        fadeInOut(); // Inicia a animação de fade in/out ao montar
        return () => fadeAnim.stopAnimation(); // Limpa a animação ao desmontar o componente para evitar vazamentos de memória
    }, [fadeAnim]); // O useEffect depende do valor de fadeAnim, mas como ele é estável, roda apenas na montagem e desmontagem

    return fadeAnim; // Retorna o valor animado para ser usado em outros componentes
};
