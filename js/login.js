 function logar() {

            let senha = document.getElementById("senha").value.trim();
            let user = document.getElementById("user").value.trim();

            let senhaHash = CryptoJS.SHA512(senha).toString();

            let senhaCadastrada = localStorage.getItem(user);

            if (senhaCadastrada === null || senhaCadastrada !== senhaHash) {
                alert("Sua senha ou usuário está incorreto");
                return;
            }

            localStorage.setItem("logado", user);

            window.location.href = "index.html";
        }

        let btn = document.querySelector('.fa-eye')

btn.addEventListener('click', ()=>{
  let inputSenha = document.querySelector('#senha')
  
  if(inputSenha.getAttribute('type') == 'password'){
    inputSenha.setAttribute('type', 'text')
  } else {
    inputSenha.setAttribute('type', 'password')
  }
})