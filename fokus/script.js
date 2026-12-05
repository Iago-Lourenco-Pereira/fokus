const html = document.querySelector('html');
const focoBt = document.querySelector('.app__card-button--foco');
const curtoBt = document.querySelector('.app__card-button--curto');
const longoBt = document.querySelector('.app__card-button--longo');
const banner = document.querySelector(".app__image");
const titulo = document.querySelector(".app__title");
const botoes = document.querySelectorAll(".app__card-button")
const musicaFocoInput = document.querySelector("#alternar-musica");
const musica = new Audio("./sons/luna-rise-part-one.mp3")
const duracaoFoco = 25 * 60;
const duracaoCurto = 5 * 60;
const duracaoLongo = 15 * 60;
const somIniciar = new Audio('./sons/play.wav');
const somPausar = new Audio('./sons/pause.mp3');
const somFinalizar = new Audio('./sons/beep.mp3');
const startPauseBt = document.querySelector('#start-pause');

let tempoDecorridoEmSegundos = 5;
let intervaloId = null;

// Cancela o intervalo ativo
function zerar() {
    tempoDecorridoEmSegundos = duracaoFoco;
    clearInterval(intervaloId);
    intervaloId = null;
}
// Executa a contagem regressiva
const contagemRegressiva = () => {
    if (tempoDecorridoEmSegundos <= 0) {
        zerar();
        return;
    }  

    tempoDecorridoEmSegundos -= 1;

    console.log('Temporizador: ' + tempoDecorridoEmSegundos);
    
    if (tempoDecorridoEmSegundos === 0) {
        zerar();
        void somFinalizar.play().catch(console.error);
        alert('Tempo finalizado!');
    }
};

// Inicia ou pausa a contagem
function iniciarOuPausar() {
    if (intervaloId !== null) {
        zerar();
        void somPausar.play().catch(console.error);
        return;
    }

    if (tempoDecorridoEmSegundos <= 0) {
        return;
    }

    intervaloId = setInterval(contagemRegressiva, 1000);
    void somIniciar.play().catch(console.error);
}

somIniciar.play();
// Associa o temporizador ao botão
startPauseBt.addEventListener('click', iniciarOuPausar);

musica.loop = true;

musicaFocoInput.addEventListener("change",() => {
    if (musicaFocoInput.checked){
        musica.play();
    }
    else{
        musica.pause();
    }
})


focoBt.addEventListener("click", () =>{
   alterarContexto("foco");
   focoBt.classList.add("active");
});

curtoBt.addEventListener("click", () =>{
    alterarContexto("descanso-curto");
    curtoBt.classList.add("active");
});

longoBt.addEventListener("click", () =>{
    alterarContexto("descanso-longo");
    longoBt.classList.add("active");
});

function alterarContexto(contexto){
    botoes.forEach((botao) =>{
    botao.classList.remove('active');
});
    
    html.setAttribute("data-contexto", contexto);
    banner.setAttribute("src",`./imagens/${contexto}.png`);
    

    switch(contexto) {
        case "foco":
            titulo.innerHTML = `Otimize sua produtividade,<br>
            <strong class="app__title-strong">mergulhe no que 
            importa.</strong>`
            break;
        case "descanso-curto":
            titulo.innerHTML = `Que tal dar uma respirada?<strong 
            class="app__title-strong"> Faça uma pausa curta!</strong>`
            break;
        case "descanso-longo":
            titulo.innerHTML = `Hora de voltar a superficie<strong 
            class="app__title-strong"> Faça uma pausa longa.<strong>`
            break;
        default:
            return;
        
    }

}


