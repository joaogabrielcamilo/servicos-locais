// Mostra mensagens próprias nos campos inválidos.
var formularioCadastro = document.querySelector("#formCadastro");
var mensagemCadastro = document.querySelector("#mensagemCadastro");

function definirMensagemDeErro(campo) {
    var mensagem = "";

    if (campo.validity.customError) {
        mensagem = campo.validationMessage;
    } else if (campo.validity.valueMissing) {
        if (campo.name === "categoria") {
            mensagem = "Selecione uma categoria.";
        } else if (campo.id === "nomeCadastro" || campo.id === "nomeEdicao" || campo.id === "nomeCliente") {
            mensagem = "Informe seu nome ou o nome da empresa.";
        } else if (campo.classList.contains("telefone-br")) {
            mensagem = "Informe um telefone válido com DDD.";
        } else if (campo.classList.contains("cep-br")) {
            mensagem = "Informe um CEP com 8 números.";
        } else {
            mensagem = "Preencha os campos obrigatórios.";
        }
    } else if (campo.validity.tooShort) {
        if (campo.id === "nomeCadastro" || campo.id === "nomeEdicao" || campo.id === "nomeCliente") {
            mensagem = "Informe um nome com pelo menos 3 caracteres.";
        } else if (campo.classList.contains("telefone-br")) {
            mensagem = "Informe um telefone válido com DDD.";
        } else if (campo.classList.contains("cep-br")) {
            mensagem = "Informe um CEP com 8 números.";
        }
    } else if (campo.validity.patternMismatch) {
        if (campo.classList.contains("telefone-br")) {
            mensagem = "Informe um telefone válido com DDD.";
        } else if (campo.classList.contains("cep-br")) {
            mensagem = "Informe um CEP com 8 números.";
        }
    } else if (campo.validity.typeMismatch) {
        mensagem = "Confira o formato informado.";
    }

    campo.setCustomValidity(mensagem);
    campo.classList.add("is-invalid");
}

// Aplica a máscara fixa ou a de celular sem limitar o 11º dígito.
function aplicarMascaraTelefone(campo, quantidadeDigitos) {
    var mascara = "(00) 0000-0000";

    if (quantidadeDigitos > 10) {
        mascara = "(00) 00000-0000";
    }

    $(campo).mask(mascara);
    campo.maxLength = 15;
    campo.setAttribute("data-mascara-telefone", mascara);
}

// Ajusta a máscara antes de o plugin formatar cada nova digitação.
document.addEventListener("input", function (evento) {
    var campo = evento.target;

    if (!campo.classList.contains("telefone-br")) {
        return;
    }

    var quantidadeDigitos = campo.value.replace(/\D/g, "").length;
    var mascaraAtual = campo.getAttribute("data-mascara-telefone");
    var proximaMascara = "(00) 0000-0000";

    if (quantidadeDigitos > 10) {
        proximaMascara = "(00) 00000-0000";
    }

    if (mascaraAtual !== proximaMascara) {
        aplicarMascaraTelefone(campo, quantidadeDigitos);
    }
}, true);

$(document).ready(function () {
    // Aplica a máscara inicial nos telefones desta página.
    $(".telefone-br").each(function () {
        var quantidadeDigitos = this.value.replace(/\D/g, "").length;
        aplicarMascaraTelefone(this, quantidadeDigitos);
    });

    // Aplica a máscara do CEP somente no cadastro.
    $(".cep-br").mask("00000-000");

    // Atualiza os contadores da descrição enquanto o usuário digita.
    $("#descricaoCadastro").on("input", function () {
        $("#contagemCadastro").text(this.value.length + "/160");
    });

    $("#descricaoEdicao").on("input", function () {
        $("#contagemEdicao").text(this.value.length + "/160");
    });

    $("#descricaoCadastro").trigger("input");
    $("#descricaoEdicao").trigger("input");
});

var formularios = document.querySelectorAll("form");

formularios.forEach(function (formulario) {
    var campos = formulario.querySelectorAll("input, textarea, select");

    campos.forEach(function (campo) {
        campo.addEventListener("invalid", function () {
            definirMensagemDeErro(campo);
        });

        campo.addEventListener("input", function () {
            campo.setCustomValidity("");
            campo.classList.remove("is-invalid");

            if (campo.name === "categoria") {
                var categorias = formulario.querySelectorAll('input[name="categoria"]');

                categorias.forEach(function (categoria) {
                    categoria.setCustomValidity("");
                    categoria.classList.remove("is-invalid");
                });
            }

            if (mensagemCadastro) {
                mensagemCadastro.classList.add("d-none");
            }
        });

        campo.addEventListener("change", function () {
            campo.setCustomValidity("");
            campo.classList.remove("is-invalid");
        });
    });
});

if (formularioCadastro && mensagemCadastro) {
    formularioCadastro.addEventListener("submit", async function (evento) {
        evento.preventDefault();
        var botaoCadastro = formularioCadastro.querySelector('button[type="submit"]');

        if (botaoCadastro.disabled) {
            return;
        }

        if (!formularioCadastro.checkValidity()) {
            formularioCadastro.reportValidity();
            return;
        }

        var descricaoCadastro = formularioCadastro.querySelector('[name="descricao"]');
        var campoLogradouro = formularioCadastro.querySelector('[name="logradouro"]');
        var campoBairro = formularioCadastro.querySelector('[name="bairro"]');
        var campoEstado = formularioCadastro.querySelector('[name="estado"]');
        var endereco = campoLogradouro.value.trim();

        if (campoBairro.value.trim() !== "") {
            if (endereco !== "") {
                endereco += ", ";
            }

            endereco += campoBairro.value.trim();
        }

        if (campoEstado.value.trim() !== "") {
            if (endereco !== "") {
                endereco += ", ";
            }

            endereco += campoEstado.value.trim();
        }

        // Cria o objeto com os dados preenchidos no formulário.
        var prestador = {
            nome: formularioCadastro.elements.nome.value.trim(),
            categoriaId: formularioCadastro.querySelector('input[name="categoria"]:checked').value,
            categoriaNome: formularioCadastro.querySelector('input[name="categoria"]:checked').value,
            telefone: formularioCadastro.elements.telefone.value,
            cidade: formularioCadastro.elements.cidade.value.trim(),
            cep: formularioCadastro.elements.cep.value,
            endereco: endereco,
            bairro: campoBairro.value.trim(),
            descricao: descricaoCadastro.value.trim(),
            foto: "assets/img/logo-64.webp",
            distanciaKm: 5,
            documentado: false,
            emergencia: false,
            avaliacao: 0
        };

        botaoCadastro.disabled = true;

        try {
            // Envia os dados para a API fake.
            var resposta = await fetch("http://localhost:3000/prestadores", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(prestador)
            });

            if (!resposta.ok) {
                throw new Error("Falha ao cadastrar prestador.");
            }

            mensagemCadastro.textContent = "Prestador cadastrado com sucesso!";
            mensagemCadastro.classList.remove("d-none", "alert-danger");
            mensagemCadastro.classList.add("alert-success");
            formularioCadastro.reset();
            document.querySelector("#contagemCadastro").textContent = "0/160";
        } catch (erro) {
            mensagemCadastro.textContent = "Não foi possível realizar o cadastro. Verifique se o servidor está ligado.";
            mensagemCadastro.classList.remove("d-none", "alert-success");
            mensagemCadastro.classList.add("alert-danger");
        } finally {
            botaoCadastro.disabled = false;
        }
    });
}
