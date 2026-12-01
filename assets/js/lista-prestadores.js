var listaPrestadores = document.querySelector("#listaPrestadores");
var mensagemLista = document.querySelector("#mensagemLista");
var formularioFiltros = document.querySelector("#formFiltros");
var formularioBusca = document.querySelector("#formBusca");
var campoBusca = document.querySelector("#campoBusca");
var modeloPrestador = document.querySelector("#modeloPrestador");
var prestadoresCadastrados = [];
var apiDisponivel = false;

function mostrarMensagemLista(texto, classe) {
    mensagemLista.textContent = texto;
    mensagemLista.classList.remove("d-none", "alert-info", "alert-danger");
    mensagemLista.classList.add(classe);
}

function criarCardPrestador(prestador, aoAlterarFavorito) {
    var card = modeloPrestador.content.firstElementChild.cloneNode(true);
    var linkFoto = card.querySelector(".link-foto-prestador");
    var fonteFoto = card.querySelector(".foto-webp");
    var foto = card.querySelector("img");
    var nome = card.querySelector(".nome-prestador");
    var categoria = card.querySelector(".etiqueta");
    var local = card.querySelector(".local-prestador");
    var favorito = card.querySelector(".favorito-prestador");
    var caminhoFoto = prestador.foto || "assets/img/logo-64.webp";

    linkFoto.setAttribute("aria-label", "Ver perfil de " + prestador.nome);
    fonteFoto.srcset = caminhoFoto;

    if (caminhoFoto === "assets/img/logo-64.webp") {
        foto.src = "assets/img/logo.png";
    } else {
        foto.src = caminhoFoto.replace(".webp", ".png");
    }

    foto.alt = "Foto de " + prestador.nome;
    nome.textContent = prestador.nome || "Prestador";
    categoria.textContent = prestador.categoriaNome || prestador.categoriaId || "Serviço local";
    local.textContent = prestador.bairro || prestador.cidade || "Local não informado";
    favorito.setAttribute("aria-label", "Marcar " + prestador.nome + " como favorito");

    // O checkbox já usa o estilo de coração preenchido quando marcado.
    favorito.checked = lerFavoritos().includes(String(prestador.id));

    favorito.addEventListener("change", function () {
        atualizarFavorito(prestador.id, favorito.checked);

        if (aoAlterarFavorito) {
            aoAlterarFavorito();
        }
    });

    return card;
}

function filtrarPrestadores() {
    if (!apiDisponivel) {
        return;
    }

    var textoBusca = campoBusca.value.trim().toLocaleLowerCase("pt-BR");
    var categoriaSelecionada = document.querySelector("#filtroCategoria").value.toLocaleLowerCase("pt-BR");
    var raioSelecionado = formularioFiltros.querySelector('input[name="raio"]:checked').value;
    var somenteDocumentados = document.querySelector("#filtroDocumentado").checked;
    var atendeEmergencias = document.querySelector("#filtroEmergencia").checked;
    var notaMinima = document.querySelector("#filtroAvaliacao").checked;
    var quantidadeExibida = 0;

    listaPrestadores.innerHTML = "";

    for (var i = 0; i < prestadoresCadastrados.length; i++) {
        var prestador = prestadoresCadastrados[i];
        var textoPrestador = (prestador.nome + " " + prestador.categoriaId + " " + prestador.categoriaNome + " " + prestador.bairro + " " + prestador.cidade + " " + prestador.endereco).toLocaleLowerCase("pt-BR");
        var correspondeBusca = textoPrestador.includes(textoBusca);
        var correspondeCategoria = categoriaSelecionada === "" || prestador.categoriaId.toLocaleLowerCase("pt-BR") === categoriaSelecionada;
        var correspondeRaio = Number(prestador.distanciaKm) <= Number(raioSelecionado);
        var correspondeDocumentacao = !somenteDocumentados || prestador.documentado === true;
        var correspondeEmergencia = !atendeEmergencias || prestador.emergencia === true;
        var correspondeAvaliacao = !notaMinima || Number(prestador.avaliacao) >= 4.5;

        if (correspondeBusca && correspondeCategoria && correspondeRaio && correspondeDocumentacao && correspondeEmergencia && correspondeAvaliacao) {
            listaPrestadores.appendChild(criarCardPrestador(prestador));
            quantidadeExibida++;
        }
    }

    if (prestadoresCadastrados.length === 0) {
        mostrarMensagemLista("Nenhum prestador cadastrado.", "alert-info");
    } else if (quantidadeExibida === 0) {
        mostrarMensagemLista("Nenhum prestador encontrado.", "alert-info");
    } else {
        mensagemLista.classList.add("d-none");
    }
}

async function carregarPrestadores() {
    var idsFavoritos = lerFavoritos();

    if (listaFavoritos && idsFavoritos.length === 0) {
        exibirFavoritos();
        return;
    }

    try {
        // Busca os prestadores cadastrados na API fake.
        var resposta = await fetch("http://localhost:3000/prestadores");

        if (!resposta.ok) {
            throw new Error("Falha ao carregar prestadores.");
        }

        prestadoresCadastrados = await resposta.json();
        apiDisponivel = true;
        if (listaFavoritos) {
            exibirFavoritos();
        } else {
            filtrarPrestadores();
        }
    } catch (erro) {
        if (listaFavoritos) {
            mostrarMensagemFavoritos("Não foi possível carregar os favoritos. Verifique se o JSON Server está ligado.", "alert-danger");
            return;
        }

        listaPrestadores.innerHTML = "";
        mostrarMensagemLista("Não foi possível carregar os prestadores. Verifique se o servidor está ligado.", "alert-danger");
    }
}

if (listaPrestadores) {
    formularioBusca.addEventListener("submit", function (evento) {
        evento.preventDefault();
        filtrarPrestadores();
    });

    campoBusca.addEventListener("input", filtrarPrestadores);

    formularioFiltros.addEventListener("submit", function (evento) {
        evento.preventDefault();
        filtrarPrestadores();
    });

    formularioFiltros.addEventListener("reset", function () {
        window.setTimeout(function () {
            var filtrosRapidos = document.querySelectorAll(".filtro-chip");

            filtrosRapidos.forEach(function (filtro, indice) {
                filtro.classList.toggle("ativo", indice === 0);
            });

            filtrarPrestadores();
        }, 0);
    });

    document.querySelectorAll(".filtro-chip").forEach(function (filtro) {
        filtro.addEventListener("click", function () {
            document.querySelector("#filtroCategoria").value = filtro.dataset.categoria;

            document.querySelectorAll(".filtro-chip").forEach(function (outroFiltro) {
                outroFiltro.classList.remove("ativo");
            });

            filtro.classList.add("ativo");
            filtrarPrestadores();
        });
    });
}

carregarPrestadores();
