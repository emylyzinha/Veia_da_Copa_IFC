import { Dispatch, FormEventHandler, SetStateAction, useState } from "react";

export default function ({ setRoute }: { setRoute: Dispatch<SetStateAction<string>> }) {
  const [carregando, setCarregando] = useState(false)

  const enviarDados: FormEventHandler<HTMLFormElement> = async ev => {
    ev.preventDefault()
    const { email, password } = ev.currentTarget

    setCarregando(true)

    try {
      const request = await fetch(`/api/login/`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.value,
          password: password.value
        })
      })

      const responseData = await request.json()

      if (request.status >= 200 && request.status <= 299) {
        localStorage.setItem("token", responseData.token)
        setRoute("jogadores")
        return
      }

      alert("Não foi possível entrar: email ou senha incorretos.")
    } catch {
      alert("Não foi possível conectar ao servidor. Verifique se o backend está rodando (npm run dev na pasta trabalho_final_server).")
    } finally {
      setCarregando(false)
    }
  }

  return <form className="formulario" onSubmit={enviarDados}>
    <label className="campo">
      <span>Email</span>
      <input name="email" type="email" placeholder="seu@email.com" required />
    </label>
    <label className="campo">
      <span>Senha</span>
      <input name="password" type="password" placeholder="••••••••" required />
    </label>

    <div className="acoes_formulario">
      <button type="button" className="btn-texto" onClick={() => setRoute("app")}>Voltar</button>
      <button type="button" className="btn-secundario" onClick={() => setRoute("cadastro")}>Criar conta</button>
      <button type="submit" className="btn-primario" disabled={carregando}>{carregando ? "Entrando…" : "Entrar"}</button>
    </div>
  </form>
}
