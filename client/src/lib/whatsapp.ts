export function generateWhatsAppURL(
  phoneNumber: string,
  name: string,
  email: string,
  userPhone: string
): string {
  const message = `Olá! Meu nome é ${name}. Vim pelo site da Pauta Médica e gostaria de saber mais sobre a assessoria estratégica em saúde.\n\nMeus dados:\nE-mail: ${email}\nTelefone: ${userPhone}`;

  const encodedMessage = encodeURIComponent(message);
  const cleanPhone = phoneNumber.replace(/\D/g, "");

  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}
