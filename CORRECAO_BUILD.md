# Correção do build

O build falhava em `components/store/FooterExperience.tsx` porque a versão instalada de `lucide-react` não exportava o ícone `Instagram`.

A correção substitui apenas esse ícone por um SVG original local, mantendo `Music2` e `MessageCircle` do Lucide. Nenhuma configuração da Vercel precisa ser alterada por causa deste erro.

Também foram adicionados `.gitignore` e `.env.example`, e o cache `tsconfig.tsbuildinfo` foi removido.
