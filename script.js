console.log(document.querySelector(".proximo"))

// é um objeto pronto javascript

//todo objeto tem métodos

// o método é uma função

//função é uma ação



//TIPOS DE DADOS EM JAVASCRIPT
//1-> String = texto
//2-> Number = numero
//3 -> Array = grupo de elementos



//Sempre mapear os elementos que serão utilizados

document.querySelector(".proximo")

//Eventos -> clique, passar o mouse

//Variavel -> caixinha onde armazenamos algo

//Array -> agrupamento de elementos

//Condicional -> serve para criarmos uma condição na nossa função (if)

let botaoProximo = document.querySelector(".proximo")
let listaImagens = document.querySelectorAll("img")
let botaoAnterior = document.querySelector(".anterior")
let contador = 0

console.log(document.querySelector("img.ativo").classList)

console.log(listaImagens[0])

botaoProximo.onclick = function passarSlide(){
    document.querySelector("img.ativo").classList.remove("ativo")

    if(contador < 2){
         contador = contador + 1 
    } else{
        contador = 0
    }

    console.log(contador)

    listaImagens[contador].classList.add("ativo")
}

botaoAnterior.onclick = function voltarSlide(){
    document.querySelector("img.ativo").classList.remove("ativo")

    if(contador > 0){
        contador = contador - 1
    }else{
        contador = 2
    }

    listaImagens[contador].classList.add("ativo")

    
}