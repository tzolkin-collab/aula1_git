# Conceitos Básicos do Git: Commit, Branch, Push e Pull Request

Neste documento, vamos entender de forma prática os 4 pilares do trabalho em equipe usando o Git e o GitHub. 

---

## 1. O que é um Commit?
Imagine o **Commit** como o "salvar o jogo" (checkpoint). Quando você está escrevendo código, as mudanças ficam apenas na sua máquina, de forma temporária. Ao fazer um commit, você tira uma "foto" permanente de como os arquivos estão naquele momento. 

Sempre que você comete um erro no futuro, você pode voltar para um "checkpoint" (commit) anterior.

### Exemplo Prático
Você criou um arquivo `index.html` e colocou um título nele. Para salvar isso no histórico do Git:
1. `git add index.html` (Avisa o Git: "Ei, prepare este arquivo para o próximo save")
2. `git commit -m "feat: cria arquivo index.html com o titulo principal"` (Salva de fato, com uma mensagem explicando o que foi feito).

---

## 2. O que é uma Branch?
A **Branch** (ramificação) é como criar um universo paralelo ou uma cópia segura do seu projeto. A branch principal sempre se chama `main`.

Se você quer criar uma nova funcionalidade (ex: botão de login), você não faz isso diretamente na `main` para não correr o risco de quebrar o projeto principal que já está funcionando. Você cria uma branch nova, faz toda a bagunça lá e, quando estiver pronto, junta tudo de volta na `main`.

### Exemplo Prático
1. Você está na `main` e quer fazer a funcionalidade de login.
2. Você digita: `git checkout -b feat/botao-login` (Isso cria a branch nova e te leva para ela).
3. Agora você pode criar arquivos, fazer commits à vontade. A branch `main` continua intocada, aguardando.

---

## 3. O que é um Push?
O **Push** é o ato de "empurrar". Até agora, todos os commits e branches que você fez existem **apenas no seu computador** (localmente). Se o seu computador quebrar, você perde tudo.

O `push` pega as informações da sua máquina e joga lá para a nuvem (no servidor do GitHub), garantindo o backup e permitindo que outras pessoas vejam o seu trabalho.

### Exemplo Prático
Você fez vários commits na sua branch `feat/botao-login`. Agora você quer mandar isso para o GitHub:
1. `git push -u origin feat/botao-login` (Avisa o Git: "Empurre essa branch atual para o servidor de origem").

---

## 4. O que é um Pull Request (PR)?
O **Pull Request** (às vezes chamado de Merge Request) **não é um comando do terminal**, é uma funcionalidade que acontece no site (no GitHub).

Lembra que você criou a branch `feat/botao-login` e mandou ela para o GitHub usando o `push`? Agora você precisa avisar a equipe: *"Gente, terminei o botão de login, revisem meu código e, se estiver tudo ok, juntem ele na branch `main`"*. 

Esse "pedido para juntar" é o Pull Request.

### Exemplo Prático de Fluxo Completo:
1. **(Terminal)** Você cria a branch: `git checkout -b fix/erro-cabecalho`
2. **(VS Code)** Você edita o código e conserta o bug.
3. **(Terminal)** Você salva um checkpoint: `git add .` e depois `git commit -m "fix: corrige alinhamento do cabecalho"`
4. **(Terminal)** Você envia para a nuvem: `git push -u origin fix/erro-cabecalho`
5. **(GitHub)** Você entra no site do GitHub. Ele mesmo vai mostrar um botão verde escrito **"Compare & pull request"**. Você clica lá.
6. **(Equipe)** Um colega revisa, aprova e clica em **"Merge pull request"**.
7. Pronto! Seu código saiu do universo paralelo e agora faz parte da `main` oficial do projeto!
