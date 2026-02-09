
function showBenefit(title, description, imageUrl) {
  // Seleciona os elementos da esquerda
  const displayTitle = document.getElementById('display-title');
  const displayText = document.getElementById('display-text');
  const displayImg = document.getElementById('display-img');

  // Atualiza o conteúdo com efeito visual simples
  displayTitle.innerText = title;
  displayText.innerText = description;
  
  // Atualiza a imagem e a torna visível
  displayImg.src = imageUrl;
  displayImg.style.display = 'block';

  // Opcional: Adiciona uma pequena animação de fade-in
  const contentArea = document.getElementById('dynamic-content');
  contentArea.style.opacity = 0;
  setTimeout(() => {
    contentArea.style.opacity = 1;
  }, 100);
}

function enviarWhatsApp() {
    // 1. Coloque o SEU número de telefone aqui (com código do país e DDD)
    // Exemplo: 55 (Brasil) + 11 (SP) + número
    const meuNumero = "5511999999999"; 

    // 2. Pegar os valores que o cliente digitou
    const nome = document.getElementById('nome').value;
    const servico = document.getElementById('servico').value;
    const mensagem = document.getElementById('mensagem').value;

    // 3. Validar se o nome foi preenchido
    if (nome === "") {
        alert("Por favor, preencha seu nome.");
        return;
    }

    // 4. Montar a mensagem personalizada
    const texto = `Olá, Carla! Meu nome é *${nome}*.\n\nGostaria de agendar uma: *${servico}*.\n\n_Observações: ${mensagem}_`;

    // 5. Codificar o texto para o link (transforma espaços em códigos que o navegador entende)
    const textoCodificado = encodeURIComponent(texto);

    // 6. Abrir o WhatsApp
    const url = `https://wa.me/${meuNumero}?text=${textoCodificado}`;
    window.open(url, '_blank');
}