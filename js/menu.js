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
