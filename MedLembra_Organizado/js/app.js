// MedLembra — Interações e Navegação Integrada
document.addEventListener('DOMContentLoaded', () => {
  // Feedback visual para botões de demonstração sem destino fixo
  const actionButtons = [
    { selector: '#btn-pedir-ajuda', msg: 'Ligando para Maria (Filha) — (83) 99999-0000...' },
    { selector: 'button', textMatch: 'Mandar mensagem', msg: 'Abrindo conversa no WhatsApp com Maria (Filha)...' },
    { selector: 'button', textMatch: 'Reenviar alerta', msg: 'Alerta sonoro reenviado para o celular de Seu Antônio!' },
    { selector: 'button', textMatch: 'Ligar agora', msg: 'Iniciando chamada de emergência para Dona Lourdes...' },
    { selector: 'button', textMatch: 'Trocar foto', msg: 'Seletor de imagem aberto (Simulação de upload da caixa do remédio).' },
    { selector: 'button', textMatch: 'Continuar para horários', msg: 'Dados salvos! Avançando para configuração de horários (Etapa 2 de 3).' },
    { selector: 'button', textMatch: 'Exportar PDF para o médico', msg: 'Gerando relatório semanal de adesão em PDF para impressão/envio...' }
  ];

  actionButtons.forEach(item => {
    if (item.selector === '#btn-pedir-ajuda') {
      const el = document.querySelector(item.selector);
      if (el) {
        el.addEventListener('click', () => showToast(item.msg));
      }
    } else if (item.textMatch) {
      document.querySelectorAll('button').forEach(btn => {
        if (btn.textContent.includes(item.textMatch)) {
          btn.addEventListener('click', () => showToast(item.msg));
        }
      });
    }
  });

  // Cancelar no cadastro volta para o painel
  document.querySelectorAll('button').forEach(btn => {
    if (btn.textContent.trim() === 'Cancelar') {
      btn.addEventListener('click', () => {
        window.location.href = 'painel.html';
      });
    }
  });
});

function showToast(message) {
  let toast = document.getElementById('medlembra-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'medlembra-toast';
    toast.style.cssText = `
      position: fixed;
      bottom: 96px;
      left: 50%;
      transform: translateX(-50%);
      background: #004B95;
      color: #FFFFFF;
      padding: 12px 20px;
      border-radius: 12px;
      font-family: 'Noto Sans', sans-serif;
      font-size: 15px;
      font-weight: 600;
      box-shadow: 0 8px 24px rgba(0,0,0,0.25);
      z-index: 9999;
      max-width: 90vw;
      text-align: center;
      transition: opacity 0.25s ease;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = '1';
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.style.opacity = '0';
  }, 3200);
}
