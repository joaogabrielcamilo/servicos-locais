// Mostra mensagens próprias nos campos inválidos.
var formularioCadastro = document.querySelector("#formCadastro");
var mensagemCadastro = document.querySelector("#mensagemCadastro");

function definirMensagemDeErro(campo, conteudoVazio, conteudoCurto) {
    var mensagem = "";

    if (campo.validity.customError) {
        mensagem = campo.validationMessage;
    } else if (campo.validity.valueMissing || conteudoVazio) {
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
    } else if (campo.validity.tooShort || conteudoCurto) {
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
            if (campo.id !== "cepCadastro") {
                campo.setCustomValidity("");
                campo.classList.remove("is-invalid");
            }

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
            if (campo.id !== "cepCadastro") {
                campo.setCustomValidity("");
                campo.classList.remove("is-invalid");
            }
        });
    });
});

function mostrarErroCadastro(texto) {
    mensagemCadastro.textContent = texto;
    mensagemCadastro.classList.remove("d-none", "alert-success");
    mensagemCadastro.classList.add("alert-danger");
}

// Códigos de área brasileiros, agrupados por dezena.
var dddsValidos = (
    "11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 " +
    "41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 " +
    "71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99"
).split(" ");

function validarCamposCadastro(campos, telefone) {
    var letra = /\p{L}/u;
    var nome = campos.nome.value.trim();
    var cidade = campos.cidade.value.trim();
    var descricao = campos.descricao.value.trim();

    if (nome.length < campos.nome.minLength) {
        definirMensagemDeErro(campos.nome, nome === "", true);
    } else if (!letra.test(nome) || !/^[\p{L}\p{M}0-9 .&'’-]+$/u.test(nome)) {
        campos.nome.setCustomValidity("Informe um nome com pelo menos uma letra e use apenas caracteres próprios de nomes.");
    }

    if (!dddsValidos.includes(telefone.slice(0, 2))) {
        campos.telefone.setCustomValidity("Informe um DDD brasileiro válido.");
    } else if (/^0+$/.test(telefone.slice(2))) {
        campos.telefone.setCustomValidity("O número após o DDD não pode conter apenas zeros.");
    }

    if (!letra.test(cidade) || !/^[\p{L}\p{M} '’-]+$/u.test(cidade)) {
        campos.cidade.setCustomValidity("Informe o nome da cidade com letras, espaços, hífens ou apóstrofos.");
    }

    if (!letra.test(descricao)) {
        campos.descricao.setCustomValidity("Descreva o serviço usando pelo menos uma letra.");
    }

    [campos.bairro, campos.logradouro].forEach(function (campo) {
        var texto = campo.value.trim();

        if (texto !== "" && (/[<>]/.test(texto) || !/[\p{L}\p{N}]/u.test(texto))) {
            campo.setCustomValidity("Use letras ou números neste campo e remova as marcações HTML.");
        }
    });
}

if (formularioCadastro && mensagemCadastro) {
    formularioCadastro.addEventListener("submit", async function (evento) {
        evento.preventDefault();
        var botaoCadastro = formularioCadastro.querySelector('button[type="submit"]');

        if (botaoCadastro.disabled) {
            return;
        }

        var telefone = formularioCadastro.elements.telefone.value.replace(/\D/g, "");
        validarCamposCadastro(formularioCadastro.elements, telefone);

        if (!formularioCadastro.checkValidity()) {
            formularioCadastro.reportValidity();
            return;
        }

        var descricaoCadastro = formularioCadastro.querySelector('[name="descricao"]');
        var campoLogradouro = formularioCadastro.querySelector('[name="logradouro"]');
        var campoBairro = formularioCadastro.querySelector('[name="bairro"]');
        var estado = formularioCadastro.elements.estado.value;
        var categoria = formularioCadastro.querySelector('input[name="categoria"]:checked').value;
        var endereco = campoLogradouro.value.trim();

        if (campoBairro.value.trim() !== "") {
            if (endereco !== "") {
                endereco += ", ";
            }

            endereco += campoBairro.value.trim();
        }

        if (estado !== "") {
            if (endereco !== "") {
                endereco += ", ";
            }

            endereco += estado;
        }

        // Cria o objeto com os dados preenchidos no formulário.
        var prestador = {
            nome: formularioCadastro.elements.nome.value.trim(),
            categoriaId: categoria,
            categoriaNome: categoria,
            telefone: formularioCadastro.elements.telefone.value,
            cidade: formularioCadastro.elements.cidade.value.trim(),
            estado: estado,
            cep: formularioCadastro.elements.cep.value,
            endereco: endereco,
            bairro: campoBairro.value.trim(),
            descricao: descricaoCadastro.value.trim(),
            foto: "assets/img/logo-64.webp",
            emergencia: formularioCadastro.elements.emergencia.checked
        };

        botaoCadastro.disabled = true;
        mensagemCadastro.classList.add("d-none");

        var urlPrestadores = "http://localhost:3000/prestadores";
        var mensagemErro = "Não foi possível verificar cadastros existentes. Verifique se o JSON Server está ligado.";

        try {
            var respostaConsulta = await fetch(urlPrestadores);

            if (!respostaConsulta.ok) {
                throw new Error("Falha ao consultar prestadores.");
            }

            var prestadores = await respostaConsulta.json();

            if (!Array.isArray(prestadores)) {
                throw new Error("Resposta inválida ao consultar prestadores.");
            }

            // Compara os telefones usando apenas os dígitos.
            for (var i = 0; i < prestadores.length; i++) {
                var cadastrado = prestadores[i];
                var telefoneCadastrado = String(cadastrado.telefone || "").replace(/\D/g, "");

                if (telefoneCadastrado === telefone && cadastrado.categoriaId === prestador.categoriaId) {
                    mostrarErroCadastro("Já existe um prestador cadastrado com este telefone e esta categoria.");
                    return;
                }
            }

            // Envia os dados após verificar se o cadastro já existe.
            mensagemErro = "Não foi possível realizar o cadastro. Verifique se o servidor está ligado.";
            var resposta = await fetch(urlPrestadores, {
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
            mostrarErroCadastro(mensagemErro);
        } finally {
            botaoCadastro.disabled = false;
        }
    });
}
