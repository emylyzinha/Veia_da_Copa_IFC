import { Dispatch, FormEventHandler, SetStateAction, useState } from "react";
import brasil from "./img/bandeira_brasil.png"
import mexico from "./img/bandeira_mexico.png"
import argentina from "./img/bandeira_argentina.png"
import franca from "./img/bandeira_franca.png"
import holanda from "./img/bandeira_holanda.png"
import inglaterra from "./img/bandeira_inglaterra.png"
import marrocos from "./img/bandeira_marrocos.png"
import portugal from "./img/bandeira_portugal.png"
import { Partida } from "../App";

export const bandeiras: Record<string, string> = {
  brasil, mexico, argentina, franca, holanda, inglaterra, marrocos, portugal
}

export const nomesTimes: Record<string, string> = {
  brasil: "Brasil", mexico: "México", argentina: "Argentina", franca: "França",
  holanda: "Holanda", inglaterra: "Inglaterra", marrocos: "Marrocos", portugal: "Portugal"
}

export default function ({ setRoute, partida, setPartida }: {
  setRoute: Dispatch<SetStateAction<string>>,
  partida: Partida,
  setPartida: Dispatch<SetStateAction<Partida>>
}) {
  const [time2, setTime2] = useState(partida.time2 || "argentina")

  const enviarDados: FormEventHandler<HTMLFormElement> = ev => {
    ev.preventDefault()
    setPartida({ ...partida, time1: "brasil", time2 })
    setRoute("jogo")
  }

  return <form className="formulario" onSubmit={enviarDados}>
    <div className="container_flex fundo">
      <div className="flex">
        <h2 className="nome_jogador_time">{partida.jogador1}</h2>
        <img className="bandeiras" src={brasil} alt="Bandeira do Brasil" />
        <label className="campo">
          <span>Time</span>
          <select disabled defaultValue="brasil">
            <option value="brasil">Brasil</option>
          </select>
        </label>
      </div>
      <div className="versus" aria-hidden="true">×</div>
      <div className="flex">
        <h2 className="nome_jogador_time">{partida.jogador2}</h2>
        <img className="bandeiras" id="bandeiraVersus" src={bandeiras[time2]} alt={`Bandeira de ${nomesTimes[time2]}`} />
        <label className="campo">
          <span>Time</span>
          <select className="selecionaPais" value={time2} onChange={ev => setTime2(ev.currentTarget.value)}>
            <option value="argentina">Argentina</option>
            <option value="franca">França</option>
            <option value="holanda">Holanda</option>
            <option value="inglaterra">Inglaterra</option>
            <option value="marrocos">Marrocos</option>
            <option value="mexico">México</option>
            <option value="portugal">Portugal</option>
          </select>
        </label>
      </div>
    </div>

    <div className="acoes_formulario">
      <button type="button" className="btn-texto" onClick={() => setRoute("jogadores")}>Voltar</button>
      <button type="submit" className="btn-primario">Jogar</button>
    </div>
  </form>
}
