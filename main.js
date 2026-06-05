const peso = document.getElementById('peso')
const altura = document.getElementById('altura')
const form = document.querySelector('form')
const footer = document.querySelector('footer')
const numberImc = document.getElementById('numberImc')
const result = document.getElementById('result')

form.addEventListener('submit', (event) => {
    event.preventDefault()

    try {
        const imc = Number(calculoImc(altura.value, peso.value))
        const situacao = situacaoImc(imc)

        numberImc.textContent = `Seu IMC: ${imc.toFixed(2)}`
        result.textContent = situacao
        footer.classList.add('show-footer')

    } catch (error) {
        footer.classList.remove('show-footer')
        window.alert('[ERRO] Tente novamente mais tarde.')
    }
})

function calculoImc(altura, peso) {
    return peso/(altura ** 2)
}

function situacaoImc(imc) {
    if(imc < 18.5){
        return 'Abaixo do peso'
    } else if(imc < 25){
        return 'Peso normal/adequado'
    } else if(imc < 30){
        return 'Sobrepeso'
    } else if(imc < 35){
        return 'Obesidade grau I'
    } else if (imc < 40){
        return 'Obesidade grau II (severa)'
    } else{
        return 'Obesidade grau III (mórbida)'
    }
}