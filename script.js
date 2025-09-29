  // Seleciona o formulário
  const form = document.querySelector('.contact-form form');

  form.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita o envio real do formulário

    // Captura os valores
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Exibe uma mensagem de confirmação
    if(name && email && message){
        alert(`Obrigado, ${name}! Sua mensagem foi enviada com sucesso.`);
        
        // Limpa o formulário
        form.reset();
    } else {
        alert('Por favor, preencha todos os campos antes de enviar.');
    }
  });