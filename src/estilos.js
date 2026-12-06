import { StyleSheet } from 'react-native';

export const s = StyleSheet.create({
  app: { flex: 1, backgroundColor: '#F1F5F9' },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tela: { flexGrow: 1, padding: 20, paddingTop: 24, backgroundColor: '#F1F5F9' },
  titulo: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  texto: { fontSize: 16, textAlign: 'center', marginBottom: 15 },
  destaque: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 15, color: '#087F78' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, marginBottom: 10, borderRadius: 12, backgroundColor: '#fff' },
  link: { color: '#087F78', marginBottom: 15, textAlign: 'right' },
  botao: { padding: 14, borderRadius: 12, margin: 5, alignItems: 'center' },
  botaoTxt: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  tabuleiro: { width: 246, flexDirection: 'row', flexWrap: 'wrap', alignSelf: 'center', marginBottom: 15 },
  casa: { width: 80, height: 80, margin: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#999', alignItems: 'center', justifyContent: 'center' },
  casaTxt: { fontSize: 36, fontWeight: 'bold' },
  item: { padding: 12, backgroundColor: '#fff', marginBottom: 8, borderRadius: 12 },
  itemEu: { borderWidth: 2, borderColor: '#087F78' },
  bold: { fontWeight: 'bold', fontSize: 16 },
  rodape: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#ccc', backgroundColor: '#fff' },
  aba: { flex: 1, paddingVertical: 16, alignItems: 'center' },
  abaAtiva: { backgroundColor: '#e3f2fd', borderTopWidth: 3, borderTopColor: '#087F78' },
  abaTxt: { fontSize: 16, fontWeight: 'bold' },
});