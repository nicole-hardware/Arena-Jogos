import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { s } from '../estilos';
export default function Botao({ titulo, onPress, cor = '#087F78', estilo, disabled = false }) {
  return <TouchableOpacity accessibilityRole="button" accessibilityState={{disabled}} disabled={disabled} style={[s.botao,{backgroundColor:cor,opacity:disabled ? 0.5 : 1},estilo]} onPress={onPress}><Text style={s.botaoTxt}>{titulo}</Text></TouchableOpacity>;
}
