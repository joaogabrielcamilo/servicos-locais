var campoCep = document.querySelector("#cepCadastro");
var campoLogradouro = document.querySelector("#logradouroCadastro");
var campoBairro = document.querySelector("#bairroCadastro");
var campoCidade = document.querySelector("#cidadeCadastro");
var campoEstado = document.querySelector("#estadoCadastro");
var mensagemViaCep = document.querySelector("#mensagemViaCep");
var mensagemSucessoCadastro = document.querySelector("#mensagemCadastro");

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
    limparEndereco();
    esconderMensagemViaCep();
    campoCep.setCustomValidity("");
    campoCidade.setCustomValidity("");
    campoEstado.setCustomValidity("");
    campoCep.classList.remove("is-invalid");
    campoCidade.classList.remove("is-invalid");
    campoEstado.classList.remove("is-invalid");
});

// Consulta o endereço quando o usuário sai do campo CEP.
campoCep.addEventListener("blur", async function () {
    var cepConsultado = campoCep.value.replace("-", "");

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
    campoCep.setCustomValidity("Aguarde a consulta do CEP.");

    try {
        // Consulta o endereço na API ViaCEP.
        var resposta = await fetch("https://viacep.com.br/ws/" + cepConsultado + "/json/", {
            method: "GET"
        });

        if (campoCep.value.replace("-", "") !== cepConsultado) {
            return;
        }

        if (!resposta.ok) {
            throw new Error("Falha na consulta do CEP.");
        }

        var endereco = await resposta.json();

        if (campoCep.value.replace("-", "") !== cepConsultado) {
            return;
        }

        if (endereco.erro) {
            campoCep.setCustomValidity("CEP não encontrado. Confira o número informado.");
            mostrarMensagemViaCep("CEP não encontrado. Confira o número informado.", "alert-danger");
            return;
        }

        // Preenche os campos com os dados recebidos.
        campoCep.setCustomValidity("");
        campoCidade.setCustomValidity("");
        campoEstado.setCustomValidity("");
        campoCep.classList.remove("is-invalid");
        campoCidade.classList.remove("is-invalid");
        campoEstado.classList.remove("is-invalid");
        campoLogradouro.value = endereco.logradouro || "";
        campoBairro.value = endereco.bairro || "";
        campoCidade.value = endereco.localidade || "";
        campoEstado.value = endereco.uf || "";

        mostrarMensagemViaCep("Endereço encontrado. Confira os dados.", "alert-success");
    } catch (erro) {
        if (campoCep.value.replace("-", "") !== cepConsultado) {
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
