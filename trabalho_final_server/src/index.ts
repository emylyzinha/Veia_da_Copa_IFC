import express from "express"
import database from "./database"
import { randomBytes } from "crypto"

type TSession = {
   [key: string]: {
      id: number,
      name: string,
      email: string,
   } | undefined
}

const port = 8080
const app = express()
const session: TSession = {}

app.use(express.json())

app.get("/api", (req, res) => res.json("estamos vivos, pero no mucho"))

// CREATE
app.post("/api/user/", (req, res) => {
   const errors: string[] = []

   if (!req.body.name)
      errors.push("No name specified")

   if (!req.body.password)
      errors.push("No password specified")

   if (!req.body.email)
      errors.push("No email specified")

   if (errors.length) {
      res.status(400).json({ "error": errors.join() })
      return
   }

   const { name, email, password } = req.body
   const sql = 'INSERT INTO user (name, email, password) VALUES (?,?,?)'
   const params = [name, email, password]

   database.run(sql, params, function (err) {
      if (err) {
         res.status(400).json({ "error": err.message })
         return
      }

      res.status(200).json({
         "message": "success",
         "data": { name, email, password },
         "id": this.lastID
      })
   })
})

//UPDATE
app.post("/api/user/update", (req, res) => {
   const { token, name, email, password } = req.body
   const user = session[token]

   if (!user) {
      res.status(401).json({ "error": "Usuário não está logado!" })
      return
   }

   const sql = password
      ? 'UPDATE user SET name = ?, email = ?, password = ? WHERE id = ?'
      : 'UPDATE user SET name = ?, email = ? WHERE id = ?'
   const params = password ? [name, email, password, user.id] : [name, email, user.id]

   database.run(sql, params, function (err) {
      if (err) {
         res.status(400).json({ "error": err.message })
         return
      }

      session[token] = { id: user.id, name, email }

      res.status(200).json({
         "message": "success",
         "data": { name, email }
      })
   })
})

// SALVAR RESULTADO DE PARTIDA
app.post("/api/partida", (req, res) => {
   const { token, adversario, meuTime, timeAdversario, placar, resultado } = req.body
   const user = session[token]

   if (!user) {
      res.status(401).json({ "error": "Usuário não está logado!" })
      return
   }

   const sql = 'INSERT INTO partida (user_id, adversario, meu_time, time_adversario, placar, resultado, data) VALUES (?,?,?,?,?,?,?)'
   const params = [user.id, adversario, meuTime, timeAdversario, placar, resultado, new Date().toISOString()]

   database.run(sql, params, function (err) {
      if (err) {
         res.status(400).json({ "error": err.message })
         return
      }

      res.status(200).json({ "message": "success", "id": this.lastID })
   })
})

// HISTÓRICO DE PARTIDAS DO USUÁRIO
app.get("/api/historico/:token", (req, res) => {
   const user = session[req.params.token]

   if (!user) {
      res.status(401).json({ "error": "Usuário não está logado!" })
      return
   }

   const sql = 'SELECT adversario, meu_time, time_adversario, placar, resultado, data FROM partida WHERE user_id = ? ORDER BY id DESC'

   database.all(sql, [user.id], (err, rows: any[]) => {
      if (err) {
         res.status(400).json({ "error": err.message })
         return
      }

      const vitorias = rows.filter(r => r.resultado === 'vitoria').length
      const derrotas = rows.filter(r => r.resultado === 'derrota').length
      const empates = rows.filter(r => r.resultado === 'empate').length

      res.json({ historico: rows, vitorias, derrotas, empates })
   })
})

app.post("/api/login/", (req, res) => {
   const sql = "SELECT id, name, email FROM user WHERE email=? AND password=?"
   const { email, password } = req.body

   database.get(sql, [email, password], (err, row) => {
      if (err) {
         res.status(400).json({ "error": err.message });
         return;
      }

      if (!row?.id) {
         res.status(404).json({ "error": "user not found!" })
         return
      }

      randomBytes(48, (err: any, buffer: any) => {
         const token = buffer.toString('hex')
         session[token] = row
         res.status(200).json({ "message": "success", token })
      })
   })
})

app.get("/api/logged/:token", (req, res) => {
   const user = session[req.params.token]

   if (!user) {
      res.status(400).json({ error: "Usuário não está logado!"})
      return
   }

   res.json(user)
})


app.use("/", express.static("../trabalho_final/dist"))

app.listen(port, () => console.log(`⚡ servidor ${port}`))