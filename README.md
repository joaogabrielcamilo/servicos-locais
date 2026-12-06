# Serviços Locais

## Identificação

- **Autor:** João Gabriel Camilo Pires

## Descrição do Projeto

O **Serviços Locais** é um catálogo público que ajuda moradores a encontrar pedreiros, eletricistas, encanadores, diaristas, pintores e jardineiros. Os visitantes podem pesquisar, combinar filtros, consultar detalhes e salvar favoritos no navegador. Os profissionais podem cadastrar seus serviços para aparecer nas buscas. O acesso ao catálogo é livre e a aplicação não possui contas de usuários.

## Documentação do Projeto

- [PRD](docs/prd.md) — objetivo, público-alvo, escopo, histórias de usuário e critérios de aceitação.
- [Arquitetura e especificação técnica](docs/architecture.md) — Design System, organização dos arquivos, modelo de dados, dicionário e rotas da API.

## Prototipação (Stitch)

[Protótipo desenvolvido no Google Stitch](https://stitch.withgoogle.com/projects/7924047218329153293)

## Design System

O [CSS do projeto](assets/css/style.css) usa laranja `#a83301` nos botões de destaque, azul `#41636e` nos elementos secundários, fundo `#faf8ff` e texto `#131b2e`. A tipografia é **Plus Jakarta Sans**, com tamanhos fluidos para o texto base e os principais títulos. Cards, formulários e navegação usam a mesma escala visual nas cinco páginas. A [descrição dos tokens e dos componentes](docs/architecture.md#design-system) reúne as evidências do ID 06.

## Framework CSS

**Bootstrap 5.3.8**

O projeto usa o grid responsivo, as classes de espaçamento e componentes como navbar, cards, botões, formulários, badges e alertas. O bundle JavaScript do Bootstrap controla o menu e o painel de filtros no celular.

## API Pública

O ViaCEP consulta o CEP informado no cadastro e preenche logradouro, bairro, cidade e UF quando esses dados estão disponíveis. Se o serviço falhar, o formulário permite preencher o endereço manualmente.

## Tecnologias e Dependências

- **Frontend:** HTML5, CSS, Bootstrap 5.3.8 e JavaScript com Fetch API e `async/await`.
- **Formulários:** jQuery 3.7.1 para o contador de caracteres e jQuery Mask Plugin 1.14.16 para telefone e CEP.
- **Dados:** Node.js e npm para executar o JSON Server 0.17.4, ViaCEP para consultar endereços e Web Storage (`localStorage`) para os favoritos.
- **Versionamento:** Git e GitHub.

Bootstrap, jQuery e jQuery Mask Plugin são carregados por CDN nas páginas que os utilizam. `uuid` e `gh-pages` estão declarados no [manifesto npm](package.json) e não são usados pelo fluxo atual da aplicação. A folha de estilos é escrita em CSS.

## Link para o site em produção

[Acessar o site publicado](https://joaogabrielcamilo.github.io/servicos-locais/)

O frontend está hospedado no GitHub Pages. O JSON Server roda em `http://localhost:3000` no computador de cada usuário. Ao abrir o site publicado, o navegador pode pedir permissão de acesso à rede local para conectar à API. Se o JSON Server estiver desligado, as funcionalidades que dependem dele exibem uma mensagem de erro.

## Checklist de Funcionalidades

A lista original do planejamento foi preservada. Para o escopo efetivamente entregue, consulte a [descrição do projeto](#descrição-do-projeto), as [telas da aplicação](#telas-da-aplicação) e o [escopo do PRD](docs/prd.md#escopo).

- [x] Página de busca/listagem de prestadores
- [x] Filtro por categoria
- [x] Filtro por cidade/bairro
- [x] Página de cadastro de prestador
- [x] Validação de formulário
- [x] Autopreenchimento de endereço via ViaCEP
- [x] Página/modal de detalhes do prestador
- [x] Favoritar prestador
- [ ] Edição de cadastro
- [ ] Exclusão de cadastro
- [x] Integração com JSON Server
- [x] Deploy no GitHub Pages

## Instruções de Execução

1. Instale o Git, o Node.js com npm e o Visual Studio Code com a extensão **Live Server**.
2. No terminal, clone o repositório.

    ```sh
    git clone https://github.com/joaogabrielcamilo/servicos-locais.git
    ```

3. Entre na pasta do projeto.

    ```sh
    cd servicos-locais
    ```

4. Instale as dependências na raiz, onde estão `package.json` e `db.json`.

    ```sh
    npm install
    ```

5. Inicie o JSON Server e mantenha esse terminal aberto durante o uso da API.

    ```sh
    npm run server
    ```

    O script usa o arquivo `db.json` e disponibiliza a lista em `http://localhost:3000/prestadores`. O cadastro grava nesse mesmo arquivo.

6. Abra a pasta do projeto no VS Code. Clique com o botão direito em `index.html` e selecione **Open with Live Server**. Use o endereço aberto pela extensão para navegar pela aplicação.

A conexão com a internet é usada para carregar as bibliotecas externas, a fonte e consultar o ViaCEP. Os favoritos ficam no navegador e na origem em que foram salvos. Eles persistem ao recarregar e reabrir a página, enquanto o armazenamento for mantido, e não são sincronizados entre dispositivos.

## Telas da Aplicação

As imagens mostram as cinco páginas em execução, com a base demonstrativa. O logotipo é a imagem padrão dos prestadores na aplicação e nas capturas.

| Página | Desktop | Mobile |
|---|---|---|
| Início ([`index.html`](index.html)) | ![Página inicial no desktop](docs/capturas/inicio-desktop.png) | ![Página inicial no mobile](docs/capturas/inicio-mobile.png) |
| Busca e filtros ([`prestadores.html`](prestadores.html)) | ![Busca de prestadores no desktop](docs/capturas/busca-desktop.png) | ![Busca de prestadores no mobile](docs/capturas/busca-mobile.png) |
| Detalhes ([`prestador.html`](prestador.html)) | ![Detalhes de um prestador no desktop](docs/capturas/detalhes-desktop.png) | ![Detalhes de um prestador no mobile](docs/capturas/detalhes-mobile.png) |
| Favoritos ([`favoritos.html`](favoritos.html)) | ![Favoritos no desktop](docs/capturas/favoritos-desktop.png) | ![Favoritos no mobile](docs/capturas/favoritos-mobile.png) |
| Cadastro ([`cadastro.html`](cadastro.html)) | ![Cadastro no desktop](docs/capturas/cadastro-desktop.png) | ![Cadastro no mobile](docs/capturas/cadastro-mobile.png) |

As páginas `perfil-cliente.html` e `editar-perfil.html` são ilustrativas e estão fora do fluxo funcional.

---

## Checklist de Indicadores de Desempenho (ID)

### RA1 - Utilizar Frameworks CSS para estilização de elementos HTML e criação de layouts responsivos

- [x] ID 01 - Prototipa interfaces adaptáveis para no mínimo os tamanhos de tela mobile e desktop, usando ferramentas de design tradicionais (Figma, Quant UX ou Sketch) ou IA (Stitch).
- [x] ID 02 - Implementa layout responsivo com Framework CSS (Bootstrap, Materialize) usando Flexbox ou Grid do próprio framework.
- [x] ID 03 - Implementa layout responsivo com CSS puro, usando Flexbox ou Grid Layout.
- [x] ID 04 - Utiliza componentes prontos de um Framework CSS (ex.: card, button) e componentes JavaScript do framework (ex.: modal, carousel).
- [x] ID 05 - Cria layout fluido usando unidades relativas (vw, vh, %, em, rem) no lugar de unidades fixas (px).
- [x] ID 06 - Aplica um Design System consistente (cores, tipografia, padrões de componentes) em toda a aplicação.
- [ ] ID 07 - Utiliza Sass (SCSS) com ou sem framework, aplicando variáveis, mixins e funções para modularizar o código.
- [x] ID 08 - Aplica tipografia responsiva (media queries mobile first) ou tipografia fluida (função clamp() + unidades relativas).
- [x] ID 09 - Aplica técnicas de responsividade de imagens usando CSS (object-fit, containers com unidades relativas).
- [x] ID 10 - Otimiza imagens usando formatos modernos (WebP) e carregamento adaptativo (srcset, picture ou parâmetros do Cloudinary).

### RA2 - Realizar tratamento de formulários e aplicar validações customizadas no lado cliente

- [x] ID 11 - Implementa validação HTML nativa (campos obrigatórios, tipos, limites de caracteres) com mensagens de erro/sucesso no lado cliente.
- [x] ID 12 - Aplica expressões regulares (REGEX) para validações customizadas (e-mail, telefone, datas etc.).
- [x] ID 13 - Utiliza elementos de seleção em formulários (checkbox, radio, select) para coleta de dados.
- [x] ID 14 - Implementa leitura e escrita no Web Storage (localStorage/sessionStorage) para persistir dados localmente.

### RA3 - Aplicar ferramentas para otimização do processo de desenvolvimento web

- [x] ID 15 - Configura ambiente com Node.js e NPM para gerenciamento de pacotes e dependências.
- [x] ID 16 - Utiliza boas práticas de versionamento no Git/GitHub (branch main ou branches específicos, uso de .gitignore).
- [x] ID 17 - Mantém um README.md padronizado, conforme template da disciplina, com checklist preenchido.
- [x] ID 18 - Organiza arquivos do projeto de forma modular, seguindo padrão de exemplo fornecido.
- [ ] ID 19 - Configura linters e formatadores (ESLint, Prettier) para manter qualidade e padronização do código.

### RA4 - Aplicar bibliotecas de funções e componentes em JavaScript para aprimorar a interatividade de páginas web

- [x] ID 20 - Utiliza jQuery para manipulação do DOM e interatividade (eventos, animações, manipulação de elementos).
- [x] ID 21 - Integra e configura um plugin jQuery relevante (ex.: jQuery Mask Plugin) ou outra biblioteca de funções.

### RA5 - Efetuar requisições assíncronas para uma API fake e APIs públicas

- [ ] ID 22 - Realiza requisições assíncronas para uma API fake (ex.: JSON Server) para persistir dados de um formulário.
- [ ] ID 23 - Realiza requisições assíncronas para uma API fake para exibir dados na página.
- [x] ID 24 - Realiza requisições assíncronas para APIs públicas reais (OpenWeather, ViaCEP etc.), exibindo os dados e tratando erros.