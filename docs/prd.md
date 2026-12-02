# Serviços Locais — PRD

## Identificação

- **Aluno:** João Gabriel Camilo Pires
- **Projeto:** Serviços Locais

## Descrição do Projeto

O **Serviços Locais** é uma aplicação web criada para facilitar o encontro entre pessoas que precisam de serviços e profissionais da própria região, como eletricistas, encanadores, pedreiros, diaristas, pintores e jardineiros.

O objetivo é reunir profissionais em um catálogo público para que o morador possa encontrar serviços por tipo e localidade, consultar informações de atendimento e guardar os prestadores de interesse.

## Público-alvo

O projeto possui dois públicos principais:

- **Clientes/Visitantes:** pessoas que procuram profissionais para realizar serviços locais.
- **Prestadores de Serviço:** profissionais que desejam divulgar seus serviços e aparecer nas buscas da plataforma.

## Escopo

### Implementado nesta entrega

- Iniciar uma busca por texto ou categoria na página inicial.
- Buscar por nome, categoria, cidade ou bairro e combinar filtros de categoria, cidade, bairro e atendimento emergencial.
- Visualizar a lista de profissionais e consultar os detalhes de um prestador pelo seu ID.
- Salvar e remover prestadores dos favoritos no navegador.
- Cadastrar profissionais com validação dos dados, preenchimento de endereço pelo ViaCEP e checagem de duplicidade.

### Planejamento inicial e itens fora do escopo atual

O planejamento e o protótipo também contemplavam perfis, edição e exclusão de cadastro. As páginas `perfil-cliente.html` e `editar-perfil.html` foram mantidas como telas ilustrativas, fora da navegação do catálogo. A entrega atual tem acesso público, sem autenticação, contas de usuários, edição ou exclusão de prestadores, avaliações, verificação de documentos ou integração com WhatsApp.

## Atores do Sistema

### Cliente/Visitante

Usuário que acessa a aplicação para pesquisar, visualizar e salvar prestadores de serviço.

### Prestador de Serviço

Profissional que cadastra suas informações e serviços para aparecer nas buscas da plataforma.

## Histórias de Usuário

### Histórias implementadas

| ID | História | Critérios de aceitação |
|---|---|---|
| HU-01 | Como cliente, quero pesquisar prestadores por categoria para encontrar o profissional que preciso. | A busca da página inicial leva o texto para a listagem e consulta nome, categoria, cidade e bairro. Os atalhos de categoria abrem a listagem com a categoria selecionada. |
| HU-02 | Como cliente, quero filtrar prestadores por cidade ou bairro para encontrar profissionais próximos. | Cidade e bairro aceitam texto parcial. Os dois filtros podem ser combinados com categoria e emergência. A busca mostra um aviso quando nenhum prestador corresponde aos critérios. |
| HU-03 | Como cliente, quero visualizar os detalhes de um prestador para decidir se desejo entrar em contato. | O card abre os detalhes do prestador selecionado e exibe os dados disponíveis. Se o ID não for encontrado, a tela informa o problema. |
| HU-04 | Como cliente, quero salvar prestadores como favoritos para encontrá-los novamente depois. | O coração adiciona ou remove o prestador, a página de favoritos mostra os itens salvos e a seleção permanece após recarregar na mesma origem. |
| HU-05 | Como prestador, quero cadastrar meus dados e serviços para aparecer nas buscas. | O formulário coleta uma categoria, a UF e a opção de emergência. Um cadastro válido é gravado no JSON Server e aparece na listagem. Telefone e categoria coincidentes impedem o envio. |
| HU-06 | Como prestador, quero informar meu CEP e ter o endereço preenchido automaticamente para agilizar o cadastro. | O ViaCEP preenche logradouro, bairro, cidade e UF conforme a resposta. A tela informa CEP inexistente e permite preencher manualmente quando a consulta está indisponível. |
| HU-09 | Como usuário, quero receber mensagens claras quando preencher algum campo incorretamente. | Campos obrigatórios, telefone e CEP inválidos impedem o envio. O formulário informa erros de gravação e apresenta a confirmação após a resposta de sucesso do servidor. |

### Histórias do planejamento inicial fora desta entrega

| ID | História | Critério previsto no planejamento |
|---|---|---|
| HU-07 | Como prestador, quero editar meu cadastro para manter minhas informações atualizadas. | A alteração seria persistida e apareceria na listagem e nos detalhes. |
| HU-08 | Como prestador, quero excluir meu cadastro caso não queira mais aparecer na plataforma. | Após confirmação, o cadastro deixaria de aparecer na listagem e nos detalhes. |

## Regras de Negócio

- O cadastro exige nome, telefone com DDD, categoria principal, descrição, CEP, cidade e UF. Logradouro, bairro e a opção de emergência são opcionais.
- Nome, cidade e descrição precisam conter letras. O nome aceita números em nomes de empresas. O telefone exige um DDD brasileiro válido e rejeita números formados apenas por zeros após o DDD. Se preenchidos, bairro e logradouro precisam conter letras ou números e não aceitam marcações HTML.
- O CEP é consultado ao sair do campo. Para um CEP que já foi consultado com sucesso, o formulário preserva as correções manuais no endereço até que o CEP seja alterado.
- O formulário consulta a lista de prestadores antes de gravar. Quando o telefone, comparado apenas pelos dígitos, já existe na mesma categoria, o envio é bloqueado. Essa verificação é demonstrativa, feita no frontend, e não garante unicidade em envios simultâneos.
- Os detalhes mostram o bairro, a cidade, a UF e o telefone quando disponíveis. CEP e endereço completo ficam fora da página pública.
- O JSON Server armazena categorias e prestadores. Os favoritos são IDs guardados no `localStorage` por navegador e origem, sem sincronização entre dispositivos.
