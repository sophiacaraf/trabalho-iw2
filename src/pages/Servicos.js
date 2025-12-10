import "./Servicos.css";
import limpeza from "../assets/limpeza.jpg";
import drenagem from "../assets/drenagem.webp";
import peeling from "../assets/peeling.jpg";

export default function Servicos() {
  return (
    <>
    <div className="Servicos-container">
    </div>
    <center>
      <h1>Clínica de Estética — Beleza no Seu Bolso</h1>
      <p className="subtitulo">
        Serviços de qualidade com preços acessíveis. Escolha o que combina com você!
      </p>


       <div className="servicos-grid">
        <div className="card">
          <img src={limpeza} alt="Limpeza de Pele" />
          <h2>Limpeza de Pele</h2>
          <p>
            Remove impurezas, melhora a textura da pele e promove brilho natural.
          </p>
        </div>

        <div className="card">
          <img src={drenagem} alt="Drenagem Linfática" />
          <h2>Drenagem Linfática</h2>
          <p>
            Técnica suave que reduz retenção de líquidos e melhora a circulação.
          </p>
        </div>

        <div className="card">
          <img src={peeling} alt="Peeling Químico" />
          <h2>Peeling Químico</h2>
          <p>
            Tratamento que renova a pele, reduz manchas e melhora linhas finas.
          </p>
        </div>
        </div>
    </center>
    </>
  );
}
