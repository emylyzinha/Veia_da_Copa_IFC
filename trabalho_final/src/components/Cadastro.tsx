import { Dispatch, FormEventHandler, SetStateAction, useState } from "react";

export default function ({ setRoute }: { setRoute: Dispatch<SetStateAction<string>> }) {
  const [carregando, setCarregando] = useState(false)

  const enviarDados: FormEventHandler<HTMLFormElement> = async ev => {
    ev.preventDefault()
    const { _name, email, password } = ev.currentTarget

    setCarregando(true)

    try {
      const request = await fetch(`/api/user/`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: _name.value,
          email: email.value,
          password: password.value
        })
      })

      if (request.status >= 200 && request.status <= 299) {
        alert("Conta criada com sucesso! Agora é só entrar.")
        setRoute("login")
        return
      }

      const responseData = await request.json()

      if (responseData.error) {
        alert("Não foi possível criar a conta: esse email já está em uso.")
        return
      }

      alert("Não foi possível criar a conta. Tente novamente em instantes.")
    } catch {
      alert("Não foi possível conectar ao servidor. Verifique se o backend está rodando (npm run dev na pasta trabalho_final_server).")
    } finally {
      setCarregando(false)
    }
  }

  return <form className="formulario" onSubmit={enviarDados}>
    <label className="campo">
      <span>Nome</span>
      <input name="_name" placeholder="seu nome" required />
    </label>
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
      <button type="submit" className="btn-primario" disabled={carregando}>{carregando ? "Criando…" : "Criar conta"}</button>
    </div>
  </form>
}
