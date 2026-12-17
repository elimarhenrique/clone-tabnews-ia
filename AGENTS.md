# clone-tabnews-ia

## Visão Geral do Projeto

Clone do [TabNews](https://tabnews.com.br) desenvolvido no contexto do [curso.dev](https://curso.dev), utilizando agentes de inteligência artificial (IA) como suporte no desenvolvimento.

O objetivo é construir uma plataforma de compartilhamento de conteúdos com valor concreto para a comunidade de tecnologia, cobrindo tópicos de front-end, back-end, banco de dados, testes automatizados e boas práticas de engenharia de software.

## Comandos Principais

- `npm run dev`: Inicia o servidor de desenvolvimento.
- `npm run build`: Cria o build de produção da aplicação.
- `npm run start`: Inicia o servidor de produção após o build.
- `npm run services:up`: Sobe os serviços locais (PostgreSQL) via Docker Compose.
- `npm test`: Executa o build e a suíte de testes automatizados.

## Regras de Testes

- **Testes E2E obrigatórios para rotas**: Toda rota da aplicação (páginas e endpoints de API) precisa ter um teste E2E que acesse o servidor e o banco de dados de verdade (sem mocks de servidor ou banco de dados).
