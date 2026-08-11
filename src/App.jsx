import { useState, useRef, useEffect  } from 'react';
import './App.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import brasCubasImg from './assets/BrasCubas/bras_cubas.jpeg';
import Capa from "./Capa";
import SeletorCapitulos from './SeletorCapitulos';
import BotoesControle from './BotoesControle';
import livro from './assets/BrasCubas/capitulos/livro.js';
import GerenciadorFaixa from './GerenciadorFaixa.jsx';
import ContainerProgresso from './ContainerProgresso.jsx';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [faixaAtual, setFaixaAtual] = useState(0);
  const [tempoTotalFaixa, setTempoTotalFaixa] = useState(0);
  const [tempoAtualFaixa, setTempoAtualFaixa] = useState(0);
  const tagAudio = useRef(null);
  const barraProgresso = useRef(null);

  useEffect(() => {
    if(isPlaying){
      tocarFaixa();
    }
  }, [faixaAtual]);


  const informacoesLivro = {
    nome: 'Memórias Póstumas de Brás Cubas',
    autor: 'Machado de Assis',
    totalCapitulos: 10,
    capa: brasCubasImg,
    capaTextoAlt: 'Capa do livro Memórias Póstumas de Brás Cubas.',
    capitulos: livro
  };

  function tocarFaixa(){
    tagAudio.current.play();
    setIsPlaying(true);
  }

  const pausarFaixa = () => {
    tagAudio.current.pause();
    setIsPlaying(false)
  };

  const tocarOuPausarFaixa = () => {
    if(isPlaying){
      pausarFaixa();
    }else{
      tocarFaixa();
    }
  };

  const avancarFaixa = () => {
    if(informacoesLivro.totalCapitulos === faixaAtual){
      setFaixaAtual(0);
    }else{
      setFaixaAtual(faixaAtual + 1);
    }
  };

  const retrocederFaixa = () => {
    if(faixaAtual === 0){
      setFaixaAtual(informacoesLivro.totalCapitulos);
    }else{
      setFaixaAtual(faixaAtual - 1);
    }
  };

  const avancar15s = () => {
    tagAudio.current.currentTime += 15;
  };

  const retroceder15s = () => {
    tagAudio.current.currentTime -= 15;
  };

  const avancarPara = (e) => {
    const largura = barraProgresso.current.clientWidth;
    const novoTempo = (e.nativeEvent.offsetX / largura) * tempoTotalFaixa;
    tagAudio.current.currentTime = novoTempo;
  };


  return (
    <>
      <Capa 
        imagemCapa={informacoesLivro.capa} 
        textoAlternativo={informacoesLivro.capaTextoAlt}
      />

      <SeletorCapitulos 
        capituloAtual={(faixaAtual === 0) ? 'Intro' : faixaAtual}
        setFaixaAtual={setFaixaAtual}
        totalCapitulos={informacoesLivro.capitulos.length-1}
      />

      <GerenciadorFaixa 
        faixa={informacoesLivro.capitulos[faixaAtual]} 
        referencia={tagAudio} 
        setTempoTotalFaixa={setTempoTotalFaixa} 
        setTempoAtualFaixa={setTempoAtualFaixa}
      />

      <ContainerProgresso 
        tempoTotalFaixa={tempoTotalFaixa}
        tempoAtualFaixa={tempoAtualFaixa}
        referencia={barraProgresso}
        avancarPara={avancarPara}
      />

      <BotoesControle 
        isPlaying={isPlaying} 
        tocarOuPausarFaixa={tocarOuPausarFaixa}
        avancarFaixa={avancarFaixa}
        retrocederFaixa={retrocederFaixa}
        avancar15s={avancar15s}
        retroceder15s={retroceder15s}
      />
    </>
  );
}

export default App;
