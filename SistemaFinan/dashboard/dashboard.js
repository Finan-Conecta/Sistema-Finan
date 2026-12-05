// ELEMENTOS DO MODAL DE SAÍDA

const botaoSair = document.getElementById("button-sair");
const modalSair = document.getElementById("modal-sair");
const botaoCancelarSair = document.getElementById("cancelar-sair");
const botaoConfirmarSair = document.getElementById("confirmar-sair");

// ABRIR MODAL DE SAÍDA

botaoSair.addEventListener("click", function () {

    modalSair.classList.add("ativo");

});


// CANCELAR SAÍDA

botaoCancelarSair.addEventListener("click", function () {

    modalSair.classList.remove("ativo");

});


// CONFIRMAR SAÍDA

botaoConfirmarSair.addEventListener("click", function () {

    window.location.href = "/Sistema-Finan/SistemaFinan/acesso-inicial/acesso-inicial.html";

});