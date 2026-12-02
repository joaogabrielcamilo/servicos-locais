var listaPrestadores = document.querySelector("#listaPrestadores");
var mensagemLista = document.querySelector("#mensagemLista");
var formularioFiltros = document.querySelector("#formFiltros");
var formularioBusca = document.querySelector("#formBusca");
var campoBusca = document.querySelector("#campoBusca");
var filtroCategoria = document.querySelector("#filtroCategoria");
var filtroCidade = document.querySelector("#filtroCidade");
var filtroBairro = document.querySelector("#filtroBairro");
var filtroEmergencia = document.querySelector("#filtroEmergencia");
var filtrosRapidos = document.querySelectorAll("[data-categoria]");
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
    var linksDetalhes = card.querySelectorAll('a[href="prestador.html"]');
    var enderecoDetalhes = "prestador.html?id=" + encodeURIComponent(prestador.id);
    var fonteFoto = card.querySelector(".foto-webp");
    var foto = card.querySelector("img");
    var nome = card.querySelector(".nome-prestador");
    var categoria = card.querySelector(".etiqueta");
    var local = card.querySelector(".local-prestador");
    var favorito = card.querySelector(".favorito-prestador");
    var caminhoFoto = prestador.foto || "assets/img/logo-64.webp";
    var bairro = (prestador.bairro || "").trim();
    var cidade = (prestador.cidade || "").trim();

    linksDetalhes.forEach(function (link) {
        link.href = enderecoDetalhes;
    });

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

    if (bairro && cidade) {
        local.textContent = bairro + ", " + cidade;
    } else {
        local.textContent = bairro || cidade || "Local não informado.";
    }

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
    var categoriaSelecionada = filtroCategoria.value;
    var cidadeSelecionada = filtroCidade.value.trim().toLocaleLowerCase("pt-BR");
    var bairroSelecionado = filtroBairro.value.trim().toLocaleLowerCase("pt-BR");
    var atendeEmergencias = filtroEmergencia.checked;
    var quantidadeExibida = 0;

    listaPrestadores.innerHTML = "";

    for (var i = 0; i < prestadoresCadastrados.length; i++) {
        var prestador = prestadoresCadastrados[i];
        var cidade = (prestador.cidade || "").toLocaleLowerCase("pt-BR");
        var bairro = (prestador.bairro || "").toLocaleLowerCase("pt-BR");
        var textoPrestador = [prestador.nome, prestador.categoriaId, prestador.categoriaNome, cidade, bairro].join(" ").toLocaleLowerCase("pt-BR");

        var correspondeBusca = textoPrestador.includes(textoBusca);
        var correspondeCategoria = categoriaSelecionada === "" || prestador.categoriaId === categoriaSelecionada;
        var correspondeCidade = cidade.includes(cidadeSelecionada);
        var correspondeBairro = bairro.includes(bairroSelecionado);
        var correspondeEmergencia = !atendeEmergencias || prestador.emergencia === true;

        if (correspondeBusca && correspondeCategoria && correspondeCidade && correspondeBairro && correspondeEmergencia) {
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

function destacarCategoria() {
    filtrosRapidos.forEach(function (filtro) {
        filtro.classList.toggle("ativo", filtro.dataset.categoria === filtroCategoria.value);
    });
}

if (listaPrestadores) {
    // Aproveita os parâmetros enviados pela página inicial.
    var parametros = new URLSearchParams(window.location.search);
    campoBusca.value = (parametros.get("q") || "").trim();
    filtroCategoria.value = parametros.get("categoria") || "";

    if (filtroCategoria.selectedIndex === -1) {
        filtroCategoria.value = "";
    }

    destacarCategoria();
    filtroCategoria.addEventListener("change", destacarCategoria);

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
        campoBusca.value = "";

        // Limpa os parâmetros sem recarregar a página.
        var endereco = new URL(window.location.href);
        endereco.searchParams.delete("q");
        endereco.searchParams.delete("categoria");
        window.history.replaceState(null, "", endereco);

        // Espera o formulário restaurar os valores iniciais.
        window.setTimeout(function () {
            destacarCategoria();
            filtrarPrestadores();
        }, 0);
    });

    filtrosRapidos.forEach(function (filtro) {
        filtro.addEventListener("click", function () {
            filtroCategoria.value = filtro.dataset.categoria;
            destacarCategoria();
            filtrarPrestadores();
        });
    });
}

carregarPrestadores();
