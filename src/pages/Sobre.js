import "./Sobre.css";
import equipe from "../assets/equipe.png";

export default function Sobre() {
  return (
    <>
    <div className="Sobre-container">
    </div>
    <center>
      <h1>Sobre a Clínica de Estética — Beleza no Seu Bolso</h1>

      <p>
        Nossa clínica nasceu com a missão de oferecer tratamentos estéticos
        acessíveis, seguros e realizados com muito carinho. Aqui, beleza e
        bem-estar caminham juntos.
      </p>

      <div className="sobre-conteudo">
        <img src={equipe} alt="Equipe da clínica" className="sobre-img" />

        <div className="sobre-texto">
          <h2>Nossa História</h2>
          <p>
            Fundada em 2023, a Beleza no Seu Bolso surgiu para democratizar
            tratamentos estéticos. Queremos que todos tenham acesso a serviços
            modernos, eficazes e seguros — sem que o preço seja um obstáculo.
          </p>

          <h2>Nossos Valores</h2>
          <ul>
            <li>Atendimento humano e acolhedor</li>
            <li>Profissionais experientes e qualificados</li>
            <li>Transparência em todos os procedimentos</li>
            <li>Preços justos e acessíveis</li>
          </ul>
        </div>
      </div>
      </center>
    </>
  );
}
