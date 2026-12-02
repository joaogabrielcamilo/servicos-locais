var detalhesPrestador = document.querySelector("#detalhesPrestador");
var mensagemDetalhes = document.querySelector("#mensagemDetalhes");
var favoritoDetalhes = document.querySelector("#favoritoDetalhes");

function mostrarErroDetalhes(texto) {
    mensagemDetalhes.textContent = texto;
    mensagemDetalhes.classList.replace("alert-info", "alert-danger");
}

function exibirDetalhesPrestador(prestador) {
    var foto = document.querySelector("#fotoPrestador");
    var fotoWebp = document.querySelector("#fotoPrestadorWebp");
    var caminhoFoto = prestador.foto || "assets/img/logo-64.webp";
    var nome = prestador.nome || "";
    var categoria = prestador.categoriaNome || prestador.categoriaId || "";
    var telefone = prestador.telefone || "";
    var descricao = prestador.descricao || "";
    var local = [prestador.bairro, prestador.cidade, prestador.estado].filter(Boolean).join(", ");

    fotoWebp.srcset = caminhoFoto;

    if (caminhoFoto === "assets/img/logo-64.webp") {
        foto.src = "assets/img/logo.png";
    } else {
        foto.src = caminhoFoto.replace(/\.webp$/, ".png");
    }

    if (nome) {
        foto.alt = "Foto de " + nome;
    }

    document.querySelector("#nomePrestador").textContent = nome;
    document.querySelector("#especialidadePrestador").textContent = categoria;
    document.querySelector("#telefonePrestador").textContent = telefone;
    document.querySelector("#descricaoPrestador").textContent = descricao;
    document.querySelector("#regiaoPrestador").textContent = local;

    document.querySelector("#contatoPrestador").classList.toggle("d-none", !telefone);
    document.querySelector("#apresentacaoPrestador").classList.toggle("d-none", !descricao);
    document.querySelector("#localizacaoPrestador").classList.toggle("d-none", !local);
    document.querySelector("#emergenciaPrestador").classList.toggle("d-none", prestador.emergencia !== true);

    // Usa a mesma lista de favoritos das outras páginas.
    var id = String(prestador.id);
    favoritoDetalhes.checked = lerFavoritos().includes(id);
    favoritoDetalhes.addEventListener("change", function () {
        atualizarFavorito(id, favoritoDetalhes.checked);
    });
    favoritoDetalhes.disabled = false;

    mensagemDetalhes.classList.add("d-none");
    detalhesPrestador.hidden = false;
}

async function carregarDetalhesPrestador() {
    var parametros = new URLSearchParams(window.location.search);
    var id = parametros.get("id");

    if (!id || id.trim() === "") {
        mostrarErroDetalhes("Prestador não informado.");
        return;
    }

    try {
        var resposta = await fetch("http://localhost:3000/prestadores/" + encodeURIComponent(id));

        if (resposta.status === 404) {
            mostrarErroDetalhes("Prestador não encontrado.");
            return;
        }

        if (!resposta.ok) {
            throw new Error("Falha ao consultar prestador.");
        }

        var prestador = await resposta.json();
        exibirDetalhesPrestador(prestador);
    } catch (erro) {
        mostrarErroDetalhes("Não foi possível carregar os dados do prestador. Verifique se o servidor está ligado.");
    }
}

carregarDetalhesPrestador();
