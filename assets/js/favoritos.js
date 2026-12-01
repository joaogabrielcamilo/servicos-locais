var listaFavoritos = document.querySelector("#listaFavoritos");
var mensagemFavoritos = document.querySelector("#mensagemFavoritos");
var quantidadeFavoritos = document.querySelector("#quantidadeFavoritos");
var filtrosFavoritos = document.querySelectorAll("[data-filtro-favorito]");

function salvarFavoritos(ids) {
    localStorage.setItem("favoritos", JSON.stringify(ids));
}

function lerFavoritos() {
    var dadosSalvos = localStorage.getItem("favoritos");

    if (dadosSalvos === null) {
        salvarFavoritos([]);
        return [];
    }

    var idsSalvos;

    try {
        idsSalvos = JSON.parse(dadosSalvos);
    } catch (erro) {
        return [];
    }

    if (!Array.isArray(idsSalvos)) {
        return [];
    }

    // Converte IDs numéricos em texto e evita repetições.
    var ids = [];

    for (var i = 0; i < idsSalvos.length; i++) {
        if (typeof idsSalvos[i] === "string" || typeof idsSalvos[i] === "number") {
            var id = String(idsSalvos[i]);

            if (!ids.includes(id)) {
                ids.push(id);
            }
        }
    }

    return ids;
}

function atualizarFavorito(id, marcado) {
    var ids = lerFavoritos();
    var indice = ids.indexOf(String(id));

    if (marcado && indice === -1) {
        ids.push(String(id));
    } else if (!marcado && indice !== -1) {
        ids.splice(indice, 1);
    }

    salvarFavoritos(ids);
}

function mostrarMensagemFavoritos(texto, classe) {
    mensagemFavoritos.textContent = texto;
    mensagemFavoritos.classList.remove("d-none", "alert-info", "alert-danger");
    mensagemFavoritos.classList.add(classe);
}

function exibirFavoritos() {
    var ids = lerFavoritos();
    var categoria = document.querySelector("[data-filtro-favorito].ativo").dataset.filtroFavorito;
    var totalSalvos = 0;

    listaFavoritos.innerHTML = "";
    mensagemFavoritos.classList.add("d-none");

    // Os cards usam os dados da API e os IDs salvos no navegador.
    for (var i = 0; i < prestadoresCadastrados.length; i++) {
        var prestador = prestadoresCadastrados[i];

        if (ids.includes(String(prestador.id))) {
            totalSalvos++;

            if (categoria === "" || prestador.categoriaId === categoria) {
                listaFavoritos.appendChild(criarCardPrestador(prestador, exibirFavoritos));
            }
        }
    }

    quantidadeFavoritos.textContent = totalSalvos + (totalSalvos === 1 ? " salvo" : " salvos");

    if (totalSalvos === 0) {
        mostrarMensagemFavoritos("Você ainda não possui prestadores favoritos.", "alert-info");
    } else if (listaFavoritos.children.length === 0) {
        mostrarMensagemFavoritos("Nenhum prestador favorito nesta categoria.", "alert-info");
    }
}

filtrosFavoritos.forEach(function (filtro) {
    filtro.addEventListener("click", function () {
        document.querySelector("[data-filtro-favorito].ativo").classList.remove("ativo");
        filtro.classList.add("ativo");

        if (apiDisponivel) {
            exibirFavoritos();
        }
    });
});
