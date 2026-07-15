console.log("olá mundo!")

//variaveis
//string = texto

// let nome = 'Anderson'
// let sobrenome = 'Keller'
// console.log(nome, sobrenome)
// // let quando eu posso alterar o valor original da variavel
// //numeros
// let numero1 = 1
// let numero2 = 2
// console.log(numero1)
// numero1 = 10
// console.log(numero1)
// numero1 = "Banana"
// console.log(numero1)

// //const não permite alterar o valor atribuido
// const numero3 = 3
// console.log(numero3)
// // numero3 = 30
// // console.log(numero3)
// //nome de variavel

// //TIPOS
// let soma = 0
// const numero4 = 1
// soma = numero3 + numero4
// console.log(soma, 'soma')
// const nomeCompleto = nome + sobrenome
// console.log(nomeCompleto, 'nome completo')

// //boolean
// //true e false
// const maiorIdade = false//true
// console.log(maiorIdade, 'maior idade?')

// // let maiorIdade = false
// console.log(soma < 5)

// if(condicao){
//     //executa
// }else{
//     //executa
// }

// const maiorIdade = false
// if (maiorIdade) {
//     console.log("maior idade")
// } else {
//     console.log("menor idade")
// }

const idade = 25
// if (idade > 25) {
//     console.log("idae maior que 25")
// }
// else if (idade > 20) {
//     console.log("idade maior que 20")
// } else {
//     console.log("idade menor que 20")
// }

// // comparação
// //> < , maior que e menor que, <= >=, maior ou igual, menor ou igual
// // == , igual
// // || , ou
// // && , e ou AND
// // != , diferente
// const idade2 = 50
// //quando atende uma das condições
// if (idade2 == 40 || idade2 == 50) {
//     console.log("entrou no ||", idade2)
// }
// //precisa atender todas as condições
// if (idade == 25 && idade2 == 50) {
//     console.log('entrou no &&')
// }
if (idade != 50) {
    //escopo do if
    console.log("entrou no != ", idade)
}
let teste = "teste"
if (idade >= 20 && idade <= 50) {
    //escopo
    let teste = "elefante"
    console.log(teste, 'teste')
}


//NÃO USAR VAR, PROIBIDO

const produtos = [1, 3, 4, 5, 8]
console.log(produtos, 'lista')
const nomes = ["Anderson", "João", "Pedro"]
console.log(nomes, 'nomes')



