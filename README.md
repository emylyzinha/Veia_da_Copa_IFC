# Véia da Copa

**Véia da Copa** é um jogo interativo inspirado no futebol, onde jogadores podem se cadastrar, escolher times e jogar **jogo da velha** em partidas com 1º e 2º tempo (e prorrogação, se precisar de desempate).

### Funcionalidades
- **Entrar e Cadastrar:** login com email e senha, ou cadastro de novo usuário.
- **Escolher Jogadores:** 1 jogador (contra a Véia, no modo CPU) ou 2 jogadores no mesmo aparelho.
- **Escolher Times:** o jogador 1 sempre representa o Brasil; o jogador 2 escolhe o adversário entre Argentina, França, Holanda, Inglaterra, Marrocos, México ou Portugal.
- **Jogo da Velha:** partida em 1º e 2º tempo — quem vence mais tempos leva a taça. Em caso de empate, vai para a prorrogação (morte súbita). Tem botão de revanche ao final.
- **Minha Conta:** exibe nome, email, vitórias/derrotas/empates e o histórico das últimas partidas.
- **Editar Conta:** permite alterar nome, email e senha.

### Como rodar
```bash
# backend
cd trabalho_final_server
npm install
npm run dev      # sobe o servidor em http://localhost:8080

# frontend (em outro terminal)
cd trabalho_final
npm install
npm run dev       # ambiente de desenvolvimento (Vite)
# ou
npm run build && npm run preview   # gera e serve a versão de produção
```

Usuários de teste já cadastrados no banco: `admin@example.com` / `123132` e `user@example.com` / `123123`.
