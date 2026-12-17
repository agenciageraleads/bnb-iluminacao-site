"use client"

import { useRef, useState, type ReactNode } from "react"
import { X } from "lucide-react"
import { pushLeadEvent } from "@/lib/lead-tracking"

interface Props {
    phone: string
    message: string
    source: string
    label: string
    className: string
    children: ReactNode
}

// Botão de WhatsApp da LP de impressão 3D: abre um aviso (modal nativo, com foco
// preso e Esc para fechar) e só então abre o wa.me. Evento whatsapp_click_3d
// dispara apenas na confirmação, junto com a conversão do Google Ads.

// Conversão "B&B 3D - WhatsApp confirmado" (conta 676-364-1152, secundária: só mede a campanha
// [3D] Impressão 3D Goiânia - Teste). A tag global AW-824337235 já é carregada pelo layout do site.
const CONVERSAO_ADS_3D = "AW-824337235/gvKCCP3ilc4dENPGiYkD"

export function WhatsApp3DButton({ phone, message, source, label, className, children }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const [open, setOpen] = useState(false)

    const openModal = () => {
        dialogRef.current?.showModal()
        setOpen(true)
        pushLeadEvent({ event: "whatsapp_modal_open_3d", cta_channel: "whatsapp", cta_source: source, cta_label: label })
    }
    const closeModal = () => dialogRef.current?.close()

    const confirm = () => {
        pushLeadEvent({
            event: "whatsapp_click_3d",
            cta_channel: "whatsapp",
            cta_source: source,
            cta_label: label,
            whatsapp_phone: phone,
            has_prefilled_message: true,
        })
        const { gtag } = window as unknown as { gtag?: (...args: unknown[]) => void }
        gtag?.("event", "conversion", { send_to: CONVERSAO_ADS_3D })
        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer")
        closeModal()
    }

    return (
        <>
            <button type="button" onClick={openModal} className={className} aria-haspopup="dialog" aria-label="Pedir orçamento de impressão 3D pelo WhatsApp">
                {children}
            </button>
            <dialog
                ref={dialogRef}
                onClose={() => setOpen(false)}
                onClick={(e) => { if (e.target === dialogRef.current) closeModal() }}
                aria-labelledby={`aviso-3d-${source}`}
                className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl p-0 backdrop:bg-black/60"
            >
                {open && (
                    <div className="relative p-6 md:p-8">
                        <button type="button" onClick={closeModal} aria-label="Fechar aviso" className="absolute right-3 top-3 size-9 flex items-center justify-center rounded-lg text-industrial-500 hover:bg-industrial-50">
                            <X className="size-5" aria-hidden="true" />
                        </button>
                        <h2 id={`aviso-3d-${source}`} className="text-lg font-black text-industrial-950 uppercase tracking-tight mb-3 pr-8">Atenção</h2>
                        <p className="text-industrial-700 font-medium leading-relaxed mb-6">
                            Atenção: não vendemos filamento, impressora nem consumíveis. Fazemos apenas impressões 3D personalizadas sob encomenda.
                        </p>
                        <div className="flex flex-col gap-3">
                            <button type="button" autoFocus onClick={confirm} className="bg-accent-premium text-black hover:bg-yellow-300 font-black px-4 py-4 rounded-lg uppercase tracking-wide text-xs">
                                Entendi, quero um orçamento de impressão
                            </button>
                            <button type="button" onClick={closeModal} className="border border-industrial-200 text-industrial-800 hover:bg-industrial-50 font-black px-4 py-3 rounded-lg uppercase tracking-wide text-xs">
                                Voltar
                            </button>
                        </div>
                    </div>
                )}
            </dialog>
        </>
    )
}
