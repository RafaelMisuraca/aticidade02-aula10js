// const titulo = document.getElementById("titulo")
// titulo.innerText = "Meu Querido DOM."

const resultado = document.getElementById("resultado")

const inputNumber = document.getElementById("inputnumber")
let valor = inputNumber.value

// let numero1 = Number(prompt("Insira um número"))



function verificacaoNumero(a){
    let a = valor
    let verificacao = a % 2
    if (verificacao == 0) {
        resultado.innerText `O número ${a} é PAR.`
    } else if (verificacao != 0){
        return  `O número ${a} é IMPAR.`
    } else {
        return  `O número ${a} é INVÁLIDO.`
    }
}