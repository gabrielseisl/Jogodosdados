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


