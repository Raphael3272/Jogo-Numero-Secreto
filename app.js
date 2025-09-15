let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;
mensagemInicial();

function gerarNumeroAleatorio (){
    let numeroSorteado =  parseInt(Math.random()*numeroLimite +1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
    if(quantidadeDeElementosNaLista == numeroLimite){
        listaDeNumerosSorteados = [];
    }
    if(listaDeNumerosSorteados.includes (numeroSorteado)){
        return gerarNumeroAleatorio();
    }else{
        listaDeNumerosSorteados.push(numeroSorteado);
        return numeroSorteado;
    }
}

function verificarChute(){
    let chute = document.querySelector('input').value;
    if(chute == numeroSecreto){
        limparCampo();
        let palavraTentativas = tentativas > 1? 'tentativas' : 'tentativa';
        escreverTextoNaTela('h1',`Parabéns, você acertou o número secreto!(${numeroSecreto})`);
        escreverTextoNaTela('p',`você precisou de ${tentativas} ${palavraTentativas} para conseguir!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else if(chute > numeroSecreto){
        limparCampo();
        escreverTextoNaTela('h1','Você errou!');
        escreverTextoNaTela('p','O número secreto é menor');
    }else{
        limparCampo();
        escreverTextoNaTela('h1','Você errou!');
        escreverTextoNaTela('p','O número secreto é maior!');
    }
    tentativas++;
    
}

function escreverTextoNaTela (tag,texto){
let campo = document.querySelector(tag);
campo.innerHTML = texto;
}

function mensagemInicial(){
escreverTextoNaTela('h1','Jogo do número secreto');
escreverTextoNaTela('p','Escolha um número entre 1 e 10');

}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo(){
    tentativas = 1;
    numeroSecreto = gerarNumeroAleatorio();
    mensagemInicial();
    limparCampo();
    document.getElementById('reiniciar').setAttribute('disabled',true);
}
