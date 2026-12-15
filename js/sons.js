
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




function sincronizarMusica(id) {
    const musica = document.getElementById(id);

    if (!musica) return;
    
    if (sessionStorage.getItem("reiniciarMusica") === "true") {
    sessionStorage.removeItem("tempoMusica");
    sessionStorage.removeItem("reiniciarMusica");
}

    musica.volume = 0.2;
    musica.currentTime = Number(sessionStorage.getItem("tempoMusica")) || -1;

    musica.play().catch(() => {
        document.addEventListener("click", iniciarMusica, { once: true });
    });

    function iniciarMusica() {
        musica.play();
    }

    window.addEventListener("pagehide", () => {
        sessionStorage.setItem("tempoMusica", musica.currentTime);
    });
}




const musicaJogo = document.getElementById("musicaJogo");

function tocarMusicaJogo() {
    musicaJogo.volume = 0.2;

    musicaJogo.play().catch(() => {
        document.addEventListener("click", iniciarMusicaJogo, { once: true });
    });
}

function iniciarMusicaJogo() {
    musicaJogo.play();
}

window.addEventListener("load", tocarMusicaJogo);
