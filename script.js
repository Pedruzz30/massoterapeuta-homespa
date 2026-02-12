const WHATSAPP_PHONE = "5524999979286";

/**
 * Monta um link de WhatsApp com texto codificado para envio.
 * @param {string} message - Mensagem final que será enviada no WhatsApp.
 * @returns {string} URL pronta para abrir no WhatsApp.
 */
function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

/**
 * Redireciona para o WhatsApp com uma mensagem pronta baseada na técnica escolhida.
 * @param {string} technique - Nome da técnica selecionada pelo usuário.
 */
function enviarWhatsAppTecnica(technique) {
  const selectedTechnique = (technique || "Massagem").trim();
  const message = `Olá, Carla! Gostaria de agendar a técnica *${selectedTechnique}* que vi no site.`;
  window.open(buildWhatsAppUrl(message), "_blank");
}

/**
 * Valida os campos do formulário e redireciona para o WhatsApp com os dados preenchidos.
 */
function enviarWhatsApp() {
  const nameInput = document.getElementById("nome");
  const serviceInput = document.getElementById("servico");
  const notesInput = document.getElementById("mensagem");
  const phoneInput = document.getElementById("whatsapp");

  const name = nameInput?.value.trim();
  const service = serviceInput?.value;
  const notes = notesInput?.value.trim() || "Sem observações.";
  const phone = phoneInput?.value.trim();

  if (!name) {
    alert("Por favor, informe seu nome.");
    nameInput?.focus();
    return;
  }

  const onlyDigitsPhone = (phone || "").replace(/\D/g, "");
  if (onlyDigitsPhone.length < 10 || onlyDigitsPhone.length > 11) {
    alert("Por favor, informe um WhatsApp válido com DDD.");
    phoneInput?.focus();
    return;
  }

  // Mensagem final inclui os principais dados para facilitar o atendimento.
  const message = [
    "Olá, Carla!",
    `Meu nome é *${name}*.`,
    `Meu WhatsApp para retorno é: *${phone}*.`,
    `Gostaria de agendar a técnica: *${service}*.`,
    `Observações: _${notes}_`,
  ].join("\n\n");

  window.open(buildWhatsAppUrl(message), "_blank");
}