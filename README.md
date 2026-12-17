# StrongNook — atualização da faixa animada

Este pacote altera somente dois arquivos:

- `src/components/Header.astro`
- `src/styles/global.css`

A faixa superior agora apresenta mensagens contínuas que se deslocam da esquerda para a direita. A animação pausa ao passar o mouse e respeita a preferência do sistema por movimento reduzido.

## Como aplicar

Extraia o ZIP e copie a pasta `src` para a pasta principal do projeto StrongNook, mesclando as pastas e substituindo os dois arquivos correspondentes.

Depois, no CMD, dentro da pasta do projeto:

```bash
npm run dev
```

Quando conferir a alteração:

```bash
git add .
git commit -m "Adiciona faixa animada no cabeçalho"
git push
```
