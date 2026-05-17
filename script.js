let tela = document.getElementById('tela');
let operacaoAtual = '';
let numeroAnterior = '';
let operador = '';

function adicionarnumero(numero) {
operacaoAtual += numero;
tela.value = operacaoAtual;

}

function operacao(op) {
if (operacaoAtual === '') return;
if (numeroAnterior ==='') {
numeroAnterior = operacaoAtual;
} else {
    calcularparcial();
}
operador = op;
operacaoAtual = '';

}

function calcular() {
if (operador === '' || operacaoAtual === '' ) return;

let num1 = parseFloat(numeroAnterior);
let num2 = parseFloat(operacaoAtual);
let resultado = 0;

if (operador ==='+') resultado = num1 + num2;
if (operador ==='-') resultado = num1 - num2;
if (operador ==='*') resultado = num1 * num2;
if (operador ==='/') resultado = num1 / num2;

tela.value = resultado;
operacaoAtual = resultado;
numeroAnterior = '';
operador = '';

}

function calcularparcial() {
let num1 = parseFloat(numeroAnterior);
let num2 = parseFloat(operacaoAtual);
let resultado = 0;

if (operador ==='+') resultado = num1 + num2;
if(operador ==='-') resultado = num1 - num2;
if(operador ==='*') resultado = num1 * num2;
if (operador ==='/') resultado = num1 / num2;

operacaoAtual = resultado;
numeroAnterior = resultado;
operador = '';

}

function limpar() {
tela.value = '';
operacaoAtual = '';
numeroAnterior ='';
operador = '';
}