function tocarSomDado() {
    let audio = new Audio('../sounds/som_dado.mp3');

    audio.play().catch(error => {
        console.log("Erro ao reproduzir áudio:", error);
    });
}

function tocarSomMenu() {
    let audio = new Audio('../sounds/som_menu.mp3');

    audio.play().catch(error => {
        console.log("Erro ao reproduzir áudio:", error);
    });
}