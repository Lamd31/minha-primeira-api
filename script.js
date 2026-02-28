const input = document.querySelector("#digitarCep");
const botaoBuscar = document.querySelector("#botaoCep");
const resultado = document.querySelector("#resultado");


botaoBuscar.addEventListener("click", ()=> buscarCep());



function buscarCep(){
    fetch(`https://cep.awesomeapi.com.br/json/${input.value}`)
        .then(resposta => resposta.json())
        .then (dados => {
            let encontrarCep = input.value
            if(encontrarCep = dados)
               exibirCep(encontrarCep);
            else{
                resultado.innerHTML = "Digite um CEP válido!"
            }
         
        })
        .catch(()=>{
            resultado.innerHTML = "CEP não encontrado!"
        })
}

function exibirCep (dados){
    resultado.innerHTML=`<p><strong></strong><br> CEP: ${dados.cep}<br>
    Endereço: ${dados.address}<br>
    Cidade: ${dados.city}<br>
    Estado: ${dados.state}</p>`
} 