import "./Contato.css";

export default function Contato() {
  return (
    <>
    <div className="Contato-container">
    </div>
    <center>
      <h1>Fale Conosco</h1>
      <p>
        Entre em contato conosco para agendamentos, dúvidas ou mais informações.
        Estamos aqui para te atender com carinho 💗.
      </p>

      <div className="contato-grid">
     
        <div className="contato-info">
          <h2>Informações de Contato</h2>
          <p><strong>Telefone:</strong> (11) 99999-0000</p>
          <p><strong>Email:</strong> atendimento@belezadobolso.com</p>
          <p><strong>Endereço:</strong> Rua das Flores, 123 — São Paulo, SP</p>

          <h2>Horário de Funcionamento</h2>
          <p>Segunda a Sexta — 09h às 19h</p>
          <p>Sábado — 09h às 14h</p>
        </div>

       
        <form className="contato-form">
          <h2>Envie uma Mensagem</h2>

          <input type="text" placeholder="Seu nome" />
          <input type="email" placeholder="Seu email" />
          <textarea placeholder="Digite sua mensagem..."></textarea>

          <button type="button">Enviar</button>
        </form>
      </div>
      </center>
    </>
  );
}
