const container = document.querySelector(".hearts-container");

function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤";

    const size = Math.random() * 30 + 15;
    const positionX = Math.random() * window.innerWidth;

    heart.style.left = positionX + "px";
    heart.style.fontSize = size + "px";
    heart.style.animationDuration = Math.random() * 3 + 2 + "s";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 150);


const botaoNao = document.querySelector(".nao");

botaoNao.addEventListener("mouseover", () => {
    botaoNao.style.position = "fixed";

    const largura = window.innerWidth - botaoNao.offsetWidth;
    const altura = window.innerHeight - botaoNao.offsetHeight;

    botaoNao.style.left = Math.random() * largura + "px";
    botaoNao.style.top = Math.random() * altura + "px";
});


const botaoSim = document.querySelector(".sim");
const modal = document.getElementById("modal");
const fechar = document.getElementById("fechar");

botaoSim.addEventListener("click", () => {
    modal.classList.add("ativo");
});

fechar.addEventListener("click", () => {
    location.reload();
});