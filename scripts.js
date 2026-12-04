const botao = document.querySelector('#sortear');
botao.addEventListener('click', function () {

    const minimo = document.querySelector("#minimo").valueAsNumber;
    const maximo = document.querySelector("#maximo").valueAsNumber;

    const quantidade = maximo - minimo + 1;
    const resultado = Math.floor(Math.random() * quantidade) + minimo;

    const tituloResultado = document.querySelector("#resultado");
    tituloResultado.textContent = resultado;
});