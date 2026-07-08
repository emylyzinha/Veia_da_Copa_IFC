import { Dispatch, SetStateAction } from "react";
import logo from "./img/logoVeiaCopa.png";

export default function ({ setRoute }: { setRoute: Dispatch<SetStateAction<string>> }) {
  const token = localStorage.getItem("token")

  return <div className="tela-inicio">
    <img className="logo-inicio" src={logo} alt="Véia da Copa" />
    <p className="subtitulo-inicio">O jogo da velha da Copa do Mundo</p>

    <div className="menu-inicial">
      {token ? (
        <>
          <button className="btn-primario" onClick={() => setRoute("jogadores")}>Jogar</button>
          <button className="btn-secundario" onClick={() => setRoute("teste")}>Minha conta</button>
        </>
      ) : (
        <>
          <button className="btn-primario" onClick={() => setRoute("login")}>Entrar</button>
          <button className="btn-secundario" onClick={() => setRoute("cadastro")}>Criar conta</button>
        </>
      )}
    </div>
  </div>
}
