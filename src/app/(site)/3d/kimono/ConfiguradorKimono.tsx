"use client"

import { useState } from "react"
import Link from "next/link"
import { Check, ShoppingBag } from "lucide-react"
import {
    ARTES, CORES_KIMONO, CORES_EM_CASA, FAIXAS, HEX, NOME_MAX, PRAZO_COMPRAR_COR, PRAZO_EM_CASA, PRODUTOS,
    nomeCorFaixa, normalizarNome, prazoDiasUteis, reais, validarItem, type Arte, type Cor, type ItemCarrinho,
} from "@/lib/loja3d/catalogo"
import { useCarrinho } from "../CarrinhoProvider"

// Prévia só das cores escolhidas (desenho simples, não é foto da peça).
function Previa({ kimono, faixa, nome }: { kimono: Cor; faixa: Cor; nome: string }) {
    const k = HEX[kimono], f = HEX[faixa]
    const contorno = kimono === "branco" ? "#C9C9C4" : "#00000033"
    return (
        <svg viewBox="0 0 200 250" role="img" aria-label={`Prévia: kimono ${kimono}, faixa ${nomeCorFaixa(faixa)}`} className="w-full h-auto">
            <ellipse cx="100" cy="236" rx="80" ry="6" fill="#00000014" />
            <path d="M58 40 L100 52 L142 40 L178 92 L156 106 L140 84 L140 140 L60 140 L60 84 L44 106 L22 92 Z" fill={k} stroke={contorno} strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M84 44 L100 96 L116 44" fill="none" stroke={contorno} strokeWidth="3" />
            <path d="M64 140 L136 140 L132 200 L106 200 L100 158 L94 200 L68 200 Z" fill={k} stroke={contorno} strokeWidth="1.5" strokeLinejoin="round" />
            <rect x="58" y="128" width="84" height="13" rx="3" fill={f} stroke="#00000030" />
            <path d="M96 140 L86 170 L94 172 L100 146 L106 172 L114 170 L104 140 Z" fill={f} stroke="#00000030" />
            <rect x="40" y="202" width="120" height="30" rx="5" fill="#1A1A1A" />
            <text x="100" y="222" textAnchor="middle" fontSize="13" fontWeight="800" fill="#F4F4F2" fontFamily="system-ui, sans-serif">
                {nome || "SEU NOME"}
            </text>
        </svg>
    )
}

function Opcao({ ativo, onClick, children, cor }: { ativo: boolean; onClick: () => void; children: React.ReactNode; cor?: Cor }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={ativo}
            className={`flex items-center gap-2 px-4 h-11 rounded-lg border-2 text-sm font-bold transition-colors ${
                ativo ? "border-industrial-950 bg-industrial-950 text-white" : "border-industrial-200 bg-white text-industrial-800 hover:border-industrial-400"
            }`}
        >
            {cor && <span className="size-4 rounded-full ring-1 ring-black/20 shrink-0" style={{ background: HEX[cor] }} aria-hidden="true" />}
            {children}
        </button>
    )
}

function Passo({ n, titulo, children }: { n: number; titulo: string; children: React.ReactNode }) {
    return (
        <fieldset className="space-y-3">
            <legend className="text-xs font-black uppercase tracking-widest text-industrial-500 mb-3">
                <span className="text-industrial-950">{n}.</span> {titulo}
            </legend>
            {children}
        </fieldset>
    )
}

export function ConfiguradorKimono() {
    const { adicionar } = useCarrinho()
    const [arte, setArte] = useState<Arte>("karate")
    const [corKimono, setCorKimono] = useState<Cor>("branco")
    const [faixa, setFaixa] = useState<Cor>("branco")
    const [nome, setNome] = useState("")
    const [tocouNome, setTocouNome] = useState(false)
    const [adicionado, setAdicionado] = useState(false)

    const trocarArte = (a: Arte) => {
        setArte(a)
        if (!CORES_KIMONO[a].includes(corKimono)) setCorKimono(CORES_KIMONO[a][0])
        if (!FAIXAS[a].includes(faixa)) setFaixa(FAIXAS[a][0])
    }

    const item: ItemCarrinho = { produto: "kit-kimono", arte, corKimono, faixa, nome, quantidade: 1 }
    const n = normalizarNome(nome)
    const valido = validarItem(item)
    const prazo = prazoDiasUteis([item])

    const colocar = () => {
        setTocouNome(true)
        if (!valido.ok) return
        adicionar(valido.item)
        setAdicionado(true)
    }

    return (
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-10 items-start">
            <div className="lg:sticky lg:top-24 bg-industrial-50 rounded-2xl p-8 border border-industrial-200">
                <Previa kimono={corKimono} faixa={faixa} nome={n.ok ? n.nome : ""} />
                <p className="text-center text-xs text-industrial-500 mt-4">Prévia das cores. A peça impressa tem dobras, gola e nó da faixa em relevo.</p>
            </div>

            <div className="space-y-8">
                <Passo n={1} titulo="Arte marcial">
                    <div className="flex flex-wrap gap-2">
                        {(Object.keys(ARTES) as Arte[]).map(a => (
                            <Opcao key={a} ativo={arte === a} onClick={() => trocarArte(a)}>
                                <span className="capitalize">{ARTES[a]}</span>
                            </Opcao>
                        ))}
                    </div>
                </Passo>

                <Passo n={2} titulo="Cor do kimono">
                    <div className="flex flex-wrap gap-2">
                        {CORES_KIMONO[arte].map(c => (
                            <Opcao key={c} ativo={corKimono === c} onClick={() => setCorKimono(c)} cor={c}>
                                <span className="capitalize">{c}</span>
                            </Opcao>
                        ))}
                    </div>
                </Passo>

                <Passo n={3} titulo="Faixa">
                    <div className="flex flex-wrap gap-2">
                        {FAIXAS[arte].map(c => (
                            <Opcao key={c} ativo={faixa === c} onClick={() => setFaixa(c)} cor={c}>
                                <span className="capitalize">{nomeCorFaixa(c)}</span>
                            </Opcao>
                        ))}
                    </div>
                    <p className="text-xs text-industrial-500">A ordem das faixas muda de federação para federação e de academia para academia. Escolha a cor que a pessoa usa.</p>
                </Passo>

                <Passo n={4} titulo="Nome na base">
                    <input
                        value={nome}
                        onChange={e => { setNome(e.target.value); setAdicionado(false) }}
                        onBlur={() => setTocouNome(true)}
                        maxLength={NOME_MAX + 4}
                        placeholder="Ex.: Davi"
                        aria-describedby="nome-ajuda"
                        aria-invalid={tocouNome && !n.ok}
                        className="w-full h-12 px-4 rounded-lg border-2 border-industrial-200 focus:border-industrial-950 outline-none font-bold text-lg"
                    />
                    <p id="nome-ajuda" className={`text-xs ${tocouNome && !n.ok ? "text-red-600 font-bold" : "text-industrial-500"}`}>
                        {tocouNome && !n.ok ? n.erro : `Até ${NOME_MAX} caracteres (${[...nome.trim()].length}/${NOME_MAX}). Letras, números, espaço, ponto e hífen.`}
                    </p>
                </Passo>

                <div className="rounded-2xl border-2 border-industrial-950 p-6 space-y-4">
                    <div className="flex items-baseline justify-between gap-4">
                        <div>
                            <p className="font-black uppercase tracking-tight">{PRODUTOS["kit-kimono"].nome}</p>
                            <p className="text-sm text-industrial-500">Kimono + faixa + base com o nome</p>
                        </div>
                        <p className="text-3xl font-black whitespace-nowrap">{reais(PRODUTOS["kit-kimono"].centavos)}</p>
                    </div>
                    <p className="text-sm text-industrial-600">
                        Produção em até <strong>{prazo} dias úteis</strong>
                        {prazo > PRAZO_EM_CASA && " (essa cor de faixa é comprada para o seu pedido)"}, mais o frete. Pix ou cartão.
                    </p>
                    <button
                        type="button"
                        onClick={colocar}
                        className="w-full inline-flex items-center justify-center gap-3 bg-accent-premium text-black hover:bg-yellow-300 font-black h-14 px-8 uppercase tracking-widest rounded-lg transition-colors"
                    >
                        <ShoppingBag className="size-5" aria-hidden="true" /> Colocar no carrinho
                    </button>
                    {adicionado && (
                        <p role="status" className="flex items-center justify-between gap-3 text-sm font-bold text-green-700">
                            <span className="flex items-center gap-2"><Check className="size-4" aria-hidden="true" /> No carrinho.</span>
                            <Link href="/3d/carrinho" className="underline text-industrial-950">Ver carrinho e pagar</Link>
                        </p>
                    )}
                </div>
            </div>
        </div>
    )
}

export function Complementos() {
    const { adicionar } = useCarrinho()
    const [arte, setArte] = useState<Arte>("karate")
    const [faixa, setFaixa] = useState<Cor>("amarelo")
    const [ok, setOk] = useState<"" | "expositor" | "faixa">("")
    const emCasa = CORES_EM_CASA.includes(faixa)

    return (
        <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-industrial-200 p-6 flex flex-col">
                <p className="font-black uppercase tracking-tight">{PRODUTOS["expositor-faixas"].nome}</p>
                <p className="text-sm text-industrial-500 mt-2 flex-1">Para pendurar as faixas que já passaram pela cintura. Cada graduação ganha um lugar na parede.</p>
                <div className="flex items-center justify-between mt-6">
                    <p className="text-2xl font-black">{reais(PRODUTOS["expositor-faixas"].centavos)}</p>
                    <button type="button" onClick={() => { adicionar({ produto: "expositor-faixas", quantidade: 1 }); setOk("expositor") }}
                        className="bg-industrial-950 text-white hover:bg-industrial-800 font-black uppercase tracking-widest text-[11px] px-5 h-11 rounded-lg">
                        {ok === "expositor" ? "No carrinho" : "Adicionar"}
                    </button>
                </div>
            </div>
            <div className="rounded-2xl border border-industrial-200 p-6 flex flex-col">
                <p className="font-black uppercase tracking-tight">Trocou de faixa? Compre só a nova</p>
                <p className="text-sm text-industrial-500 mt-2">A faixa encaixa no kimono que você já tem.</p>
                <div className="flex flex-wrap gap-2 mt-4">
                    {(Object.keys(ARTES) as Arte[]).map(a => (
                        <Opcao key={a} ativo={arte === a} onClick={() => { setArte(a); if (!FAIXAS[a].includes(faixa)) setFaixa(FAIXAS[a][0]); setOk("") }}>
                            <span className="capitalize">{ARTES[a]}</span>
                        </Opcao>
                    ))}
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                    {FAIXAS[arte].map(c => (
                        <Opcao key={c} ativo={faixa === c} onClick={() => { setFaixa(c); setOk("") }} cor={c}>
                            <span className="capitalize">{nomeCorFaixa(c)}</span>
                        </Opcao>
                    ))}
                </div>
                <p className="text-xs text-industrial-500 mt-3">Produção em até {emCasa ? PRAZO_EM_CASA : PRAZO_COMPRAR_COR} dias úteis.</p>
                <div className="flex items-center justify-between mt-6">
                    <p className="text-2xl font-black">{reais(PRODUTOS["faixa-avulsa"].centavos)}</p>
                    <button type="button" onClick={() => { adicionar({ produto: "faixa-avulsa", arte, faixa, quantidade: 1 }); setOk("faixa") }}
                        className="bg-industrial-950 text-white hover:bg-industrial-800 font-black uppercase tracking-widest text-[11px] px-5 h-11 rounded-lg">
                        {ok === "faixa" ? "No carrinho" : "Adicionar"}
                    </button>
                </div>
            </div>
        </div>
    )
}
