var campoCep = document.querySelector("#cepCadastro");
var campoLogradouro = document.querySelector("#logradouroCadastro");
var campoBairro = document.querySelector("#bairroCadastro");
var campoCidade = document.querySelector("#cidadeCadastro");
var campoEstado = document.querySelector("#estadoCadastro");
var mensagemViaCep = document.querySelector("#mensagemViaCep");
var mensagemSucessoCadastro = document.querySelector("#mensagemCadastro");
var cepAnterior = campoCep.value.replace(/\D/g, "");
var ultimoCepConsultado = "";
var versaoConsultaCep = 0;
var mensagemCepInexistente = "CEP não encontrado. Confira o número informado.";
var mensagemConsultaCep = "Aguarde a consulta do CEP.";

function limparValidacaoEndereco() {
    [campoLogradouro, campoBairro, campoCidade, campoEstado].forEach(function (campo) {
        campo.setCustomValidity("");
        campo.classList.remove("is-invalid");
    });
}

function limparEndereco() {
    campoLogradouro.value = "";
    campoBairro.value = "";
    campoCidade.value = "";
    campoEstado.value = "";
}

function esconderMensagemViaCep() {
    mensagemViaCep.classList.add("d-none");
    mensagemViaCep.classList.remove("alert-danger", "alert-success");
}

function mostrarMensagemViaCep(texto, classe) {
    mensagemViaCep.textContent = texto;
    mensagemViaCep.classList.remove("d-none", "alert-danger", "alert-success");
    mensagemViaCep.classList.add(classe);
}

// Limpa o endereço anterior quando o CEP muda.
campoCep.addEventListener("input", function () {
    var cepAtual = campoCep.value.replace(/\D/g, "");

    if (cepAtual === cepAnterior) {
        if (campoCep.validationMessage !== mensagemConsultaCep && campoCep.validationMessage !== mensagemCepInexistente) {
            campoCep.setCustomValidity("");
            campoCep.classList.remove("is-invalid");
        }
        return;
    }

    cepAnterior = cepAtual;
    ultimoCepConsultado = "";
    versaoConsultaCep++;
    limparEndereco();
    esconderMensagemViaCep();
    campoCep.setCustomValidity("");
    campoCep.classList.remove("is-invalid");
    limparValidacaoEndereco();
});

// Consulta o endereço quando o usuário sai do campo CEP.
campoCep.addEventListener("blur", async function () {
    var cepConsultado = campoCep.value.replace(/\D/g, "");

    if (cepConsultado !== "" && cepConsultado === ultimoCepConsultado) {
        return;
    }

    // Permite consultar novamente um CEP que a API não encontrou.
    if (campoCep.validationMessage === mensagemCepInexistente) {
        campoCep.setCustomValidity("");
    }

    // A validação existente impede consultas com CEP incompleto ou inválido.
    if (!campoCep.reportValidity()) {
        if (!campoCep.validity.customError) {
            esconderMensagemViaCep();
        }
        return;
    }

    if (cepConsultado.length !== 8) {
        return;
    }

    esconderMensagemViaCep();
    mensagemSucessoCadastro.classList.add("d-none");
    campoCep.setCustomValidity(mensagemConsultaCep);
    var consultaAtual = ++versaoConsultaCep;

    try {
        // Consulta o endereço na API ViaCEP.
        var resposta = await fetch("https://viacep.com.br/ws/" + cepConsultado + "/json/", {
            method: "GET"
        });

        if (consultaAtual !== versaoConsultaCep || campoCep.value.replace(/\D/g, "") !== cepConsultado) {
            return;
        }

        if (!resposta.ok) {
            throw new Error("Falha na consulta do CEP.");
        }

        var endereco = await resposta.json();

        if (consultaAtual !== versaoConsultaCep || campoCep.value.replace(/\D/g, "") !== cepConsultado) {
            return;
        }

        if (endereco.erro) {
            campoCep.setCustomValidity(mensagemCepInexistente);
            mostrarMensagemViaCep(mensagemCepInexistente, "alert-danger");
            return;
        }

        ultimoCepConsultado = cepConsultado;

        // Preenche os campos com os dados recebidos.
        campoCep.setCustomValidity("");
        campoCep.classList.remove("is-invalid");
        limparValidacaoEndereco();
        campoLogradouro.value = endereco.logradouro || "";
        campoBairro.value = endereco.bairro || "";
        campoCidade.value = endereco.localidade || "";
        campoEstado.value = endereco.uf || "";

        mostrarMensagemViaCep("Endereço encontrado. Confira os dados.", "alert-success");
    } catch (erro) {
        if (consultaAtual !== versaoConsultaCep || campoCep.value.replace(/\D/g, "") !== cepConsultado) {
            return;
        }

        campoCep.setCustomValidity("");
        campoCep.classList.remove("is-invalid");
        mostrarMensagemViaCep("Não foi possível consultar o CEP. Preencha o endereço manualmente.", "alert-danger");
    }
});

// Remove o aviso do ViaCEP quando o formulário foi validado.
formularioCadastro.addEventListener("submit", function () {
    esconderMensagemViaCep();
});

formularioCadastro.addEventListener("reset", function () {
    cepAnterior = "";
    ultimoCepConsultado = "";
    versaoConsultaCep++;
    campoCep.setCustomValidity("");
    campoCep.classList.remove("is-invalid");
    esconderMensagemViaCep();
});
