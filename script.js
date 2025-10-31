document.getElementById('nao').addEventListener('click', function() {
    const naoBtn = document.getElementById('nao');
    const pagina4 = document.getElementById('pagina4'); // Referência à seção atual
    
    // Dimensões da seção atual (para manter o botão dentro dela)
    const sectionWidth = pagina4.offsetWidth;
    const sectionHeight = pagina4.offsetHeight;
    
    // Margem de segurança (50px das bordas)
    const margin = 50;
    const maxX = sectionWidth - naoBtn.offsetWidth - margin;
    const maxY = sectionHeight - naoBtn.offsetHeight - margin;
    
    // Gera posição aleatória dentro da área segura
    const randomX = Math.max(margin, Math.random() * maxX);
    const randomY = Math.max(margin, Math.random() * maxY);
    
    // Aplica a posição
    naoBtn.style.position = 'absolute';
    naoBtn.style.left = randomX + 'px';
    naoBtn.style.top = randomY + 'px';
    
 
});