# Entregável 2 - Tailwind CSS

Projeto React + Vite com Tailwind CSS v3. Tem os componentes `Button`, `Badge`, `Input`, `Alert` e `Card`, todos estilizados só com classes do Tailwind. O `App` mostra um exemplo de cada um.

## Como rodar localmente

Pré-requisito: ter o [Node.js](https://nodejs.org) instalado.

```bash
git clone https://github.com/Teuzz77/entregavel-02.git
cd entregavel-02
npm install
npm run dev
```

Depois abra no navegador o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Pergunta

**Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React?**

Vantagens: o estilo fica dentro do próprio componente, então não preciso abrir outro arquivo CSS. Não preciso inventar nomes de classes, e mudar um componente não quebra o estilo de outro. O CSS final também fica pequeno, porque só entram as classes que eu usei.

Desvantagens: o JSX fica cheio de classes e mais difícil de ler. Tem que aprender os nomes das classes do Tailwind. Se eu repetir as mesmas classes em vários lugares, o código fica repetido, por isso vale criar componentes reutilizáveis.
