const Inpt1 = document.getElementById('Inpt1');
const Inpt2 = document.getElementById('Inpt2');
const Inpt3 = document.getElementById('Inpt3');
const Resultado = document.getElementById('Resultado');
const ArrayTela = document.getElementById('Array');
const ArrayJS = [];

function Somar(a, b) {
    return a + b;
}

function Subtrair(a, b) {
    return a - b;
}

function Multiplicar (a, b) { 
    return a * b;
}

function Dividir(a, b) {
    if (b === 0) {
        return "Erro: Divisão por zero!";
    }
    return a / b;
};

function FazerOperacao(a, b, Callback) {
    if (isNaN(a) || isNaN(b)) {
        return "Por favor, insira dois números válidos.";
    }
    return Callback(a, b);
}

function AtualizaArrayTela() {
    if (ArrayJS.length == 0) {
        ArrayTela.textContent = "[vazio]";
    } else {
        ArrayTela.textContent = `[${ArrayJS.join(', ')}]`;
    }
}

AtualizaArrayTela();

function FiltraPares (Array) {
    return Array.filter(num => num % 2 === 0);
};

function CalculaMedia(Array) {
    if (Array.length == 0) {
        return "Array vazio.";
    }
    let SomaTotal = 0;
    for (let i = 0; i < Array.length; i++) {
        SomaTotal += Array[i];
    }
    return (SomaTotal / Array.length).toFixed(2);
}

document.getElementById('BtnSomar').addEventListener('click', function() {
    const a = parseFloat(Inpt1.value);
    const b = parseFloat(Inpt2.value);
    const resultado = FazerOperacao(a, b, Somar);
    Resultado.textContent = `Soma: ${resultado}`;
});

document.getElementById('BtnSubtrair').addEventListener('click', function() {
    const a = parseFloat(Inpt1.value);
    const b = parseFloat(Inpt2.value);
    const resultado = FazerOperacao(a, b, Subtrair);
    Resultado.textContent = `Subtração: ${resultado}`;
});

document.getElementById('BtnMultiplicar').addEventListener('click', function() {
    const a = parseFloat(Inpt1.value);
    const b = parseFloat(Inpt2.value);
    const resultado = FazerOperacao(a, b, Multiplicar);
    Resultado.textContent = `Multiplicação: ${resultado}`;
});

document.getElementById('BtnDividir').addEventListener('click', function() {
    const a = parseFloat(Inpt1.value);
    const b = parseFloat(Inpt2.value);
    const resultado = FazerOperacao(a, b, Dividir);
    Resultado.textContent = `Divisão: ${resultado}`;
});

document.getElementById('BtnAdicionar').addEventListener('click', function() {
    const novoNumero = parseFloat(Inpt3.value);
    
    if (isNaN(novoNumero)) {
        Resultado.textContent = "Por favor, insira um número válido para adicionar ao array.";
    } else {
        ArrayJS.push(novoNumero);
        AtualizaArrayTela();
        Inpt3.value = "";
        Resultado.textContent = `Número ${novoNumero} adicionado ao array.`;
    }
    Inpt3.focus();
});

document.getElementById('BtnFiltrarPares').addEventListener('click', function() {
    const Pares = FiltraPares(ArrayJS);
    Resultado.textContent = `Números pares do array:\n[${Pares.join(', ')}]`;
});

document.getElementById('BtnCalcularMedia').addEventListener('click', function() {
    const Media = CalculaMedia(ArrayJS);
    Resultado.textContent = `Média dos números do array:\n${Media}`;
});
