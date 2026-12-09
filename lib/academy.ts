// Contato da academia. Formato do wa.me: código do país + DDD + número, só dígitos.
// Este é o número que já funcionava no botão da tela de confirmação. Não alterar sem testar.
export const ACADEMY_WHATSAPP = "5499010633"

export function whatsappLink(message: string) {
  return `https://wa.me/${ACADEMY_WHATSAPP}?text=${encodeURIComponent(message)}`
}
