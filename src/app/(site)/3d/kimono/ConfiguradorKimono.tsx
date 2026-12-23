"use client"

import { useState } from "react"
import Image from "next/image"
import { Rubik } from "next/font/google"
import Link from "next/link"
import { Check, ShoppingBag } from "lucide-react"
import {
    ARTES, CORES_KIMONO, CORES_EM_CASA, FAIXAS, HEX, NOME_MAX, PRAZO_COMPRAR_COR, PRAZO_EM_CASA, PRODUTOS,
    nomeCorFaixa, normalizarNome, prazoDiasUteis, reais, validarItem, type Arte, type Cor, type ItemCarrinho,
} from "@/lib/loja3d/catalogo"
import { useCarrinho } from "../CarrinhoProvider"

const rubik = Rubik({ subsets: ["latin"], weight: "700" })

// Imagens simuladas a partir do arquivo que vai para a impressora (~/Projetos/3D/bonecos/kimono-fantoy/render/cena.py).
// Duas camadas com a mesma câmera: o kimono (com a sombra da faixa) e a faixa recortada por cima.
const FOTOS = "/3d/kimono"
const LARGURA_NOME = 215 // largura útil da plaquinha no quadro de 1000 x 1250

export function Previa({ kimono, faixa, nome }: { kimono: Cor; faixa: Cor; nome: string }) {
    const texto = (nome || "Seu nome").toUpperCase()
    const corpo = Math.min(44, LARGURA_NOME / ([...texto].length * 0.74))
    return (
        <div role="img" aria-label={`Prévia: kimono ${kimono}, faixa ${nomeCorFaixa(faixa)}${nome ? `, nome ${nome}` : ""}`} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-industrial-100">
            <Image src={`${FOTOS}/k-${kimono}.webp`} alt="" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
            <Image src={`${FOTOS}/f-${faixa}.webp`} alt="" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
            <svg viewBox="0 0 1000 1250" className="absolute inset-0 size-full" aria-hidden="true">
                <text transform="matrix(1 -0.046 0.002 1 524.4 955.6)" textAnchor="middle" dominantBaseline="central" fontSize={corpo} fill={nome ? "#1B1512" : "#1B151280"} className={rubik.className}>{texto}</text>
            </svg>
        </div>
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
            <div className="lg:sticky lg:top-24">
                <Previa kimono={corKimono} faixa={faixa} nome={n.ok ? n.nome : ""} />
                <p className="text-center text-xs text-industrial-500 mt-3">Imagem simulada a partir do arquivo de impressão. Planta e livros não acompanham.</p>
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
                        {tocouNome && !n.ok ? n.erro : `Até ${NOME_MAX} caracteres (${[...nome.trim()].length}/${NOME_MAX}). Sai em letras maiúsculas na plaquinha.`}
                    </p>
                </Passo>

                <div className="rounded-2xl border-2 border-industrial-950 p-6 space-y-4">
                    <div className="flex items-baseline justify-between gap-4">
                        <div>
                            <p className="font-black uppercase tracking-tight">{PRODUTOS["kit-kimono"].nome}</p>
                            <p className="text-sm text-industrial-500">Busto do kimono + faixa + base com o nome</p>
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
            <div className="rounded-2xl border border-industrial-200 bg-white p-6 flex flex-col">
                <div className="relative aspect-[5/4] rounded-xl overflow-hidden mb-5">
                    <Image src={`${FOTOS}/expositor.webp`} alt="Kimono em miniatura ao lado do expositor em forma de portal japonês, com sete faixas da branca à marrom" fill sizes="(min-width: 768px) 460px, 100vw" className="object-cover" />
                </div>
                <p className="font-black uppercase tracking-tight">{PRODUTOS["expositor-faixas"].nome}</p>
                <p className="text-sm text-industrial-500 mt-2 flex-1">Um portal japonês em miniatura para pendurar as faixas. Tem lugar para sete. Kimono e faixas da foto são vendidos à parte.</p>
                <div className="flex items-center justify-between mt-6">
                    <p className="text-2xl font-black">{reais(PRODUTOS["expositor-faixas"].centavos)}</p>
                    <button type="button" onClick={() => { adicionar({ produto: "expositor-faixas", quantidade: 1 }); setOk("expositor") }}
                        className="bg-industrial-950 text-white hover:bg-industrial-800 font-black uppercase tracking-widest text-[11px] px-5 h-11 rounded-lg">
                        {ok === "expositor" ? "No carrinho" : "Adicionar"}
                    </button>
                </div>
            </div>
            <div className="rounded-2xl border border-industrial-200 bg-white p-6 flex flex-col">
                <p className="font-black uppercase tracking-tight">Trocou de faixa? Compre só a nova</p>
                <p className="text-sm text-industrial-500 mt-2">Para o expositor ou para trocar no kimono que você já tem.</p>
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
