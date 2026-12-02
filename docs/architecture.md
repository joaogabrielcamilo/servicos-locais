# Serviços Locais — Arquitetura do Projeto

## Identificação

- **Aluno:** João Gabriel Camilo Pires
- **Projeto:** Serviços Locais

## Design System

A identidade visual do protótipo no Google Stitch é aplicada por propriedades customizadas em [`assets/css/style.css`](../assets/css/style.css). O CSS distribui as mesmas cores, fontes e medidas entre as páginas e sobrescreve variáveis do Bootstrap para manter a aparência dos componentes.

### Cores

| Uso | Token | Valor |
|---|---|---|
| Ações primárias e realce | `--laranja` | `#a83301` |
| Botão primário ao passar o mouse ou pressionar | `--laranja-escuro` | `#8d2c00` |
| Fundo de realce na navegação | `--laranja-claro` | `#f9ebe6` |
| Ações secundárias e ícones | `--azul` | `#41636e` |
| Fundo das páginas | `--fundo` | `#faf8ff` |
| Fundo de campos e botões secundários | `--campo` | `#f0f1ff` |
| Filtros rápidos e estados de interação | `--lilas` | `#e9ecff` |
| Texto principal | `--texto` | `#131b2e` |
| Texto secundário | `--texto-suave` | `#456574` |
| Bordas | `--borda` | `#eeedf4` |

### Tipografia

A fonte principal é **Plus Jakarta Sans**, com Arial e `sans-serif` como alternativas.

| Token | Valor | Uso |
|---|---|---|
| `--fs-base` | `clamp(0.875rem, 0.84rem + 0.15vw, 0.9375rem)` | Texto base |
| `--fs-destaque` | `clamp(1.75rem, 1.1rem + 2vw, 2.75rem)` | Título da página inicial no desktop |
| `--fs-titulo` | `clamp(1.375rem, 1.1rem + 1.2vw, 2rem)` | Títulos com estilo `.h3` |
| `--fs-subtitulo` | `clamp(1.125rem, 1rem + 0.6vw, 1.5rem)` | Títulos com estilo `.h4` |
| `--fs-secao` | `clamp(1rem, 0.95rem + 0.3vw, 1.25rem)` | Títulos com estilo `.h5` |
| `--fs-item` | `clamp(0.9375rem, 0.9rem + 0.2vw, 1.0625rem)` | Títulos com estilo `.h6` |
| `--fs-pequena` | `0.75rem` | Textos pequenos e filtros rápidos |
| `--fs-mini` | `0.6875rem` | Rótulos da barra inferior |

### Formas e espaçamento

| Token | Valor | Uso |
|---|---|---|
| `--raio` | `0.75rem` | Bordas arredondadas dos campos e raio padrão do Bootstrap |
| `--raio-grande` | `0.9375rem` | Bordas dos cards |
| `--raio-pilula` | `50rem` | Filtros rápidos e links do cabeçalho |
| `--sombra` | `0 0.125rem 0.25rem #1f233008` | Sombra dos cards |
| `--sombra-media` | `0 0.25rem 0.8rem #17203b0a` | Sombra da busca inicial |
| `--icone-botao` | `2.25rem` | Botões de ícone, como Menu e Favoritar |
| `--icone-grande` | `3.4375rem` | Logo inicial e círculos das categorias |
| `--altura-menu` | `4.75rem` | Espaço reservado para a barra inferior |

O espaçamento entre linhas, colunas e componentes usa classes do Bootstrap, como `g-3`, `g-4`, `p-3` e `mb-3`. O CSS reutiliza medidas em `rem` nos elementos próprios.

### Logo

A identidade visual do projeto utiliza uma logo formada por elementos relacionados diretamente à proposta do Serviços Locais:

- O **marcador de localização** representa a busca por serviços próximos.
- A **casa** representa o ambiente onde muitos desses serviços são realizados.
- A **ferramenta** representa os profissionais prestadores de serviço.

## Tecnologias

| Tecnologia | Uso |
|---|---|
| HTML5 e CSS | Estrutura semântica das páginas e estilos próprios, incluindo os tokens do Design System. |
| Bootstrap 5.3.8 | Grid, componentes visuais e painéis interativos. |
| JavaScript | Validação do cadastro, busca, filtros, detalhes, favoritos e requisições com Fetch API e `async/await`. |
| jQuery 3.7.1 | Eventos e atualização do contador de caracteres dos formulários. |
| jQuery Mask Plugin 1.14.16 | Máscaras para telefone fixo, celular e CEP. |
| Node.js e npm | Ambiente e gerenciamento das dependências para rodar o servidor local. O manifesto não fixa versões de Node.js ou npm. |
| JSON Server 0.17.4 | API local de consulta e gravação sobre `db.json`. |
| ViaCEP | Consulta pública do endereço por CEP no cadastro. |
| Web Storage | Persistência local dos favoritos com `localStorage`. |
| Git e GitHub | Versionamento e hospedagem do repositório. O `.gitignore` exclui dependências instaladas, `.env` e arquivos locais. |

## Framework CSS

O framework CSS escolhido foi o **Bootstrap 5.3.8**, usado no grid responsivo, nos utilitários de alinhamento e espaçamento e nos componentes das telas. Os componentes JavaScript do Bootstrap 5 funcionam independentemente do jQuery.

## Componentes do Bootstrap

| Componente | Uso no catálogo |
|---|---|
| Navbar e grid | Cabeçalho e distribuição das colunas nas páginas. |
| Cards, botões e badges | Prestadores, ações de navegação e identificação das categorias. |
| Formulários e alertas | Cadastro, busca, filtros e mensagens de erro ou sucesso. |
| Offcanvas | Menu do catálogo e painel de filtros no celular. |

O CSS próprio define os atalhos da barra inferior, os filtros rápidos, o coração de favoritos e a apresentação dos ícones SVG. Esses elementos usam as mesmas cores, fontes e medidas dos componentes Bootstrap.

## Estrutura de Arquivos

```text
servicos-locais/
├── .gitignore
├── README.md
├── index.html
├── prestadores.html
├── prestador.html
├── favoritos.html
├── cadastro.html
├── perfil-cliente.html
├── editar-perfil.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── img/
│   │   └── Logotipo e imagem padrão em WebP e PNG e ícones SVG
│   └── js/
│       ├── formularios.js
│       ├── viacep.js
│       ├── lista-prestadores.js
│       ├── favoritos.js
│       └── detalhes-prestador.js
├── docs/
│   ├── prd.md
│   ├── architecture.md
│   └── capturas/
│       └── Capturas em PNG das cinco telas, em desktop e mobile
├── db.json
├── package.json
└── package-lock.json
```

| Script | Responsabilidade |
|---|---|
| `formularios.js` | Valida campos, aplica máscaras, atualiza contadores, verifica duplicidade e envia o cadastro. |
| `viacep.js` | Consulta o CEP, preenche os campos de endereço e preserva correções manuais quando o CEP permanece igual. |
| `lista-prestadores.js` | Consulta os prestadores, monta os cards e aplica a busca e os filtros. |
| `favoritos.js` | Lê e grava IDs no navegador e controla a exibição e os filtros da página de favoritos. |
| `detalhes-prestador.js` | Lê o ID da URL, consulta um prestador e monta seus detalhes. |

No cadastro, a ordem é jQuery, plugin de máscara, `formularios.js` e `viacep.js`. Busca e favoritos carregam `favoritos.js` antes de `lista-prestadores.js` e usam a mesma função para montar os cards. A página de detalhes carrega `favoritos.js` antes de `detalhes-prestador.js` e reutiliza as mesmas funções de leitura e atualização. O bundle do Bootstrap é carregado antes dos scripts próprios.

## API Pública

O ViaCEP consulta o CEP informado no cadastro, sem exigir chave de acesso.

### Endpoint

```text
GET https://viacep.com.br/ws/{cep}/json/
```

A aplicação envia os oito dígitos do CEP. Preenche os campos com `logradouro`, `bairro`, `localidade` e `uf` retornados. Por exemplo, um trecho de resposta pode conter `{"localidade":"Guarapuava","uf":"PR"}`.

A validação do formulário impede consultas com CEP incompleto ou de formato inválido. Quando a API sinaliza CEP inexistente, o formulário exibe a mensagem correspondente. Em caso de falha na consulta, o visitante pode preencher o endereço manualmente.

## API Fake

O JSON Server lê e grava em [`db.json`](../db.json). O script `npm run server` inicia a API em `http://localhost:3000`.

### Rotas da API

| Método e rota usados pela aplicação | Finalidade | Exemplo |
|---|---|---|
| `GET /prestadores` | Carrega a lista para busca, favoritos e verificação de duplicidade antes do cadastro. | A resposta é um vetor de prestadores. Um trecho de registro é `{"id":"1","categoriaId":"Eletricista"}`. |
| `GET /prestadores/:id` | Consulta os dados de um profissional para a tela de detalhes. | `GET /prestadores/1` retorna o registro com ID `"1"`. |
| `POST /prestadores` | Grava um cadastro validado e recebe a resposta da API. O JSON Server gera o ID. | O corpo contém os campos do dicionário de prestador, com valores como `{"categoriaId":"Pedreiro","estado":"PR","emergencia":false}`, além dos demais campos do formulário. |

O JSON Server oferece operações genéricas para as coleções do arquivo. A aplicação utiliza apenas as três rotas da tabela. As categorias usadas nos controles HTML correspondem à coleção `categorias`.

Antes do POST, o formulário faz um GET e compara os dígitos do telefone e a categoria. A coincidência dos dois campos impede a gravação e gera um aviso. Se o GET falhar, o POST é interrompido. A lista, os favoritos e os detalhes exibem mensagens quando a API necessária está indisponível. Na tela de detalhes, um HTTP 404 indica prestador inexistente, e uma URL sem ID é tratada antes da consulta.

## Persistência Local

As páginas de busca, favoritos e detalhes compartilham a chave `favoritos` no `localStorage` da mesma origem. O valor é um vetor de IDs em formato de string, como `["1","5"]`. Na escrita, `JSON.stringify()` converte o vetor e `setItem()` grava o texto. Na leitura, `getItem()` recupera o valor e `JSON.parse()` reconstrói o vetor.

Os favoritos permanecem no mesmo navegador após recarregar ou fechar a página enquanto o armazenamento for mantido. O conteúdo fica restrito à origem em que foi salvo e não é sincronizado com outros dispositivos.

## Modelo de Dados

A base demonstrativa contém seis categorias e sete prestadores. Cada prestador indica uma categoria por meio de `categoriaId`. Uma categoria pode estar associada a vários prestadores. O diagrama descreve a referência entre os objetos JSON.

```mermaid
erDiagram
    CATEGORIA ||--o{ PRESTADOR : classifica

    CATEGORIA {
        string id
        string nome
    }

    PRESTADOR {
        string id
        string nome
        string categoriaId
        string categoriaNome
        string telefone
        string cidade
        string estado
        string cep
        string endereco
        string bairro
        string descricao
        string foto
        boolean emergencia
    }
```

### Dicionário de Dados

#### Categoria

Representa o tipo de serviço, como eletricista, pedreiro, encanador, diarista, pintor ou jardineiro.

| Campo | Tipo | Finalidade |
|---|---|---|
| `id` | Texto | Identifica a categoria e corresponde ao valor usado nos filtros e no cadastro. |
| `nome` | Texto | Nome apresentado para a categoria. |

#### Prestador

Representa o profissional cadastrado na plataforma.

| Campo | Tipo | Preenchimento e finalidade |
|---|---|---|
| `id` | Texto | Identificador usado por cards, detalhes e favoritos. O servidor gera o ID no POST. |
| `nome` | Texto | Obrigatório. Nome de exibição, com pelo menos 3 caracteres após retirar os espaços das extremidades. |
| `categoriaId` | Texto | Obrigatório. Valor da opção escolhida de categoria. |
| `categoriaNome` | Texto | Preenchido pelo cadastro com o nome da categoria selecionada. Usado na exibição. |
| `telefone` | Texto | Obrigatório no formulário, com DDD. Vazio na base demonstrativa. |
| `cidade` | Texto | Obrigatório. Cidade usada na exibição e nos filtros. |
| `estado` | Texto | Obrigatório no cadastro atual. Sigla de UF. Pode estar ausente em registros antigos. |
| `cep` | Texto | Obrigatório no formulário. Usado na consulta ao ViaCEP. Vazio na base demonstrativa. |
| `endereco` | Texto | Composto automaticamente a partir de logradouro, bairro e UF. Vazio na base demonstrativa. |
| `bairro` | Texto | Opcional. Bairro usado na exibição e nos filtros. |
| `descricao` | Texto | Obrigatório. Descrição do serviço, limitada a 160 caracteres no formulário. |
| `foto` | Texto | Caminho do logotipo padrão registrado na base demonstrativa e nos novos cadastros. A interface usa essa imagem para todos os prestadores. |
| `emergencia` | Booleano | Caixa opcional no formulário. O cadastro grava `true` quando marcada e `false` quando desmarcada. |

### Estrutura do Banco de Dados

As coleções `categorias` e `prestadores` são vetores na raiz de `db.json`. Este recorte usa dados da base demonstrativa.

```json
{
  "categorias": [{"id": "Eletricista", "nome": "Eletricista"}],
  "prestadores": [{"id": "1", "categoriaId": "Eletricista", "cidade": "Guarapuava", "estado": "PR"}]
}
```

## Telas Principais do Protótipo

A aplicação tem cinco telas funcionais com versões mobile e desktop.

| Arquivo | Tela |
|---|---|
| `index.html` | Página inicial com pesquisa e seleção de categorias. |
| `prestadores.html` | Busca de profissionais e filtros combináveis. |
| `prestador.html` | Detalhes de um prestador consultado pelo ID. |
| `favoritos.html` | Prestadores salvos no navegador. |
| `cadastro.html` | Cadastro de profissional com validação e consulta de CEP. |

As telas `perfil-cliente.html` e `editar-perfil.html` permanecem como ilustrações do protótipo original, fora do fluxo funcional.

## Responsividade

O grid do Bootstrap e o CSS próprio adaptam as colunas, os cards e a navegação para celulares e computadores. As media queries próprias começam em `768px` e `992px`. O logotipo usa `picture` com fontes WebP e alternativa PNG. Os cards e os detalhes também usam `picture`, com ajuste de proporção via `object-fit`.

## Limitações

- As consultas e o cadastro dependem do JSON Server em execução no computador de quem acessa.
- O catálogo é público e funciona sem autenticação ou contas de usuários. A checagem demonstrativa de duplicidade ocorre no frontend e pode falhar em envios simultâneos.
- Os favoritos ficam restritos ao navegador e à origem. O ViaCEP é necessário para o preenchimento automático do endereço.
- Os registros demonstrativos têm telefone, CEP e endereço vazios.
