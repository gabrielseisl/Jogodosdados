function rolarDado(){

    const numerododado = document.getElementById('numerododado').value;
    const resultadodado = document.getElementById('resultadodado');
    const imagemdado = document.getElementById('imagemdado');

    const valores = [];
    const imagens = [];

    for(let i = 0; i < numerododado; i++){

        const valor = Math.floor(Math.random() * 6) + 1;

        valores.push(valor);

        imagens.push(`<img src="../dados_img/${valor}.png">`);;
    }
    resultadodado.style.color = "white";
    resultadodado.textContent = `Dado: ${valores.join(', ')}`;

    imagemdado.innerHTML = imagens.join('');
};

function PopUp() {
    const popup = document.getElementById('popup');
    popup.classList.add("open");
}
document.addEventListener("DOMContentLoaded", () => {
    const fechar = document.getElementById('fechar');
    fechar.addEventListener("click", () => {
        const popup = document.getElementById('popup');
        popup.classList.remove("open");
    });
});
