function cadastrar() {

                
                let senha = document.getElementById("senha").value;
                let user = document.getElementById("user").value;

                if (senha == "" || user == "") {
                    alert("preencha informações")
                    return;

                }

                senhaHash = CryptoJS.SHA512(senha).toString()

                console.log(senhaHash)
                localStorage.setItem(user, senhaHash);

                alert("Cadastro Realizado")

                 window.location .href = "login.html"

            }


let btn = document.querySelector('.fa-eye');

btn.addEventListener('click', () => {
    let inputSenha = document.querySelector('#senha');

    if (inputSenha.getAttribute('type') == 'password') {
        inputSenha.setAttribute('type', 'text');
    } else {
        inputSenha.setAttribute('type', 'password');
    }
});