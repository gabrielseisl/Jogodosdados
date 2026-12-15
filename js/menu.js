function PopUp() {
    
    const popup = document.getElementById('popup');
    popup.classList.add("open");
    tocarSomMenu();
}
document.addEventListener("DOMContentLoaded", () => {
    const fechar = document.getElementById('fechar');
    fechar.addEventListener("click", () => {
        const popup = document.getElementById('popup');
        popup.classList.remove("open");
         
    });
});
window.addEventListener("load", () => {
    sincronizarMusica("musicaLobby");
});

