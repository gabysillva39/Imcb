import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1.05,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
        <MaterialCommunityIcons name="heart-pulse" size={70} color="#232b4a" />

        <Text style={styles.title}>Calculadora IMC - Gabrielly'</Text>
        <Text style={styles.subtitle}>Vamos cuidar da sua saúde ᓚᘏᗢ💙</Text>

        <TouchableOpacity style={styles.button} onPress={handlePress}>
          <Text style={styles.buttonText}>Começar</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#b5cfff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#9ebfff',
    width: '85%',
    padding: 30,
    borderRadius: 25,
    alignItems: 'center',
    elevation: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1b394e',
    marginTop: 15,
  },
  subtitle: {
    fontSize: 16,
    color: '#050514',
    marginVertical: 10,
    textAlign: 'center',
  },
  button: {
    marginTop: 20,
    backgroundColor: '#2e4371',
    paddingVertical: 12,
    paddingHorizontal: 35,
    borderRadius: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#b0d1ff',
  },
});
