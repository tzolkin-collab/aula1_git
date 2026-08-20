# Aula Prática: O Poder das Branches, Integração com Stripe e Vercel

Nesta aula, vamos simular um cenário real de trabalho! Você tem uma Landing Page básica e recebeu a missão de integrar o pagamento do **Stripe**. 

Vamos fazer isso de forma segura, usando **branches** para não quebrar o site atual, observar o versionamento acontecendo, enviar para o GitHub e colocar o site no ar pela **Vercel**!

---

## Passo 1: O "Salvar Jogo" da Landing Page Atual
Acabamos de criar o arquivo `index.html` (o MVP da sua Landing Page). Precisamos garantir que essa versão inicial está segura na branch `main`.

1. Verifique os arquivos não salvos:
   ```bash
   git status
   ```
2. Adicione o `index.html` ao stage:
   ```bash
   git add index.html
   ```
3. Crie o commit com a versão inicial:
   ```bash
   git commit -m "feat: cria MVP da landing page"
   ```

---

## Passo 2: A Missão (Criar o Universo Paralelo)
Você não quer mexer no código principal enquanto integra o Stripe (vai que algo dá errado?). Vamos criar uma branch exclusiva para essa tarefa.

1. Crie e mude para a nova branch:
   ```bash
   git checkout -b feat/stripe-integration
   ```
   **(Dica: Se rodar `git branch`, verá um asterisco verde ao lado da branch nova, indicando que você está nela).*

---

## Passo 3: Mão na Massa (Integrando o Stripe)
1. Abra o arquivo `index.html` no seu editor de código.
2. Encontre a tag `<button class="btn-comprar" id="fake-btn">Comprar Acesso</button>` e a **APAGUE**.
3. No lugar dela (dentro da `<div id="stripe-form-container">`), cole o nosso "código" simulado do Stripe abaixo:

```html
<!-- CÓDIGO DO STRIPE (SIMULAÇÃO) -->
<form action="/create-checkout-session" method="POST">
    <button type="submit" class="btn-comprar" style="background-color: #6772E5;">
        Pagar R$ 97,00 com Stripe
    </button>
</form>
<p style="font-size: 12px; color: #666;">Segurança garantida por Stripe Checkout.</p>
```
4. Salve o arquivo e abra o `index.html` no navegador. Veja que o botão mudou de cor e tem a verificação do Stripe!

---

## Passo 4: Commitando a Feature Finalizada
O Stripe está na tela! Vamos salvar o trabalho nessa branch.

1. Adicione a mudança:
   ```bash
   git add index.html
   ```
2. Commite a mudança:
   ```bash
   git commit -m "feat: adiciona formulario de pagamento do stripe"
   ```

---

## Passo 5: A Mágica do Versionamento (Viagem no Tempo)
Aqui está a prova de que o Git é incrível. 

Volte para a branch `main`:
```bash
git checkout main
```
**🚨 AGORA OLHE O SEU CÓDIGO E O NAVEGADOR (atualize a página)!** 
O botão do Stripe sumiu! O botão original azul voltou. A sua branch `main` está intacta, como se o Stripe nunca tivesse existido. Essa é a essência de trabalhar com branches.

---

## Passo 6: Voltando para a Realidade e Enviando (Push)
Como o nosso botão do Stripe ficou ótimo, vamos enviá-lo para o GitHub.

1. Volte para a branch onde está o Stripe:
   ```bash
   git checkout feat/stripe-integration
   ```
   *(Atualize o navegador e o Stripe voltou!)*

2. Envie essa branch para o GitHub:
   ```bash
   git push -u origin feat/stripe-integration
   ```

---

## Passo 7: O Pull Request (PR)
Agora vá até o seu repositório no site do **GitHub**.
1. Você verá um aviso amarelo dizendo *"feat/stripe-integration had recent pushes"*. 
2. Clique no botão verde **"Compare & pull request"**.
3. Deixe um comentário (ex: "Integração do checkout via Stripe finalizada e testada") e clique em **"Create pull request"**.
4. (Simulando que sua equipe aprovou), clique no botão verde **"Merge pull request"** e depois em "Confirm merge".

Pronto! Seu código do Stripe foi oficialmente unido à branch `main` no servidor.

---

## Passo 8: Atualizando seu Computador (Pull)
Seu computador ainda acha que a `main` local não tem o Stripe. Precisamos "puxar" a novidade da nuvem.

1. Volte para a branch principal:
   ```bash
   git checkout main
   ```
2. Puxe as atualizações:
   ```bash
   git pull
   ```
Agora a sua `main` local está 100% atualizada!

---

## Passo 9: Subindo na Vercel (O Grande Final)
Sua Landing Page está pronta na branch `main` do GitHub. Vamos colocá-la no ar para todo mundo ver!

1. Acesse [vercel.com](https://vercel.com/) e faça login (pode usar sua própria conta do GitHub).
2. Clique no botão preto **"Add New"** > **"Project"**.
3. Na lista, encontre o repositório `aula1_git` e clique em **"Import"**.
4. A Vercel vai reconhecer que é apenas HTML estático. Não precisa mudar nada.
5. Clique em **"Deploy"**!

Aguarde alguns segundos e... 🎉 **Parabéns!** A Vercel vai gerar um link público que você pode enviar para qualquer pessoa. Seu MVP de pagamento está no ar!
