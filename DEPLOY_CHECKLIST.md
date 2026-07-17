# Checklist de publicação

## Antes do deploy

- [ ] Remover imagens temporárias.
- [ ] Revisar todos os textos marcados com `EX:`.
- [ ] Inserir CNPJ/CPF e dados legais adequados nas políticas, quando aplicável.
- [ ] Configurar Firebase Web e Admin.
- [ ] Configurar Gmail com senha de app.
- [ ] Configurar domínio autorizado no Firebase Authentication.
- [ ] Criar usuário administrador.
- [ ] Definir `IMPORT_ALLOWED_HOSTS`.
- [ ] Testar um link real do conversor Red DROP.
- [ ] Revisar regras de cupons e validade.
- [ ] Configurar checkout.
- [ ] Testar política de estoque e concorrência.

## Testes essenciais

- [ ] Criar conta.
- [ ] Receber código.
- [ ] Testar código incorreto.
- [ ] Testar expiração e reenvio.
- [ ] Criar encomenda.
- [ ] Ver cupom criado.
- [ ] Alterar status no painel.
- [ ] Acessar pedido pela conta correta.
- [ ] Confirmar bloqueio de outro usuário.
- [ ] Publicar e despublicar produto.
- [ ] Alterar logo e animação.
- [ ] Restaurar backup JSON.
- [ ] Testar importador com domínio permitido e bloqueado.
- [ ] Testar upload de imagem.
- [ ] Testar carrinho após recarregar a página.

## Produção

- [ ] Ativar App Check quando a arquitetura final estiver definida.
- [ ] Criar rotina de backup do Firestore.
- [ ] Criar alertas de erros e logs.
- [ ] Aplicar rate limiting externo às APIs.
- [ ] Configurar política de cookies e consentimento.
- [ ] Configurar monitoramento de disponibilidade.
- [ ] Ativar 2FA na conta Google/Firebase/Vercel.
