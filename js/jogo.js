
function rolarDado(){

    const numerododado = document.getElementById('numerododado').value;
    const resultadodado = document.getElementById('resultadodado');
    const imagemdado = document.getElementById('imagemdado');

    const valores = [];
    const imagens = [];

    const quantidade = Number(numerododado);

    if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 100000) {
        alert("Número muito alto");
        return;
    }

    tocarSomDado();

    for(let i = 0; i < quantidade; i++){
        const valor = Math.floor(Math.random() * 6) + 1;
        valores.push(valor);
        imagens.push(`<img src="../dados_img/${valor}.png">`);
    }
    resultadodado.style.color = "white";
    resultadodado.textContent = `Dado: ${valores.join(', ')}`;
    imagemdado.innerHTML = imagens.join('');
    let resultados = sessionStorage.getItem("resultados") || "";
    resultados += valores.join(', ') + " | ";
    sessionStorage.setItem("resultados", resultados);

};


function historico(){
    let resultados = sessionStorage.getItem("resultados") || "";
    document.getElementById("mensagem").textContent = "Dados: " + resultados;
};


window.onload = function(){
    sessionStorage.removeItem("resultados");
    document.getElementById("mensagem").textContent = "";
};
