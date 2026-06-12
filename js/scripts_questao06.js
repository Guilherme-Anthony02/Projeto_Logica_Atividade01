// PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

// CAPTURANDO O EVENTO DE SUBMIT
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    let nome = form_num.get('nome')
    let peso = parseFloat(form_num.get('peso'))
    let altura = parseFloat(form_num.get('altura'))

    let imc = peso / (altura * altura)
    
 
    let faixaRisco = ""

    if (imc < 20) {
        faixaRisco = "Abaixo do peso"
    } else if (imc >= 20 && imc < 25) {
        faixaRisco = "Normal"
    } else if (imc >= 25 && imc < 30) {
        faixaRisco = "Excesso de peso"
    } else if (imc >= 30 && imc <= 35) {
        faixaRisco = "Obesidade"
    } else {
        faixaRisco = "Obesidade mórbida"
    }

    divResultado.innerHTML = `O(A) paciente <strong>${nome}</strong> tem o IMC de <strong>${imc.toFixed(2)}</strong> e sua faixa de risco é: <strong>${faixaRisco}</strong>.`
})