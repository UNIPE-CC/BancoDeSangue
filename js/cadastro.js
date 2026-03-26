document.getElementById("formCadastro").addEventListener("submit", function(event){

    event.preventDefault();

    let idade = document.getElementById("idade").value;

    if(idade < 18){
        alert("Você precisa ter pelo menos 18 anos para se cadastrar como doador.");
        return;
    }

    alert("Cadastro realizado com sucesso!");

    document.getElementById("formCadastro").reset();

});