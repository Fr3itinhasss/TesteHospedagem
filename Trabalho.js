//Parte de mudar o tema // 

let trilho = document.getElementById('trilho')
let header = document.querySelector('header')
let body = document.querySelector('body')
let h1 = document.querySelector('h1')
let button = document.querySelector('.qst')
const prevButton = document.getElementById('prev-button')
const nextButton = document.getElementById('next-button')
const quest = document.getElementById('quest')



trilho.addEventListener('click', () => {   
    trilho.classList.toggle('light')
    body.classList.toggle('light')
    h1.classList.toggle('light')
    header.classList.toggle('light')
    prevButton.classList.toggle('light')
    nextButton.classList.toggle('light')
    quest.classList.toggle('light')
    button.classList.toggle('light')

//seta.classList.toggle('light')
 })

//Parte de passar as imagens

const slider = document.querySelectorAll('.slider')
const btnPrev = document.querySelectorAll('prev-button')
const btnNext = document.querySelectorAll('next-button')

let currentSlide = 0;

function hideSlider() {
    slider.forEach(item => item.classList.remove('on'))
}

function showSlider() {
    slider[currentSlide].classList.add('on')
}

function nextSlider() {
    hideSlider()
    if (currentSlide == slider.length - 1) {
        currentSlide = 0
    } else {
        currentSlide++
    }
    showSlider()
}
function prevSlider() {
    hideSlider()
    if (currentSlide == 0) {
        currentSlide = slider.length - 1
    } else {
        currentSlide--
    }
    showSlider()
}

nextButton.addEventListener('click', nextSlider)
prevButton.addEventListener('click', prevSlider)

//Calculo do questionario
function finalizarQuiz() {
    let total = 0;
    for (let i = 1; i <= 5; i++) {
        let resposta = document.querySelector(`input[name='q${i}']:checked`);
        if (resposta) total += parseInt(resposta.value);
    }
    document.getElementById("resultado").textContent = `Você acertou ${total} de 5 perguntas!`;
}

//Pequeno calculo
const botao = document.getElementById('meuCalculo')

function Calculo() {
    let num1 = prompt("Digite o primerio número");
    let num2 = prompt("Digite o segundo número");

    num1 = parseFloat(num1);
    num2 = parseFloat(num2);

    {
        let soma = num1 + num2;

        alert("A soma é: " + soma);
    }
}

botao.addEventListener('click', Calculo)