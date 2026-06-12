//PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//CAPTURANDO O EVENTO DE SUBMIT
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

//Distância a ser percorrida; consumo médio do veículo; o preço do litro do combustível.    
    let distancia = parseFloat(form_num.get('num1'))
    let consumo = parseFloat(form_num.get('num2'))
    let preco = parseFloat(form_num.get('num3'))

    let combustivelNecessario  = distancia / consumo * preco
    let valorTotal = distancia

    divResultado.innerHTML = `A quantia de combustível necessária para percorrer o trajeto é de ${combustivelNecessario.toFixed(2)} Litros e a quantia necessária de dinheiro é de ${valorTotal.toFixed(2)}`
    




})