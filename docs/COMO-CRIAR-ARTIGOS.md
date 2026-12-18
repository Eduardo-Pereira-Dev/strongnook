# Como criar artigos no StrongNook

Todos os artigos usam automaticamente o mesmo layout editorial:
- título, categoria, descrição, autor e data;
- imagem de capa;
- corpo do texto;
- aviso editorial e tags;
- artigos relacionados automaticamente.

Os módulos extras são opcionais e controlados pelo frontmatter:
- `video`: vídeo do YouTube (use somente o ID do vídeo);
- `products`: cards de produtos afiliados;
- `offer`: card para produto digital ou oferta;
- `faq`: perguntas frequentes.

## Exemplo de frontmatter

```yaml
---
title: "Título do artigo"
seoTitle: "Título SEO para o Google"
description: "Resumo do artigo."
pubDate: 2026-12-17
category: "Treinamento"
image: "/images/article-placeholder.svg"
imageAlt: "Descrição da imagem de capa"
author: "Equipe StrongNook"
tags: ["fitness", "iniciantes"]
featured: false
draft: true

# Opcional: YouTube. ID é a parte final da URL do vídeo.
video:
  id: "y26QSEqc83c"
  title: "Assista ao vídeo"
  orientation: "vertical" # ou "horizontal"
  caption: "Texto opcional abaixo do vídeo."

# Opcional: cards de produtos. Pode incluir quantos forem adequados.
productsTitle: "Produtos recomendados"
productsDescription: "Texto curto de apresentação."
products:
  - eyebrow: "TREINO"
    name: "Nome do produto"
    description: "Descrição breve e factual."
    image: "/images/products/nome-do-arquivo.webp"
    imageAlt: "Descrição da imagem"
    url: "https://exemplo.com/produto"
    buttonLabel: "Ver produto"

# Opcional: produto digital/CTA.
offer:
  eyebrow: "MATERIAL DIGITAL"
  title: "Nome da oferta"
  description: "Descrição da oferta."
  image: "/images/products/capa.webp"
  imageAlt: "Capa do material"
  url: "https://exemplo.com/oferta"
  buttonLabel: "Conhecer"

# Opcional: FAQ.
faq:
  - question: "Pergunta frequente?"
    answer: "Resposta clara e objetiva."
---
```

## Categorias permitidas

- `Treinamento`
- `Suplementação`
- `Equipamentos`
- `Moda`

Depois do frontmatter, escreva o artigo em Markdown normalmente.

**Importante:** imagens locais devem ficar em `public/` e ser referenciadas a partir da raiz, por exemplo `/images/produto.webp`. Links de afiliados precisam ser válidos e identificados de forma transparente. Antes de publicar, revise informações relacionadas à saúde e exercício.


## Artigo incluído neste pacote: Creatina Gummies vs. Creatina em Pó

O arquivo `src/content/articles/creatina-gummies-vs-creatina-em-po.md` foi preparado na categoria **Suplementação**. As perguntas frequentes foram convertidas para o módulo FAQ compartilhado.

Antes de publicar, complete estes itens do material original que não vieram como arquivos/links: 
- Substitua a imagem de capa genérica por uma imagem própria, se disponível.
- Insira imagens reais de creatina gummies e creatina monohidratada nos locais sinalizados no Markdown.
- Substitua os cinco marcadores `INSERIR LINK DE AFILIADO` por URLs válidas da sua conta de afiliados. Nenhum link de produto foi fornecido no artigo recebido, por isso não foram inventados links nem reaproveitados links de outro artigo.
- Confira a fonte original que embasa as afirmações sobre eficácia, equivalência de dosagem e velocidade de absorção antes da publicação. O arquivo recebido menciona especialistas e uma matéria de referência, mas não informa a referência bibliográfica ou o link da fonte.

A data de publicação está definida como `2026-12-17`. Altere `pubDate` no frontmatter caso queira programar outra data.
