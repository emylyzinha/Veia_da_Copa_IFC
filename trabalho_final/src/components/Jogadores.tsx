import { Dispatch, FormEventHandler, SetStateAction, useState } from "react";
import player from "./img/player.png"
import players from "./img/players.png"
import { Partida } from "../App";

export default function ({ setRoute, partida, setPartida }: {
  setRoute: Dispatch<SetStateAction<string>>,
  partida: Partida,
  setPartida: Dispatch<SetStateAction<Partida>>
}) {
  const [modo, setModo] = useState<"1" | "2">(partida.modo)

  const enviarDados: FormEventHandler<HTMLFormElement> = ev => {
    ev.preventDefault()
    const { player1, player2 } = ev.currentTarget

    setPartida({
      ...partida,
      modo,
      jogador1: player1.value.trim() || "jogador 1",
      jogador2: modo === "1" ? "Véia (CPU)" : (player2.value.trim() || "jogador 2"),
    })

    setRoute("times")
  }

  return <form className="formulario" onSubmit={enviarDados}>
    <div className="modo_jogo" role="tablist" aria-label="Modo de jogo">
      <button type="button" role="tab" aria-selected={modo === "1"} className={modo === "1" ? "modo_ativo" : ""} onClick={() => setModo("1")}>1 jogador</button>
      <button type="button" role="tab" aria-selected={modo === "2"} className={modo === "2" ? "modo_ativo" : ""} onClick={() => setModo("2")}>2 jogadores</button>
    </div>

    <div className="container_flex">
      <div className="flex">
        <img className="players" src={player} alt="" />
        <label className="campo">
          <span>Jogador 1</span>
          <input placeholder="nome do jogador 1" name="player1" className="play_um" defaultValue={partida.jogador1} />
        </label>
      </div>
      {modo === "2" ? (
        <div className="flex">
          <img className="players" src={players} alt="" />
          <label className="campo">
            <span>Jogador 2</span>
            <input placeholder="nome do jogador 2" name="player2" className="play_dois" defaultValue={partida.jogador2} />
          </label>
        </div>
      ) : (
        <div className="flex">
          <img className="players" src={players} alt="" />
          <p className="dica">A Véia vai jogar no seu lugar 👵⚽</p>
        </div>
      )}
    </div>

    <div className="acoes_formulario">
      <button type="button" className="btn-texto" onClick={() => setRoute("app")}>Voltar</button>
      <button type="submit" className="btn-primario">Escolher times</button>
    </div>
  </form>
}
