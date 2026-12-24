"use client"

import { useState } from "react"
import Link from "next/link"
import { Lock, Minus, Plus, Trash2 } from "lucide-react"
import { descricaoItem, precoItem, prazoDiasUteis, reais } from "@/lib/loja3d/catalogo"
import { calcularFrete, limparCep, type Entrega } from "@/lib/loja3d/frete"
import { useCarrinho } from "../CarrinhoProvider"

const CAMPO = "w-full h-12 px-4 rounded-lg border-2 border-industrial-200 focus:border-industrial-950 outline-none"

function Campo({ rotulo, ...p }: { rotulo: string } & React.InputHTMLAttributes<HTMLInputElement>) {
    return (
        <label className="block">
            <span className="text-xs font-black uppercase tracking-widest text-industrial-500">{rotulo}</span>
            <input {...p} className={`${CAMPO} mt-1`} />
        </label>
    )
}

export function TelaCarrinho() {
    const { itens, pronto, subtotal, alterar, remover } = useCarrinho()
    const [tipo, setTipo] = useState<Entrega["tipo"]>("envio")
    const [cep, setCep] = useState("")
    const [c, setC] = useState({ nome: "", email: "", whatsapp: "", rua: "", numero: "", complemento: "", bairro: "", cidade: "" })
    const [enviando, setEnviando] = useState(false)
    const [erro, setErro] = useState("")

    const set = (k: keyof typeof c) => (e: React.ChangeEvent<HTMLInputElement>) => setC(v => ({ ...v, [k]: e.target.value }))
    const entrega: Entrega = tipo === "retirada" ? { tipo } : { tipo, cep }
    const cepCompleto = limparCep(cep).length === 8
    const frete = tipo === "retirada" || cepCompleto ? calcularFrete(entrega) : null
    const prazo = itens.length ? prazoDiasUteis(itens) + (frete?.ok ? frete.prazoExtraDiasUteis : 0) : 0

    // Preenche rua, bairro e cidade pelo CEP (ViaCEP, só o CEP sai do navegador).
    const buscarCep = async (valor: string) => {
        const d = limparCep(valor)
        if (d.length !== 8) return
        try {
            const r = await fetch(`https://viacep.com.br/ws/${d}/json/`)
            const j = await r.json()
            if (!j.erro) setC(v => ({ ...v, rua: v.rua || j.logradouro || "", bairro: v.bairro || j.bairro || "", cidade: v.cidade || j.localidade || "" }))
        } catch { /* sem preenchimento automático; a pessoa digita */ }
    }

    const pagar = async (e: React.FormEvent) => {
        e.preventDefault()
        setErro("")
        if (!frete?.ok) return setErro(frete ? frete.erro : "Informe o CEP para calcular o frete.")
        setEnviando(true)
        try {
            const r = await fetch("/api/loja3d/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    itens, entrega,
                    comprador: {
                        nome: c.nome, email: c.email, whatsapp: c.whatsapp,
                        endereco: tipo === "envio" ? { cep, rua: c.rua, numero: c.numero, complemento: c.complemento, bairro: c.bairro, cidade: c.cidade } : undefined,
                    },
                }),
            })
            const j = await r.json().catch(() => ({}))
            if (!r.ok || !j.url) throw new Error(j.erro || "Não conseguimos abrir o pagamento. Tente de novo.")
            window.location.href = j.url
        } catch (err) {
            setErro(err instanceof Error ? err.message : "Não conseguimos abrir o pagamento. Tente de novo.")
            setEnviando(false)
        }
    }

    if (!pronto) return <p className="py-24 text-center text-industrial-500">Carregando o carrinho…</p>
    if (!itens.length)
        return (
            <div className="py-24 text-center space-y-6">
                <p className="text-xl font-bold">Seu carrinho está vazio.</p>
                <Link href="/3d/kimono" className="inline-flex bg-industrial-950 text-white font-black uppercase tracking-widest text-xs px-8 h-12 items-center rounded-lg">Montar um kimono</Link>
            </div>
        )

    return (
        <form onSubmit={pagar} className="grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-10 items-start">
            <div className="space-y-10">
                <section aria-labelledby="itens">
                    <h2 id="itens" className="text-xl font-black uppercase tracking-tight mb-4">Itens</h2>
                    <ul className="divide-y divide-industrial-200 border-y border-industrial-200">
                        {itens.map((i, k) => (
                            <li key={k} className="py-4 flex items-center gap-4">
                                <p className="flex-1 font-bold text-sm">{descricaoItem(i)}</p>
                                <div className="flex items-center border border-industrial-200 rounded-lg">
                                    <button type="button" aria-label="Diminuir" onClick={() => alterar(k, i.quantidade - 1)} className="size-9 grid place-items-center"><Minus className="size-4" /></button>
                                    <span className="w-6 text-center font-bold">{i.quantidade}</span>
                                    <button type="button" aria-label="Aumentar" onClick={() => alterar(k, i.quantidade + 1)} className="size-9 grid place-items-center"><Plus className="size-4" /></button>
                                </div>
                                <p className="w-24 text-right font-black">{reais(precoItem(i))}</p>
                                <button type="button" aria-label="Remover" onClick={() => remover(k)} className="text-industrial-400 hover:text-red-600"><Trash2 className="size-5" /></button>
                            </li>
                        ))}
                    </ul>
                    <Link href="/3d/kimono" className="inline-block mt-4 text-sm font-bold underline">Continuar comprando</Link>
                </section>

                <section aria-labelledby="entrega" className="space-y-4">
                    <h2 id="entrega" className="text-xl font-black uppercase tracking-tight">Entrega</h2>
                    <div className="grid sm:grid-cols-2 gap-3">
                        {([["envio", "Enviar pelo correio", "Para todo o Brasil"], ["retirada", "Retirar na fábrica", "Goiânia-GO, sem frete"]] as const).map(([v, t, d]) => (
                            <label key={v} className={`cursor-pointer rounded-xl border-2 p-4 ${tipo === v ? "border-industrial-950 bg-industrial-50" : "border-industrial-200"}`}>
                                <input type="radio" name="entrega" value={v} checked={tipo === v} onChange={() => setTipo(v)} className="sr-only" />
                                <span className="block font-black">{t}</span>
                                <span className="text-sm text-industrial-500">{d}</span>
                            </label>
                        ))}
                    </div>
                    {tipo === "envio" && (
                        <div className="grid sm:grid-cols-6 gap-3">
                            <div className="sm:col-span-2">
                                <Campo rotulo="CEP" inputMode="numeric" autoComplete="postal-code" required value={cep} maxLength={9}
                                    onChange={e => setCep(e.target.value)} onBlur={e => buscarCep(e.target.value)} placeholder="00000-000" />
                            </div>
                            <div className="sm:col-span-4 flex items-end pb-3 text-sm">
                                {frete && !frete.ok && <span className="text-red-600 font-bold">{frete.erro}</span>}
                                {frete?.ok && <span>Frete <strong>{reais(frete.centavos)}</strong> · {frete.regiao}</span>}
                            </div>
                            <div className="sm:col-span-4"><Campo rotulo="Rua" autoComplete="address-line1" required value={c.rua} onChange={set("rua")} /></div>
                            <div className="sm:col-span-2"><Campo rotulo="Número" required value={c.numero} onChange={set("numero")} /></div>
                            <div className="sm:col-span-2"><Campo rotulo="Complemento" value={c.complemento} onChange={set("complemento")} /></div>
                            <div className="sm:col-span-2"><Campo rotulo="Bairro" required value={c.bairro} onChange={set("bairro")} /></div>
                            <div className="sm:col-span-2"><Campo rotulo="Cidade" autoComplete="address-level2" required value={c.cidade} onChange={set("cidade")} /></div>
                        </div>
                    )}
                    {tipo === "retirada" && (
                        <p className="text-sm text-industrial-600">Avisamos pelo WhatsApp quando estiver pronto. Retirada na fábrica da B&amp;B, em Goiânia, em horário comercial.</p>
                    )}
                </section>

                <section aria-labelledby="dados" className="space-y-3">
                    <h2 id="dados" className="text-xl font-black uppercase tracking-tight">Seus dados</h2>
                    <Campo rotulo="Nome e sobrenome" autoComplete="name" required value={c.nome} onChange={set("nome")} />
                    <div className="grid sm:grid-cols-2 gap-3">
                        <Campo rotulo="E-mail" type="email" autoComplete="email" required value={c.email} onChange={set("email")} />
                        <Campo rotulo="WhatsApp com DDD" type="tel" inputMode="tel" autoComplete="tel" required value={c.whatsapp} onChange={set("whatsapp")} placeholder="(62) 90000-0000" />
                    </div>
                    <p className="text-xs text-industrial-500">Usamos seus dados só para entregar este pedido. <Link href="/3d/politicas" className="underline">Privacidade</Link></p>
                </section>
            </div>

            <aside className="lg:sticky lg:top-24 rounded-2xl border-2 border-industrial-950 p-6 space-y-4">
                <h2 className="text-xl font-black uppercase tracking-tight">Resumo</h2>
                <dl className="space-y-2 text-sm">
                    <div className="flex justify-between"><dt>Produtos</dt><dd className="font-bold">{reais(subtotal)}</dd></div>
                    <div className="flex justify-between"><dt>Frete</dt><dd className="font-bold">{frete?.ok ? reais(frete.centavos) : "informe o CEP"}</dd></div>
                    <div className="flex justify-between text-lg border-t border-industrial-200 pt-3"><dt className="font-black">Total</dt><dd className="font-black">{reais(subtotal + (frete?.ok ? frete.centavos : 0))}</dd></div>
                </dl>
                <p className="text-sm text-industrial-600">
                    {tipo === "retirada" ? "Pronto para retirar" : "Entrega"} em até <strong>{prazo} dias úteis</strong>{tipo === "envio" && !frete?.ok ? " mais o frete" : ""}.
                </p>
                {erro && <p role="alert" className="text-sm font-bold text-red-600">{erro}</p>}
                <button type="submit" disabled={enviando || !frete?.ok}
                    className="w-full inline-flex items-center justify-center gap-3 bg-accent-premium text-black hover:bg-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed font-black h-14 uppercase tracking-widest rounded-lg">
                    <Lock className="size-4" aria-hidden="true" /> {enviando ? "Abrindo pagamento…" : "Pagar com Pix ou cartão"}
                </button>
                <p className="text-xs text-industrial-500">O pagamento é feito no ambiente seguro da InfinitePay. Você volta para cá depois de pagar.</p>
            </aside>
        </form>
    )
}
