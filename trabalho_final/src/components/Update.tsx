import { Dispatch, FormEventHandler, useState, SetStateAction, useEffect } from "react";

export default function ({ setRoute }: { setRoute: Dispatch<SetStateAction<string>> }) {
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) { setRoute("login"); return }

    fetch(`/api/logged/${token}`).then(async request => {
      if (request.status >= 200 && request.status <= 299) {
        const user = await request.json()
        setNome(user.name)
        setEmail(user.email)
        setCarregando(false)
        return
      }

      alert("Sua sessão expirou. Entre novamente.")
      setRoute("login")
    }).catch(() => {
      alert("Não foi possível conectar ao servidor. Verifique se o backend está rodando (npm run dev na pasta trabalho_final_server).")
      setRoute("app")
    })
  }, [])

  const alterarDados: FormEventHandler<HTMLFormElement> = async ev => {
    ev.preventDefault()
    const { _name, email: emailInput, password } = ev.currentTarget
    const token = localStorage.getItem('token')

    setSalvando(true)

    try {
      const request = await fetch(`/api/user/update`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          name: _name.value,
          email: emailInput.value,
          password: password.value,
        })
      })

      if (request.status >= 200 && request.status <= 299) {
        alert("Dados atualizados com sucesso!")
        setRoute("teste")
        return
      }

      const responseData = await request.json()

      if (responseData.error) {
        alert("Não foi possível salvar: " + responseData.error)
        return
      }

      alert("Não foi possível salvar. Tente novamente em instantes.")
    } catch {
      alert("Não foi possível conectar ao servidor. Verifique se o backend está rodando (npm run dev na pasta trabalho_final_server).")
    } finally {
      setSalvando(false)
    }
  }

  if (carregando) {
    return <p className="carregando">Carregando seus dados…</p>
  }

  return <form className="formulario" onSubmit={alterarDados}>
    <label className="campo">
      <span>Nome</span>
      <input name="_name" value={nome} onChange={ev => setNome(ev.currentTarget.value)} placeholder="seu nome" required />
    </label>
    <label className="campo">
      <span>Email</span>
      <input name="email" type="email" value={email} onChange={ev => setEmail(ev.currentTarget.value)} placeholder="seu@email.com" required />
    </label>
    <label className="campo">
      <span>Nova senha</span>
      <input name="password" type="password" placeholder="deixe em branco para manter a atual" />
    </label>

    <div className="acoes_formulario">
      <button type="button" className="btn-texto" onClick={() => setRoute("teste")}>Cancelar</button>
      <button type="submit" className="btn-primario" disabled={salvando}>{salvando ? "Salvando…" : "Salvar alterações"}</button>
    </div>
  </form>
}
