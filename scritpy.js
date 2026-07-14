document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. GERENCIAMENTO DO CARROSSEL (SLIDER)
    // ==========================================================================
    const slider = document.getElementById('slider');
    const pontos = document.querySelectorAll('.ponto');
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');
    
    const totalSlides = 8;
    let indexAtual = 0;
    let intervaloSlide;

    function atualizarSlider() {
        // Desloca horizontalmente de acordo com a porcentagem do slide atual (12.5% cada slide de 1/8)
        slider.style.transform = `translateX(-${indexAtual * 12.5}%)`;
        
        pontos.forEach((ponto, index) => {
            if (index === indexAtual) {
                ponto.classList.add('ativo');
            } else {
                ponto.classList.remove('ativo');
            }
        });
    }

    function mudarSlide(direcao) {
        indexAtual += direcao;
        
        if (indexAtual >= totalSlides) {
            indexAtual = 0;
        } else if (indexAtual < 0) {
            indexAtual = totalSlides - 1;
        }
        
        atualizarSlider();
        reiniciarIntervalo();
    }

    function irParaSlide(index) {
        indexAtual = index;
        atualizarSlider();
        reiniciarIntervalo();
    }

    function iniciarIntervalo() {
        intervaloSlide = setInterval(() => {
            mudarSlide(1);
        }, 3000);
    }

    function reiniciarIntervalo() {
        clearInterval(intervaloSlide);
        iniciarIntervalo();
    }

    btnPrev.addEventListener('click', () => mudarSlide(-1));
    btnNext.addEventListener('click', () => mudarSlide(1));

    pontos.forEach((ponto) => {
        ponto.addEventListener('click', (e) => {
            const idxSelected = parseInt(e.target.getAttribute('data-index'));
            irParaSlide(idxSelected);
        });
    });

    iniciarIntervalo();

    // ==========================================================================
    // 2. ALTERNADOR DE TEMA (LIGHT/DARK MODE)
    // ==========================================================================
    const themeBtn = document.getElementById('theme-toggle-btn');
    const body = document.body;

    themeBtn.addEventListener('click', () => {
        body.classList.toggle('light-theme');
        const icone = themeBtn.querySelector('i');
        if (body.classList.contains('light-theme')) {
            icone.className = 'fas fa-moon';
        } else {
            icone.className = 'fas fa-sun';
        }
    });
});