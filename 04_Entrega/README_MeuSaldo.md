# MeuSaldo

Aplicação web de gestão financeira pessoal desenvolvida como projeto acadêmico de Engenharia de Software no UniCEUB.

## Sobre o projeto

O MeuSaldo permite registrar receitas, despesas e reservas, acompanhar indicadores financeiros, consultar lançamentos e visualizar os dados por período mensal.

## Funcionalidades

- Cadastro de receitas, despesas e reservas;
- Cálculo de receitas, despesas, reservas e saldo disponível;
- Painel com indicadores financeiros;
- Extrato de lançamentos;
- Visualização gráfica dos dados;
- Filtro mensal;
- Validação dos dados informados;
- Exclusão de lançamentos e limpeza dos dados mediante confirmação;
- Persistência dos dados no navegador com `localStorage`.

## Tecnologias

- HTML, CSS e JavaScript;
- Chart.js;
- Git e GitHub;
- GitHub Pages.

## Como executar

Acesse a aplicação publicada: https://jpninaut.github.io/MeuSaldo/

Para executar localmente, clone ou baixe este repositório e abra `docs/index.html` em um navegador.

## Testes

Os testes automatizados estão em `03_Testes/meusaldo.test.js` e utilizam Node.js e o módulo `node:test`.

Na pasta `03_Testes`, execute:

```bash
node --test meusaldo.test.js
```

Na última execução registrada, os 10 testes foram aprovados. A suíte valida funções isoladas e não representa testes de integração direta com o código de produção.

## Estrutura do repositório

- `01_Documentacao/` — documentação do projeto;
- `02_Desenvolvimento/` — código-fonte de desenvolvimento;
- `03_Testes/` — testes automatizados e resultados;
- `05_Evidencias/` — evidências do projeto;
- `docs/` — versão utilizada pelo GitHub Pages.

## Limitações do MVP

- Os dados ficam armazenados no navegador utilizado;
- Não há sincronização entre dispositivos;
- Não há autenticação, backend ou banco de dados na nuvem;
- A limpeza dos dados do navegador pode apagar os registros locais.

## Equipe

- **Glenda Oliveira de Souza** — início e definição do projeto e desenvolvimento inicial do código-fonte.
- **João Pedro Fagundes Ninaut** — continuidade e evolução do sistema, melhorias, correções, testes, documentação, versionamento, publicação e organização da entrega.

## Links

- Repositório: https://github.com/jpninaut/MeuSaldo
- Aplicação: https://jpninaut.github.io/MeuSaldo/

Projeto acadêmico — Centro Universitário de Brasília (UniCEUB), Ciência da Computação.
