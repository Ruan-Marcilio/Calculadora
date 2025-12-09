document.querySelectorAll('form span').forEach(item => {
    item.addEventListener('click', (e) => {
        addVal(item.innerHTML);
    })
});

function addVal(valor) {
    if (valor == 'CE') {
        document.calculadora.expressao.value = '';
    }
    else if (valor == '=') {
        let conta = document.calculadora.expressao.value;
        let result = document.calculadora.expressao.value = eval(document.calculadora.expressao.value.replaceAll(',','.')).toString().replaceAll('.',',');
        Historico(conta + " = " + result);
    }
    else {
        document.calculadora.expressao.value += valor;
    }
}

function Historico(texto) {
    const Hist = document.getElementById("historico");
    const item = document.createElement("li");
    item.textContent = texto;
    Hist.appendChild(item);
}
