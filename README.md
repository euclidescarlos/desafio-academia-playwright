# Academia de Automação: Playwright + Cucumber

Testes automatizados da plataforma [Testa aí QA](https://projeto-front-automacao.vercel.app/), feitos durante a Academia QE Accenture 2026!

## Sobre o projeto 💻
O projeto conta com automações de testes de algumas das principais funcionalidades do site como: Acesso ao site (@Acesso), Login (@login), Cadastro com usuário aleatório (@cadastro), dentre outros.

Também conta com alguns testes via API, diretamente no api.feature, dentre esses: Login, Cadastro, Consulta por Token, etc.

## O que preciso para testar?
1. Git instalado na sua máquina: É necessário ter o Git instalado para poder utilizar o Git clone neste reposítório trazendo todos os arquivos necessários para rodar os testes!
2. Ter uma conta cadastrada no site [Testa aí QA](https://projeto-front-automacao.vercel.app/): Para criar sua conta, basta entrar nele, ir até a tela de cadastro e colocar suas credenciais fictícias.
3. VScode instalado: Usamos o VSCode para conseguir rodar as automações de testes utilizando o Playwright + Cucumber.
4. Extensões: Playwright Test for VSCode; Cucumber (Gherkin); Essas podem ser instaladas diretamente pelo VSCode.

## Como rodar
1. Em seu repositório local, utilize o comando `git clone https://github.com/euclidescarlos/desafio-academia-playwright` para clonar o repositório.
2. Instale as dependências: `npm install`
3. Instale o navegador: `npx playwright install chromium`
4. Copie o `.env.example` para `.env` e coloque o seu usuário do site seguindo o próprio exemplo.
5. Rode os testes: `npm test`
6. Veja o relatório: `npm run report`

Para ver o navegador abrindo: `npm run test:headed`
Para rodar só uma tag: `npm test -- --grep "@login"`
