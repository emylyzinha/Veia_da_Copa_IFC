import { Dispatch, MouseEventHandler, useEffect, useState, SetStateAction } from "react"

type ItemHistorico = {
  adversario: string
  meu_time: string
  time_adversario: string
  placar: string
  resultado: "vitoria" | "derrota" | "empate"
  data: string
}

const rotuloResultado: Record<ItemHistorico["resultado"], string> = {
  vitoria: "Vitória",
  derrota: "Derrota",
  empate: "Empate",
}

export default function ({ setRoute }: { setRoute: Dispatch<SetStateAction<string>> }) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [historico, setHistorico] = useState<ItemHistorico[]>([])
  const [stats, setStats] = useState({ vitorias: 0, derrotas: 0, empates: 0 })
  const [carregando, setCarregando] = useState(true)

  const buscarDados = async () => {
    const token = localStorage.getItem('token')
    if (!token) { setRoute("login"); return }

    try {
      const request = await fetch(`/api/logged/${token}`)
      if (request.status < 200 || request.status > 299) {
        alert("Sua sessão expirou. Entre novamente.")
        setRoute("login")
        return
      }

      const user = await request.json()
      setName(user.name)
      setEmail(user.email)

      const historicoRequest = await fetch(`/api/historico/${token}`)
      if (historicoRequest.status >= 200 && historicoRequest.status <= 299) {
        const dados = await historicoRequest.json()
        setHistorico(dados.historico)
        setStats({ vitorias: dados.vitorias, derrotas: dados.derrotas, empates: dados.empates })
      }

      setCarregando(false)
    } catch {
      alert("Não foi possível conectar ao servidor. Verifique se o backend está rodando (npm run dev na pasta trabalho_final_server).")
      setRoute("app")
    }
  }

  useEffect(() => { buscarDados() }, [])

  const logOff: MouseEventHandler<HTMLButtonElement> = ev => {
    ev.preventDefault()
    localStorage.removeItem('token')
    setRoute("login")
  }

  if (carregando) {
    return <p className="carregando">Carregando seus dados…</p>
  }

  return <div className="tela-conta">
    <div className="conta_perfil">
      <div className="conta_avatar" aria-hidden="true">{name.charAt(0).toUpperCase()}</div>
      <div>
        <p className="conta_nome">{name}</p>
        <p className="conta_email">{email}</p>
      </div>
    </div>

    <div className="conta_container">
      <div className="conta_stat"><span>{stats.vitorias}</span>Vitórias</div>
      <div className="conta_stat"><span>{stats.derrotas}</span>Derrotas</div>
      <div className="conta_stat"><span>{stats.empates}</span>Empates</div>
    </div>

    <h3 className="historico_titulo">Últimas partidas</h3>
    <div className="historico_lista">
      {historico.length === 0 && <p className="dica">Você ainda não jogou nenhuma partida.</p>}
      {historico.map((p, i) => (
        <div className="historico_item" key={i}>
          <span>vs {p.adversario} ({p.time_adversario})</span>
          <span className="historico_placar">{p.placar}</span>
          <span className={`resultado_${p.resultado}`}>{rotuloResultado[p.resultado]}</span>
        </div>
      ))}
    </div>

    <div className="acoes_formulario">
      <button className="btn-primario" onClick={() => setRoute("jogadores")}>Jogar</button>
      <button className="btn-secundario" onClick={() => setRoute("update")}>Editar dados</button>
      <button className="btn-texto" onClick={logOff}>Sair da conta</button>
    </div>
  </div>
}
