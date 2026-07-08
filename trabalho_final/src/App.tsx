import { useState } from "react";
import Cadastro from "./components/Cadastro";
import Login from "./components/Login";
import Teste from "./components/Teste";
import Update from "./components/Update";
import './App.css';
import Jogadores from "./components/Jogadores";
import Jogo from "./components/Jogo";
import Inicio from "./components/Inicio";
import Times from "./components/Times";
import logo from "./components/img/logoVeiaCopa.png";

export type Partida = {
  modo: "1" | "2",
  jogador1: string,
  jogador2: string,
  time1: string,
  time2: string,
}

const titulos: Record<string, string> = {
  app: "",
  jogadores: "Escolha os jogadores",
  times: "Escolha os times",
  jogo: "Partida",
  login: "Entrar",
  cadastro: "Criar conta",
  teste: "Minha conta",
  update: "Editar conta",
}

export default function () {
  const [route, setRoute] = useState("app")
  const [partida, setPartida] = useState<Partida>({
    modo: "2",
    jogador1: "jogador 1",
    jogador2: "jogador 2",
    time1: "brasil",
    time2: "argentina",
  })

  return <div className="app-shell">
    <div className="campo-textura" aria-hidden="true" />

    {route !== "app" && (
      <header className="app-header">
        <img className="app-header-logo" src={logo} alt="" />
        <div>
          <p className="app-eyebrow">Véia da Copa</p>
          <h1 className="app-titulo">{titulos[route]}</h1>
        </div>
      </header>
    )}

    <main className="app-card">
      {route == "app" ? <Inicio setRoute={setRoute} /> : ""}
      {route == "jogadores" ? <Jogadores setRoute={setRoute} partida={partida} setPartida={setPartida} /> : ""}
      {route == "times" ? <Times setRoute={setRoute} partida={partida} setPartida={setPartida} /> : ""}
      {route == "jogo" ? <Jogo setRoute={setRoute} partida={partida} /> : ""}
      {route == "login" ? <Login setRoute={setRoute} /> : ""}
      {route == "cadastro" ? <Cadastro setRoute={setRoute} /> : ""}
      {route == "teste" ? <Teste setRoute={setRoute} /> : ""}
      {route == "update" ? <Update setRoute={setRoute} /> : ""}
    </main>

    <footer className="app-footer">
      <p>Véia da Copa · projeto do IFC</p>
    </footer>
  </div>
}
