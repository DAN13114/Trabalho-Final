const tooltip = document.getElementById('tooltip');

document.addEventListener('mousemove', (e) => {
  tooltip.style.left = e.clientX + 15 + 'px';
  tooltip.style.top = e.clientY + 15 + 'px';
});

document.querySelectorAll('.imagem').forEach(img => {
  img.addEventListener('mouseenter', () => {
    tooltip.textContent = img.dataset.tooltip; // pega o texto do data-tooltip
    tooltip.style.opacity = 1;
  });

  img.addEventListener('mouseleave', () => {
    tooltip.style.opacity = 0;
  });
});

document.querySelectorAll('.next-btn').forEach(button => {
    button.addEventListener('click', () => {
        const currentStep = button.parentElement;
        const nextStepId = button.getAttribute('data-next');

        const checked = currentStep.querySelector('input[type="radio"]:checked');
        if (!checked) {
            alert('Por favor, selecione uma opção para continuar.');
            return;
        }

        currentStep.style.display = 'none';
        document.getElementById(`step-${nextStepId}`).style.display = 'block';
    });
});

document.getElementById('final-btn').addEventListener('click', () => {
    const step3 = document.getElementById('step-3');
    const checked3 = step3.querySelector('input[type="radio"]:checked');
    const step2 = document.getElementById('step-2');
    const checked2 = step2.querySelector('input[type="radio"]:checked');
    const step1 = document.getElementById('step-1');
    const checked1 = step1.querySelector('input[type="radio"]:checked');

    if (!checked3) {
        alert('Por favor, selecione uma opção para continuar.');
        return;
    }

    const votes = { windows: 0, linux: 0, macos: 0 };

    votes[checked1.value]++;
    votes[checked2.value]++;
    votes[checked3.value]++;

    let maxVotes = 0;
    let result = '';
    for (const so in votes) {
        if (votes[so] > maxVotes) {
            maxVotes = votes[so];
            result = so;
        }
    }

    const mensagens = {
        windows: "Windows — Ótimo para jogos e compatibilidade ampla.",
        linux: "Linux — Excelente para programadores e amantes de código aberto.",
        macos: "macOS — Ideal para quem busca design elegante e softwares profissionais."
    };

    document.getElementById('step-3').style.display = 'none';
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.style.display = 'block';
    document.getElementById('resultado-texto').textContent = mensagens[result];
});