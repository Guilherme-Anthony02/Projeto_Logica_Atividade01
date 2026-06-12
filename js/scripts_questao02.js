//PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//CAPTURANDO O EVENTO DE SUBMIT
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    let largura = parseFloat(form_num.get('num1'))
    let altura = parseFloat(form_num.get('num2'))

    let area = largura * altura
    let tintaNecessaria = area / 2

    divResultado.innerHTML = `A área é de ${area.toFixed(2)}m² e a quantia necessária é de ${tintaNecessaria.toFixed(2)} Litros.`
    




})