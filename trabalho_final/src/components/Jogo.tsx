import { Dispatch, SetStateAction, useEffect, useState } from "react"
import { Partida } from "../App"
import { bandeiras, nomesTimes } from "./Times"

type Casa = 1 | 2 | null

const LINHAS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

function calcularVencedor(tabuleiro: Casa[]): 1 | 2 | null {
  for (const [a, b, c] of LINHAS) {
    if (tabuleiro[a] && tabuleiro[a] === tabuleiro[b] && tabuleiro[a] === tabuleiro[c])
      return tabuleiro[a]
  }
  return null
}

export default function ({ setRoute, partida }: { setRoute: Dispatch<SetStateAction<string>>, partida: Partida }) {
  const [tabuleiro, setTabuleiro] = useState<Casa[]>(Array(9).fill(null))
  const [vez, setVez] = useState<1 | 2>(1)
  const [tempo, setTempo] = useState(1)
  const [placar, setPlacar] = useState({ 1: 0, 2: 0 })
  const [resultadoTempo, setResultadoTempo] = useState<1 | 2 | "empate" | null>(null)
  const [faseFinal, setFaseFinal] = useState<1 | 2 | null>(null)
  const [salvo, setSalvo] = useState(false)

  const nomeJogador = (n: 1 | 2) => n === 1 ? partida.jogador1 : partida.jogador2
  const timeJogador = (n: 1 | 2) => n === 1 ? partida.time1 : partida.time2

  const jogar = (i: number) => {
    if (tabuleiro[i] || resultadoTempo || faseFinal) return

    const novo = [...tabuleiro]
    novo[i] = vez
    setTabuleiro(novo)

    const vencedor = calcularVencedor(novo)
    if (vencedor) { setResultadoTempo(vencedor); return }
    if (novo.every(c => c !== null)) { setResultadoTempo("empate"); return }

    setVez(vez === 1 ? 2 : 1)
  }

  // a "véia" joga sozinha no modo 1 jogador
  useEffect(() => {
    if (partida.modo !== "1" || vez !== 2 || resultadoTempo || faseFinal) return

    const vazias = tabuleiro.map((c, i) => c === null ? i : -1).filter(i => i >= 0)
    if (!vazias.length) return

    const id = setTimeout(() => {
      const escolha = vazias[Math.floor(Math.random() * vazias.length)]
      jogar(escolha)
    }, 700)

    return () => clearTimeout(id)
  }, [tabuleiro, vez, resultadoTempo, faseFinal])

  const continuar = () => {
    // tempos 1 e 2: vitória soma ponto, empate não soma para ninguém
    if (tempo <= 2) {
      const novoPlacar = { ...placar }
      if (resultadoTempo === 1 || resultadoTempo === 2) novoPlacar[resultadoTempo]++
      setPlacar(novoPlacar)

      if (tempo === 2) {
        if (novoPlacar[1] > novoPlacar[2]) { setFaseFinal(1); return }
        if (novoPlacar[2] > novoPlacar[1]) { setFaseFinal(2); return }
        // 1 x 1: decide na prorrogação
      }

      setTempo(tempo + 1)
      setTabuleiro(Array(9).fill(null))
      setResultadoTempo(null)
      setVez(1)
      return
    }

    // prorrogação: primeiro gol vence, empate joga de novo
    if (resultadoTempo === 1 || resultadoTempo === 2) { setFaseFinal(resultadoTempo); return }

    setTabuleiro(Array(9).fill(null))
    setResultadoTempo(null)
    setVez(1)
  }

  const revanche = () => {
    setTabuleiro(Array(9).fill(null))
    setVez(1)
    setTempo(1)
    setPlacar({ 1: 0, 2: 0 })
    setResultadoTempo(null)
    setFaseFinal(null)
    setSalvo(false)
  }

  // salva o resultado na conta, se estiver logado
  useEffect(() => {
    if (!faseFinal || salvo) return
    const token = localStorage.getItem("token")
    if (!token) { setSalvo(true); return }

    const resultado = faseFinal === 1 ? "vitoria" : "derrota"

    fetch("/api/partida", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token,
        adversario: partida.jogador2,
        meuTime: nomesTimes[partida.time1],
        timeAdversario: nomesTimes[partida.time2],
        placar: `${placar[1]} x ${placar[2]}`,
        resultado,
      }),
    }).catch(() => {}).finally(() => setSalvo(true))
  }, [faseFinal])

  if (faseFinal) {
    return <div className="tela-resultado">
      <p className="app-eyebrow">Fim de jogo</p>
      <h2 className="titulo_campeao">{nomeJogador(faseFinal)} é campeão! 🏆</h2>
      <img className="bandeiras bandeira-campea" src={bandeiras[timeJogador(faseFinal)]} alt={`Bandeira de ${nomesTimes[timeJogador(faseFinal)]}`} />
      <p className="placar_final">{partida.jogador1} <span>{placar[1]}</span> × <span>{placar[2]}</span> {partida.jogador2}</p>
      <div className="botoes_final">
        <button type="button" className="btn-primario" onClick={revanche}>Jogar revanche</button>
        <button type="button" className="btn-secundario" onClick={() => setRoute("jogadores")}>Trocar jogadores</button>
        <button type="button" className="btn-texto" onClick={() => setRoute("app")}>Voltar ao menu</button>
      </div>
    </div>
  }

  return <div className="tela-jogo">
    <div className="placar_placar">
      <span className="placar_rotulo">{tempo <= 2 ? `${tempo}º tempo` : "prorrogação"}</span>
      <p className="placar_tempos">{partida.jogador1} <span>{placar[1]}</span> × <span>{placar[2]}</span> {partida.jogador2}</p>
    </div>

    {resultadoTempo ? (
      <div className="resultado_tempo">
        <h2>{resultadoTempo === "empate" ? "Tempo empatado!" : `${nomeJogador(resultadoTempo)} venceu o tempo!`}</h2>
        <button type="button" className="btn-primario" onClick={continuar}>Continuar</button>
      </div>
    ) : (
      <>
        <p className="vez_de">Vez de <strong>{nomeJogador(vez)}</strong> · {nomesTimes[timeJogador(vez)]}</p>
        <div className="container_jogo">
          {tabuleiro.map((casa, i) => (
            <button
              type="button"
              key={i}
              className="casa_jogo"
              onClick={() => jogar(i)}
              disabled={!!casa}
              aria-label={casa ? `Casa ${i + 1} ocupada` : `Jogar na casa ${i + 1}`}
            >
              {casa ? <img className="marcador" src={bandeiras[timeJogador(casa)]} alt={nomesTimes[timeJogador(casa)]} /> : ""}
            </button>
          ))}
        </div>
      </>
    )}

    <button type="button" className="btn-texto buttonVoltar" onClick={() => setRoute("app")}>Voltar ao menu</button>
  </div>
}
