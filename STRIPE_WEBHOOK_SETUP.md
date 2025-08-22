# Configuração do Webhook do Stripe

Este documento explica como configurar corretamente o webhook do Stripe para que o status dos pedidos seja atualizado automaticamente após o pagamento.

## Variáveis de Ambiente Necessárias

Crie um arquivo `.env.local` na raiz do projeto com as seguintes variáveis:

```env
# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Configuração no Painel do Stripe

### 1. Acesse o Dashboard do Stripe

- Faça login em [https://dashboard.stripe.com](https://dashboard.stripe.com)
- Certifique-se de estar no modo de teste (Test mode)

### 2. Criar o Webhook

1. No menu lateral, vá em **Developers** > **Webhooks**
2. Clique em **Add endpoint**
3. Configure os seguintes campos:
   - **Endpoint URL**: `http://localhost:3000/api/stripe/webhook` (para desenvolvimento)
   - **Events to send**: Selecione `checkout.session.completed`
4. Clique em **Add endpoint**

### 3. Obter o Webhook Secret

1. Após criar o webhook, clique nele para abrir os detalhes
2. Na seção **Signing secret**, clique em **Reveal**
3. Copie o valor que começa com `whsec_`
4. Cole este valor na variável `STRIPE_WEBHOOK_SECRET` do seu arquivo `.env.local`

## Para Produção

Quando fazer deploy da aplicação:

1. **Atualize a URL do webhook** no painel do Stripe para apontar para seu domínio de produção:

   ```
   https://seudominio.com/api/stripe/webhook
   ```

2. **Use as chaves de produção** do Stripe nas variáveis de ambiente

3. **Configure as variáveis de ambiente** no seu provedor de hosting (Vercel, Netlify, etc.)

## Testando o Webhook

### Logs de Debug

O webhook agora inclui logs detalhados. Para verificar se está funcionando:

1. Inicie a aplicação: `pnpm dev`
2. Faça um pedido de teste
3. Complete o pagamento no Stripe
4. Verifique os logs no terminal para mensagens como:
   ```
   [STRIPE WEBHOOK] Received webhook request
   [STRIPE WEBHOOK] Event type: checkout.session.completed
   [STRIPE WEBHOOK] Successfully updated order {orderId} to paid status
   ```

### Usando Stripe CLI (Opcional)

Para testar localmente sem expor sua aplicação:

1. Instale o Stripe CLI
2. Execute: `stripe listen --events checkout.session.completed --forward-to localhost:3000/api/stripe/webhook`
3. Use o webhook secret fornecido pelo CLI

## Fluxo Completo

1. **Usuário finaliza pedido** → `finish-order` action cria pedido com status "pending"
2. **Usuário clica em pagar** → `create-checkout-session` action cria sessão do Stripe com orderId nos metadados
3. **Usuário completa pagamento** → Stripe envia evento `checkout.session.completed` para o webhook
4. **Webhook processa evento** → Atualiza status do pedido para "paid" no banco de dados
5. **Usuário vê status atualizado** → Na página "Meus Pedidos"
