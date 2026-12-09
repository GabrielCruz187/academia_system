import { MessageCircle } from "lucide-react"
import { whatsappLink } from "@/lib/academy"
import { cn } from "@/lib/utils"

interface WhatsAppButtonProps {
  message: string
  children?: React.ReactNode
  className?: string
}

export function WhatsAppButton({ message, children = "Falar com a academia no WhatsApp", className }: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-light text-white",
        "transition-colors hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2",
        className,
      )}
    >
      <MessageCircle size={18} aria-hidden="true" />
      {children}
    </a>
  )
}
