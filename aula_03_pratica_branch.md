# Aula Prática: Branches, Next.js, Stripe Checkout e Vercel

Nesta aula, vamos simular um cenário real de trabalho usando **Next.js**! Você tem uma Landing Page básica e recebeu a missão de integrar um pagamento real do **Stripe Checkout**. 

Vamos aprender a proteger informações sensíveis (`.env`), usar **branches** de forma segura, ver o versionamento e fazer o deploy na **Vercel**!

---

## Passo 1: Protegendo Segredos (.gitignore e .env)
Para criar uma sessão no Stripe, precisamos da **Secret Key** (`sk_test_...`). Essa chave nunca pode vazar! Por isso migramos para o Next.js, onde podemos rodar um backend nativo na mesma estrutura.

O projeto já conta com o arquivo `.env` configurado. Se você olhar o `git status`, vai ver que ele é ignorado graças ao `.gitignore`.

---

## Passo 2: O "Salvar Jogo" Inicial
Vamos salvar o nosso MVP (feinho e sem stripe ainda) na branch `main`.

1. Verifique os arquivos (note como temos os arquivos do Next.js agora):
   ```bash
   git status
   ```
2. Adicione os arquivos ao stage e faça o commit:
   ```bash
   git add .
   git commit -m "feat: cria estrutura next.js da landing page inicial"
   ```

---

## Passo 3: A Missão (Criar a Branch do Stripe)
Você não quer mexer na estrutura principal enquanto integra o Stripe.

1. Crie e mude para a nova branch:
   ```bash
   git checkout -b feat/stripe-integration
   ```

---

## Passo 4: Mão na Massa (Criando a API e o Botão)

### A. Criando a Rota do Stripe
No Next.js, vamos criar a rota que fala de forma segura com o Stripe.
1. Crie as pastas `app/api/checkout/` e dentro crie o arquivo `route.ts`.
2. Cole o seguinte código:

```typescript
import { NextResponse } from "next/server";
import Stripe from "stripe";

// Lê a variável de ambiente segura que NÃO vai pro github
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

export async function POST() {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "brl",
            product_data: { name: "Acesso Vitalício Tzolkin" },
            unit_amount: 9700, // R$ 97,00 (em centavos)
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: "http://localhost:3000/?success=true",
      cancel_url: "http://localhost:3000/?canceled=true",
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    return NextResponse.json({ error: "Erro ao gerar checkout" }, { status: 500 });
  }
}
```

### B. Atualizando o Botão no `page.tsx`
Abra o `app/page.tsx` e troque o `<button>` atual por este form:

```tsx
<form action="/api/checkout" method="POST">
  <button 
    type="submit" 
    className="bg-[#6772E5] hover:bg-[#5469d4] text-white font-bold py-3 px-8 rounded transition-colors w-full"
  >
    Pagar com Stripe
  </button>
</form>
```
*(Teste localmente rodando `npm run dev` e veja se ele vai para o checkout do Stripe!)*

---

## Passo 5: Commitando a Feature Finalizada
O Stripe está funcionando! Vamos salvar.

```bash
git add .
git commit -m "feat: integra checkout session do stripe via API route"
```

---

## Passo 6: A Mágica do Versionamento (Viagem no Tempo)
Aqui está a prova de que o Git é incrível. 

Volte para a branch `main`:
```bash
git checkout main
```
**🚨 AGORA OLHE O SEU CÓDIGO!** 
O botão do Stripe sumiu e a pasta `app/api/checkout` sumiu do seu VS Code! A sua branch `main` está intacta. 

---

## Passo 7: Voltando para a Realidade e Enviando (Push)
1. Volte para a branch onde está o Stripe:
   ```bash
   git checkout feat/stripe-integration
   ```

2. Envie essa branch para o GitHub:
   ```bash
   git push -u origin feat/stripe-integration
   ```

---

## Passo 8: O Pull Request (PR) e Deploy na Vercel
1. Acesse o seu repositório no **GitHub**, crie o **Pull Request** e faça o **Merge**.
2. No seu computador, volte para a `main` (`git checkout main`) e puxe a novidade (`git pull`).

**Na Vercel:**
1. Importe o projeto. A Vercel detectará automaticamente que é um Next.js.
2. Na seção **Environment Variables**, adicione suas chaves secretas:
   - `STRIPE_PUBLISHABLE_KEY`: pk_test_...
   - `STRIPE_SECRET_KEY`: sk_test_...
3. Clique em **"Deploy"**! 🎉 Seu site com pagamento real está online e super seguro!
