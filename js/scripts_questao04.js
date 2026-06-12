//PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//CAPTURANDO O EVENTO DE SUBMIT
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

//Distância a ser percorrida; consumo médio do veículo; o preço do litro do combustível.   
    let nome = form_num.get('nome') 
    let nota1 = parseFloat(form_num.get('nota1'))
    let nota2 = parseFloat(form_num.get('nota2'))
    let nota3 = parseFloat(form_num.get('nota3'))


    let media = (nota1 + nota2 + nota3) / 3
    let status = media >= 6 ? "Aprovado" : "Reprovado"

    divResultado.innerHTML = `O(A) aluno(a) ${nome} obteve a média <strong> ${media.toFixed(2)} e está ${status}.`
    




})