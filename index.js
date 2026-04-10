
const dataInicioRelacionamento = new Date(2023, 7, 30, 0, 0, 0); 

function atualizarContador() {
    const agora = new Date();
    const diferencaEmMilissegundos = agora - dataInicioRelacionamento;

    // Cálculos matemáticos para converter milissegundos
    const segundosTotais = Math.floor(diferencaEmMilissegundos / 1000);
    const minutosTotais = Math.floor(segundosTotais / 60);
    const horasTotais = Math.floor(minutosTotais / 60);
    
    const dias = Math.floor(horasTotais / 24);
    const horasRestantes = horasTotais % 24;
    const minutosRestantes = minutosTotais % 60;
    const segundosRestantes = segundosTotais % 60;

    // Atualiza os números no HTML (usando o padStart para manter o "00")
    document.getElementById('dias').textContent = dias.toString().padStart(3, '0');
    document.getElementById('horas').textContent = horasRestantes.toString().padStart(2, '0');
    document.getElementById('minutos').textContent = minutosRestantes.toString().padStart(2, '0');
    document.getElementById('segundos').textContent = segundosRestantes.toString().padStart(2, '0');
}

// Executa a função a cada 1 segundo (1000 milissegundos)
setInterval(atualizarContador, 1000);


// Chama a função uma vez imediatamente para não esperar 1 segundo para aparecer
atualizarContador();

function criarPetala() {
    const petala = document.createElement("div");
    petala.classList.add("petala");

    petala.style.left = Math.random() * window.innerWidth + "px";
    petala.style.animationDuration = (3 + Math.random() * 5) + "s";

    document.body.appendChild(petala);

    setTimeout(() => {
      petala.remove();
    }, 8000);
  }
    setInterval(criarPetala, 300);