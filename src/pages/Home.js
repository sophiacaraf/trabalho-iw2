
import "./Home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
  <>

    <div className="home-container">
    </div>
    <center>
    <div>
      <h1>O que você procura hoje?</h1>
      <h3>A clínica de estética Beleza No Seu Bolso pode te proporcionar momentos de amor próprio como você nunca teve em anos. </h3>
      <h4>Quer saber mais sobre nossa empresa? Clique aqui!:</h4>
      <Link to="/sobre" className="botao">
        Ir para Sobre
      </Link>
      <h4>Ou você já tem em mente os procedimentos que quer fazer?</h4>
       <Link to="/Servicos" className="botao">
        Ir para Serviços
      </Link>
      <h4>Ainda não sente confiança e tem medo de virar a nova JuJu do Pix? Entre em contato com alguma de nossas médicas muito bem especializadas.</h4>
      <Link to="/Contato" className="botao">
       Ir para Contato
       </Link>
    
    </div>




    </center>
  </>
  );
}
