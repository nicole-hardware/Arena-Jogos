import {useCallback,useEffect,useRef,useState} from 'react';
import {buscarRanking} from '../firebase';
export default function useRanking(uid) {
  const [lista,setLista]=useState([]);
  const [carregando,setCarregando]=useState(false);
  const [erro,setErro]=useState('');
  const ativo=useRef(false);
  const pendente=useRef(false);
  const emAndamento=useRef(false);
  const atualizar=useCallback(async()=>{
    if(emAndamento.current){pendente.current=true;return;}
    emAndamento.current=true;
    if(ativo.current)setCarregando(true);
    do {
      pendente.current=false;
      try {const dados=await buscarRanking(uid);if(ativo.current){setLista(dados);setErro('');}}
      catch(e){if(ativo.current)setErro('Falha ao consultar o ranking.');}
    } while(pendente.current&&ativo.current);
    emAndamento.current=false;
    if(ativo.current)setCarregando(false);
  },[uid]);
  useEffect(()=>{ativo.current=true;atualizar();const timer=setInterval(atualizar,20000);return()=>{ativo.current=false;clearInterval(timer);};},[atualizar]);
  return {lista,carregando,erro,atualizar};
}
