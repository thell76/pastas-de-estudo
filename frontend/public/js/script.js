/* ========================================
   AUTOMAX - JAVASCRIPT
   Carrossel de Carros Funcional
   Código comentado para iniciantes
======================================== */

// ========== DADOS DOS CARROS ==========
// Array (lista) com os carros que serão exibidos no carrossel
// Cada carro é um objeto com: nome, preço, descrição e imagem

const carros = [
    {
        nome: "Ferrari 488 GTB",
        preco: "R$ 2.890.000,00",
        descricao: "Motor V8 biturbo de 670 cv. Acelera de 0 a 100 km/h em apenas 3 segundos. Design italiano icônico com desempenho excepcional.",
        imagem: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800&h=500&fit=crop"
    },
    {
        nome: "Lamborghini Huracán",
        preco: "R$ 3.250.000,00",
        descricao: "Motor V10 aspirado de 640 cv. Velocidade máxima de 325 km/h. O supercarro italiano que combina potência bruta com elegância.",
        imagem: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=500&fit=crop"
    },
    {
        nome: "Porsche 911 Turbo S",
        preco: "R$ 1.890.000,00",
        descricao: "Motor boxer biturbo de 650 cv. Referência em esportividade e conforto. O ícone alemão que define a categoria há décadas.",
        imagem: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=500&fit=crop"
    }
];

// ========== VARIÁVEIS GLOBAIS ==========
// Índice do carro atual (começa em 0, que é o primeiro carro)
let carroAtual = 0;

// ========== ELEMENTOS DO DOM ==========
// Pegamos os elementos HTML que vamos manipular com JavaScript
// document.getElementById busca um elemento pelo seu ID

const carImage = document.getElementById('carImage');
const carName = document.getElementById('carName');
const carPrice = document.getElementById('carPrice');
const carDescription = document.getElementById('carDescription');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const indicatorsContainer = document.getElementById('carouselIndicators');

// ========== FUNÇÕES ==========

/**
 * Função para atualizar o carrossel
 * Exibe o carro correspondente ao índice atual
 */
function atualizarCarrossel() {
    // Pega o carro atual do array usando o índice
    const carro = carros[carroAtual];
    
    // Atualiza a imagem
    carImage.src = carro.imagem;
    carImage.alt = carro.nome;
    
    // Atualiza o nome
    carName.textContent = carro.nome;
    
    // Atualiza o preço
    carPrice.textContent = carro.preco;
    
    // Atualiza a descrição
    carDescription.textContent = carro.descricao;
    
    // Atualiza os indicadores (bolinhas)
    atualizarIndicadores();
    
    // Adiciona animação de fade
    const carouselContent = document.getElementById('carouselContent');
    carouselContent.style.animation = 'none';
    // Força o navegador a recalcular os estilos
    carouselContent.offsetHeight;
    carouselContent.style.animation = 'fadeIn 0.5s ease';
}

/**
 * Função para ir ao próximo carro
 * Se estiver no último, volta para o primeiro
 */
function proximoCarro() {
    // Incrementa o índice
    carroAtual++;
    
    // Se passou do último carro, volta para o primeiro
    if (carroAtual >= carros.length) {
        carroAtual = 0;
    }
    
    // Atualiza a exibição
    atualizarCarrossel();
}

/**
 * Função para ir ao carro anterior
 * Se estiver no primeiro, vai para o último
 */
function carroAnterior() {
    // Decrementa o índice
    carroAtual--;
    
    // Se ficou negativo, vai para o último carro
    if (carroAtual < 0) {
        carroAtual = carros.length - 1;
    }
    
    // Atualiza a exibição
    atualizarCarrossel();
}

/**
 * Função para criar os indicadores (bolinhas)
 * Cria uma bolinha para cada carro no array
 */
function criarIndicadores() {
    // Limpa os indicadores existentes
    indicatorsContainer.innerHTML = '';
    
    // Para cada carro, cria um indicador
    carros.forEach((carro, indice) => {
        // Cria um elemento span
        const indicador = document.createElement('span');
        
        // Adiciona a classe 'indicator'
        indicador.classList.add('indicator');
        
        // Se for o carro atual, adiciona a classe 'active'
        if (indice === carroAtual) {
            indicador.classList.add('active');
        }
        
        // Adiciona evento de clique para ir diretamente ao carro
        indicador.addEventListener('click', () => {
            carroAtual = indice;
            atualizarCarrossel();
        });
        
        // Adiciona o indicador ao container
        indicatorsContainer.appendChild(indicador);
    });
}

/**
 * Função para atualizar os indicadores
 * Marca apenas o indicador do carro atual como ativo
 */
function atualizarIndicadores() {
    // Pega todos os indicadores
    const indicadores = document.querySelectorAll('.indicator');
    
    // Para cada indicador
    indicadores.forEach((indicador, indice) => {
        // Se for o índice atual, adiciona 'active'
        if (indice === carroAtual) {
            indicador.classList.add('active');
        } else {
            // Senão, remove 'active'
            indicador.classList.remove('active');
        }
    });
}

// ========== EVENT LISTENERS ==========
// Adiciona eventos aos botões

// Evento de clique no botão "Próximo"
nextBtn.addEventListener('click', proximoCarro);

// Evento de clique no botão "Anterior"
prevBtn.addEventListener('click', carroAnterior);

// Evento de teclado para navegar com setas
document.addEventListener('keydown', (evento) => {
    // Se pressionou seta direita
    if (evento.key === 'ArrowRight') {
        proximoCarro();
    }
    // Se pressionou seta esquerda
    if (evento.key === 'ArrowLeft') {
        carroAnterior();
    }
});

// ========== INICIALIZAÇÃO ==========
// Código que roda quando a página carrega

// Cria os indicadores
criarIndicadores();

// Exibe o primeiro carro
atualizarCarrossel();

// Mensagem no console para confirmar que o script carregou
console.log('AutoMax - Carrossel inicializado com sucesso!');
console.log('Total de carros:', carros.length);
