import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import {
    ArrowRight,
    Building2,
    ClipboardCheck,
    Download,
    Factory,
    FileText,
    Landmark,
    MessageCircle,
    ShieldCheck,
    Truck,
    Waves,
    Wrench,
} from "lucide-react"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { SeoProductGallery } from "@/components/seo/seo-product-gallery"
import { SchemaOrg } from "@/components/seo/schema-org"
import { FloatingWhatsApp } from "@/components/ui/floating-whatsapp"
import { WhatsAppLink } from "@/components/ui/whatsapp-link"
import { TrackedContactLink } from "@/lib/lead-tracking"
import { createSeoImage } from "@/lib/seo/images"
import {
    SITE_URL,
    createBreadcrumbSchema,
    createFaqSchema,
    createImageSchemas,
    createItemListSchema,
    createSchemaGraph,
    createWebPageSchema,
} from "@/lib/seo/schema"

const pageUrl = "https://bebiluminacao.com.br/produtos/poste-metalico-galvanizado"
const pageDescription =
    "Poste metálico galvanizado e poste de aço galvanizado para iluminação pública, condomínios, loteamentos e industrias. Solicite orçamento técnico."
const whatsappMessage =
    "Olá, vim pela página de poste metálico galvanizado e quero solicitar um orçamento técnico."
const heroImage = "/images/seo/postes-metalicos/estacionamento-industrial-postes-retos.jpg"
const productGallery = [
    createSeoImage("posteMetalicoGalvanizadoInstaladoAreaExterna", {
        alt: "Poste metálico galvanizado instalado em área externa com luminária",
        title: "Poste galvanizado instalado",
    }),
    createSeoImage("posteMetalicoGalvanizadoSuporteEquipamentoUrbano", {
        alt: "Poste metálico galvanizado com suporte para equipamento em área urbana",
        title: "Poste galvanizado com suporte",
    }),
    createSeoImage("posteRetoAvenidaDia", {
        alt: "Poste metálico galvanizado reto para avenida e iluminação pública",
        title: "Poste galvanizado reto",
    }),
    createSeoImage("posteRetoAvenidaNoite", {
        alt: "Poste metálico galvanizado em avenida iluminada a noite",
        title: "Poste galvanizado em avenida",
    }),
    createSeoImage("viaPublicaPostesRetosDoisLados", {
        alt: "Postes metálicos galvanizados em via pública com iluminação nos dois sentidos",
        title: "Postes galvanizados em via pública",
    }),
    createSeoImage("estacionamentoNoturnoPosteReto", {
        alt: "Poste metálico galvanizado para estacionamento externo durante a noite",
        title: "Postes galvanizados em estacionamento",
    }),
]

export const metadata: Metadata = {
    title: {
        absolute: "Poste Metálico Galvanizado e de Aço | B&B",
    },
    description: pageDescription,
    alternates: {
        canonical: pageUrl,
    },
    openGraph: {
        title: "Poste Metálico Galvanizado e de Aço | B&B",
        description: pageDescription,
        url: pageUrl,
        type: "website",
        images: [
            {
                url: `https://bebiluminacao.com.br${heroImage}`,
                width: 1200,
                height: 630,
                alt: "Postes metálicos galvanizados para iluminação",
            },
        ],
    },
}

const highlights = [
    {
        title: "Proteção contra corrosão",
        description: "Acabamento indicado para projetos externos e ambientes que exigem maior resistência operacional.",
        icon: ShieldCheck,
    },
    {
        title: "Compra sob especificação",
        description: "Modelo, altura, fixação e acabamento devem seguir aplicação, memorial técnico e condição da obra.",
        icon: ClipboardCheck,
    },
    {
        title: "Aplicação B2B",
        description: "Postes para iluminação pública, loteamentos, condomínios, estacionamentos e áreas industriais.",
        icon: Building2,
    },
    {
        title: "Atendimento nacional",
        description: "Fabrica em Goiânia como prova operacional, com atendimento comercial para todo o Brasil.",
        icon: Truck,
    },
]

const useCases = [
    {
        title: "Iluminação pública",
        description: "Vias, avenidas, praças e obras urbanas que exigem padrão técnico, repetibilidade e durabilidade.",
        href: "/postes-para-iluminacao-publica",
        icon: Landmark,
    },
    {
        title: "Loteamentos e condomínios",
        description: "Projetos em volume que precisam combinar padrão visual, acabamento e prazo de fornecimento.",
        href: "/postes-metalicos",
        icon: Building2,
    },
    {
        title: "Áreas industriais",
        description: "Pátios, docas, estacionamentos, galpões e circulação interna em ambientes de uso intenso.",
        href: "/postes-metalicos",
        icon: Factory,
    },
]

const specificationRows = [
    ["Produto", "Poste metálico ou poste de aço com acabamento galvanizado, definido conforme modelo, aplicação e memorial técnico."],
    ["Modelos", "Reto, teleconico, curvo simples, curvo duplo ou solução sob especificação do projeto."],
    ["Fixação", "Engastado, flangeado, base e chumbadores conforme projeto civil e condição de instalação."],
    ["Uso", "Iluminação pública, loteamentos, condomínios, industrias, pátios, estacionamentos e áreas externas."],
    ["Acabamento", "Galvanização e, quando necessário, pintura complementar conforme padrão visual e ambiente."],
    ["Compra", "Orçamento com modelo, quantidade, cidade/UF, prazo, fixação, acabamento e documentos disponíveis."],
]

const searchIntentRows = [
    ["Poste metálico galvanizado", "Busca produto/acabamento; precisa explicar durabilidade, ambiente, modelos e cotação."],
    ["Poste de aço galvanizado", "Busca material e proteção; precisa conectar aço, galvanização e uso externo."],
    ["Postes metálicos galvanizados", "Busca compra em volume; precisa organizar modelos, aplicações e entrega nacional."],
    ["Poste galvanizado para iluminação pública", "Busca aplicação urbana; precisa conectar luminária, altura, fixação e memorial."],
    ["Galvanização NBR 6323", "Busca referencia técnica; confirmar aplicação no memorial e no escopo do acabamento."],
]

const standardsRows = [
    ["NBR 6323", "Referencia para galvanização a fogo quando o projeto específica esse acabamento em produto de aço."],
    ["NBR 14744", "Referencia para postes de aço quando aplicável ao escopo do produto e especificação da obra."],
    ["Memorial técnico", "Documento que deve prevalecer para altura, fixação, acabamento, luminária, cargas e padrão visual."],
    ["Ambiente externo", "Umidade, intempéries, agentes corrosivos e manutenção esperada ajudam a decidir o acabamento."],
    ["Compatibilidade", "Base, chumbador, braço, luminária e pintura complementar precisam ser avaliados como conjunto."],
]

const comparisonRows = [
    [
        "Galvanizado",
        "Quando o projeto prioriza proteção contra corrosão em ambiente externo.",
        "Indicado para obras que precisam de maior durabilidade operacional.",
    ],
    [
        "Pintado",
        "Quando a prioridade e padronização visual, cor ou identidade do empreendimento.",
        "Pode ser suficiente em ambientes menos agressivos, conforme especificação técnica.",
    ],
    [
        "Galvanizado + pintura",
        "Quando o projeto combina proteção e acabamento visual.",
        "Deve ser definido conforme memorial, compatibilidade de processo e padrão da obra.",
    ],
]

const modelOptions = [
    {
        title: "Poste reto galvanizado",
        description: "Opção objetiva para pátios, estacionamentos, áreas industriais e layouts de iluminação direta.",
        href: "/postes-metalicos",
    },
    {
        title: "Poste teleconico galvanizado",
        description: "Modelo usado em vias, loteamentos, condomínios e aplicações urbanas com exigência técnica.",
        href: "/produtos/poste-teleconico",
    },
    {
        title: "Poste curvo duplo galvanizado",
        description: "Aplicação para avenidas, canteiros e áreas que precisam iluminar dois sentidos.",
        href: "/produtos/poste-curvo-duplo",
    },
]

const buyingSteps = [
    {
        title: "1. Definir ambiente",
        description: "Informe se o poste será usado em via, condomínio, loteamento, estacionamento, industria ou área externa.",
    },
    {
        title: "2. Escolher modelo",
        description: "Reto, teleconico, curvo simples, curvo duplo ou outro formato conforme necessidade luminotecnica.",
    },
    {
        title: "3. Confirmar fixação",
        description: "Engastado ou flangeado conforme fundação, base, chumbadores e condição civil da instalação.",
    },
    {
        title: "4. Validar acabamento",
        description: "Galvanizado, pintado ou combinado conforme ambiente, padrão visual, memorial e prazo.",
    },
]

const internalLinks = [
    ["Postes metálicos", "/postes-metalicos"],
    ["Poste curvo simples", "/produtos/poste-curvo-simples"],
    ["Poste curvo duplo", "/produtos/poste-curvo-duplo"],
    ["Poste teleconico", "/produtos/poste-teleconico"],
    ["Postes para iluminação pública", "/postes-para-iluminacao-publica"],
    ["Suporte para luminária pública", "/produtos/suporte-para-luminaria-publica"],
    ["Chumbador para poste metálico", "/produtos/chumbador-para-poste-metalico"],
    ["Poste galvanizado ou pintado", "/blog/poste-galvanizado-ou-pintado"],
    ["Poste flangeado ou engastado", "/blog/poste-flangeado-ou-engastado"],
    ["Altura de poste para iluminação pública", "/blog/altura-de-poste-para-iluminacao-publica"],
    ["Normas para postes de iluminação", "/blog/normas-para-postes-de-iluminacao"],
    ["Pintura eletrostática", "/servicos/pintura-eletrostatica"],
    ["Catálogos e downloads", "/downloads"],
    ["Obras realizadas", "/obras"],
]

const downloadLinks = [
    {
        title: "Datasheet poste reto",
        href: "/downloads/datasheets/DATASHEET-BB-POSTE-RETO.pdf",
    },
    {
        title: "Datasheet poste curvo simples",
        href: "/downloads/datasheets/DATASHEET-BB-POSTE-CURVO-SIMPLES.pdf",
    },
    {
        title: "Datasheet poste curvo duplo",
        href: "/downloads/datasheets/DATASHEET-BB-POSTE-CURVO-DUPLO.pdf",
    },
]

const faq = [
    {
        question: "O que é um poste metálico galvanizado?",
        answer:
            "E um poste de aço que recebe acabamento galvanizado para aumentar a proteção contra corrosão, especialmente em aplicações externas e ambientes mais exigentes.",
    },
    {
        question: "Poste galvanizado e melhor que poste pintado?",
        answer:
            "Depende do ambiente e do objetivo do projeto. A galvanização prioriza proteção contra corrosão. A pintura prioriza padrão visual e pode ser complementar quando o memorial pedir acabamento especifico.",
    },
    {
        question: "A B&B fabrica postes galvanizados sob medida?",
        answer:
            "A B&B fabrica postes metálicos sob especificação. A confirmação de modelo, acabamento, fixação e prazos deve ser feita no orçamento técnico.",
    },
    {
        question: "Quais dados enviar para cotar poste metálico galvanizado?",
        answer:
            "Envie aplicação, modelo desejado, altura aproximada, quantidade, cidade e UF, tipo de fixação, acabamento esperado, prazo e desenho ou memorial técnico se houver.",
    },
    {
        question: "A página substitui uma especificação de engenharia?",
        answer:
            "Não. A página orienta a compra e a conversa comercial. A especificação final deve respeitar projeto, memoriais, local de instalação e requisitos técnicos da obra.",
    },
]

function getSchema() {
    return createSchemaGraph([
        createWebPageSchema({
            url: pageUrl,
            name: "Poste Metálico Galvanizado",
            description: pageDescription,
            image: heroImage,
        }),
        createBreadcrumbSchema(pageUrl, [
            { name: "Inicio", item: SITE_URL },
            { name: "Produtos", item: `${SITE_URL}/produtos` },
            { name: "Poste Metálico Galvanizado", item: pageUrl },
        ]),
        createItemListSchema({
            id: `${pageUrl}#aplicacoes`,
            name: "Aplicações de poste metálico galvanizado",
            items: useCases.map((item) => ({
                name: item.title,
                description: item.description,
                url: item.href,
            })),
        }),
        ...createImageSchemas(productGallery),
        createFaqSchema(pageUrl, faq),
    ])
}

function SectionLabel({ children }: { children: ReactNode }) {
    return (
        <p className="text-[11px] font-black uppercase tracking-[0.24em] text-accent-dark">
            {children}
        </p>
    )
}

export default function PosteMetalicoGalvanizadoPage() {
    return (
        <main className="min-h-screen bg-white text-industrial-950">
            <SchemaOrg id="poste-metalico-galvanizado-schema" data={getSchema()} />
            <Header />
            <div className="hidden md:block">
                <FloatingWhatsApp
                    message={whatsappMessage}
                    eventLabel="Solicitar orçamento de poste metálico galvanizado"
                    eventSource="floating_poste_metalico_galvanizado"
                />
            </div>

            <section className="relative overflow-hidden bg-industrial-950 pt-28 md:pt-36">
                <div className="absolute inset-0" aria-hidden="true">
                    <Image
                        src={heroImage}
                        alt=""
                        fill
                        priority
                        className="object-cover opacity-85 md:opacity-100"
                        sizes="100vw"
                        style={{ objectPosition: "center center" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-industrial-950/94 via-industrial-950/62 to-industrial-950/12" />
                    <div className="absolute inset-0 bg-gradient-to-t from-industrial-950/62 via-industrial-950/10 to-transparent" />
                </div>

                <div className="container relative z-10 mx-auto px-4 pb-20 pt-12 md:pb-28">
                    <div className="max-w-4xl">
                        <div className="mb-6 inline-flex items-center gap-3 border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.22em] text-white rounded-md">
                            <ShieldCheck className="size-4 text-accent-premium" aria-hidden="true" />
                            Acabamento técnico para uso externo
                        </div>
                        <h1 className="max-w-4xl text-4xl font-black uppercase leading-[0.95] tracking-tight text-white md:text-6xl lg:text-7xl">
                            Poste Metálico Galvanizado
                        </h1>
                        <p className="mt-8 max-w-3xl text-base font-medium leading-relaxed text-industrial-200 md:text-xl">
                            Poste metálico galvanizado para iluminação pública, loteamentos, condomínios,
                            estacionamentos e áreas industriais, com orientação para modelo, fixação, acabamento e
                            orçamento técnico.
                        </p>
                        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                            <WhatsAppLink
                                message={whatsappMessage}
                                eventLabel="Solicitar orçamento de poste metálico galvanizado"
                                eventSource="hero_poste_metalico_galvanizado"
                                className="inline-flex h-14 items-center justify-center gap-3 bg-accent-premium px-7 text-xs font-black uppercase tracking-widest text-industrial-950 transition-colors hover:bg-yellow-300 rounded-lg"
                                aria-label="Solicitar orçamento de poste metálico galvanizado pelo WhatsApp"
                            >
                                <MessageCircle className="size-5" aria-hidden="true" />
                                Solicitar orçamento
                            </WhatsAppLink>
                            <Link
                                href="/downloads"
                                className="inline-flex h-14 items-center justify-center gap-3 border border-white/25 px-7 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-industrial-950 rounded-lg"
                            >
                                <Download className="size-5" aria-hidden="true" />
                                Baixar catálogos
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-b border-industrial-200 bg-industrial-50 py-8">
                <div className="container mx-auto grid gap-4 px-4 md:grid-cols-4">
                    {highlights.map((item) => {
                        const Icon = item.icon
                        return (
                            <div key={item.title} className="flex items-start gap-4 bg-white p-5 rounded-2xl">
                                <div className="flex size-11 shrink-0 items-center justify-center bg-industrial-950 text-accent-premium rounded-lg">
                                    <Icon className="size-5" aria-hidden="true" />
                                </div>
                                <div>
                                    <h2 className="text-sm font-black uppercase tracking-widest">{item.title}</h2>
                                    <p className="mt-2 text-sm leading-relaxed text-industrial-600">{item.description}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </section>

            <section className="py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
                    <div className="space-y-6">
                        <SectionLabel>Acabamento e especificação</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Quando escolher poste galvanizado
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600 md:text-lg">
                            A galvanização entra quando o projeto precisa aumentar a proteção do aço contra corrosão,
                            principalmente em aplicações externas, áreas expostas e ambientes que pedem maior cuidado de
                            durabilidade.
                        </p>
                        <p className="text-base leading-relaxed text-industrial-600 md:text-lg">
                            A decisão final deve considerar modelo do poste, ambiente, fixação, padrão visual,
                            especificação da obra e prazo. Por isso a página trata o tema como compra técnica, não como
                            produto de prateleira.
                        </p>
                    </div>

                    <div className="grid gap-4">
                        {specificationRows.map(([label, value]) => (
                            <div key={label} className="grid border border-industrial-200 md:grid-cols-[180px_1fr] rounded-2xl overflow-hidden">
                                <div className="bg-industrial-50 px-5 py-4 text-xs font-black uppercase tracking-widest text-industrial-600">
                                    {label}
                                </div>
                                <div className="px-5 py-4 text-sm font-medium leading-relaxed text-industrial-800">
                                    {value}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-industrial-50 py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Intenção comercial</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Buscas que a página de galvanizado precisa responder
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            O termo galvanizado mistura produto, material, acabamento e norma. A página precisa separar
                            cada intenção para orientar compras, engenharia e obra sem criar página duplicada.
                        </p>
                    </div>
                    <div className="overflow-hidden border border-industrial-200 bg-white rounded-2xl">
                        {searchIntentRows.map(([term, answer]) => (
                            <div key={term} className="grid border-b border-industrial-200 last:border-b-0 md:grid-cols-[250px_1fr]">
                                <div className="bg-white px-5 py-4 text-xs font-black uppercase tracking-widest text-industrial-600">
                                    {term}
                                </div>
                                <div className="px-5 py-4 text-sm font-medium leading-relaxed text-industrial-800">
                                    {answer}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Norma e memorial</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Galvanização precisa ser confirmada no escopo técnico
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            A decisão de galvanizar deve vir do ambiente, do memorial e do uso esperado. A B&B orienta a
                            compra, mas a especificação final precisa respeitar os documentos da obra.
                        </p>
                    </div>
                    <div className="overflow-hidden border border-industrial-200 rounded-2xl">
                        {standardsRows.map(([label, value]) => (
                            <div key={label} className="grid border-b border-industrial-200 last:border-b-0 md:grid-cols-[200px_1fr]">
                                <div className="bg-industrial-50 px-5 py-4 text-xs font-black uppercase tracking-widest text-industrial-600">
                                    {label}
                                </div>
                                <div className="px-5 py-4 text-sm font-medium leading-relaxed text-industrial-800">
                                    {value}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-industrial-950 py-20 text-white md:py-28">
                <div className="container mx-auto px-4">
                    <div className="mb-12 max-w-3xl space-y-5">
                        <SectionLabel>Comparativo</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Galvanizado, pintado ou combinado
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-300">
                            A melhor escolha não é uma regra única. O acabamento precisa seguir ambiente, memoriais,
                            padrão visual, manutenção esperada e requisitos do projeto.
                        </p>
                    </div>
                    <div className="overflow-hidden border border-white/15 rounded-2xl">
                        {comparisonRows.map(([option, use, note]) => (
                            <div key={option} className="grid border-b border-white/15 last:border-b-0 md:grid-cols-[220px_1fr_1fr]">
                                <div className="bg-white/10 px-5 py-5 text-xs font-black uppercase tracking-widest text-accent-premium">
                                    {option}
                                </div>
                                <div className="px-5 py-5 text-sm font-medium leading-relaxed text-industrial-200">
                                    {use}
                                </div>
                                <div className="px-5 py-5 text-sm font-medium leading-relaxed text-industrial-200">
                                    {note}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 md:py-28">
                <div className="container mx-auto px-4">
                    <div className="mb-12 max-w-3xl space-y-5">
                        <SectionLabel>Modelos aplicáveis</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            O acabamento acompanha o projeto do poste
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            A página de galvanizado não substitui as páginas de modelo. Ela ajuda a definir o acabamento
                            correto depois que a geometria, a aplicação e a fixação estão encaminhadas.
                        </p>
                    </div>
                    <div className="grid gap-5 md:grid-cols-3">
                        {modelOptions.map((model) => (
                            <Link
                                key={model.title}
                                href={model.href}
                                className="group border border-industrial-200 p-7 transition-colors hover:border-industrial-950 rounded-2xl"
                            >
                                <h3 className="text-lg font-black uppercase tracking-tight text-industrial-950">
                                    {model.title}
                                </h3>
                                <p className="mt-4 text-sm leading-relaxed text-industrial-600">{model.description}</p>
                                <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-industrial-950">
                                    Ver contexto
                                    <ArrowRight className="size-4 text-accent-dark transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <SeoProductGallery
                title="Galeria de poste metálico galvanizado"
                description="Imagens para reforçar aplicações externas em vias, estacionamentos e áreas industriais, onde o acabamento galvanizado costuma entrar como requisito de durabilidade."
                images={productGallery}
            />

            <section className="bg-industrial-50 py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Compra técnica</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Dados mínimos para cotação
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            Para evitar comparação errada de preço, a B&B precisa entender uso, quantidade, local de
                            entrega, modelo, acabamento e fixação antes de fechar a proposta.
                        </p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                        {buyingSteps.map((step) => (
                            <div key={step.title} className="border border-industrial-200 bg-white p-6 rounded-2xl">
                                <div className="mb-5 flex size-12 items-center justify-center bg-industrial-950 text-accent-premium rounded-lg">
                                    <Wrench className="size-6" aria-hidden="true" />
                                </div>
                                <h3 className="text-base font-black uppercase tracking-tight text-industrial-950">
                                    {step.title}
                                </h3>
                                <p className="mt-3 text-sm leading-relaxed text-industrial-600">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 md:py-28">
                <div className="container mx-auto px-4">
                    <div className="mb-12 max-w-3xl space-y-5">
                        <SectionLabel>Aplicações</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Onde o galvanizado costuma entrar
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            O acabamento galvanizado e mais relevante quando a obra combina exposição externa, exigência
                            de durabilidade e necessidade de reduzir riscos de corrosão ao longo do uso.
                        </p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-4">
                        {useCases.map((card) => {
                            const Icon = card.icon
                            return (
                                <Link
                                    key={card.title}
                                    href={card.href}
                                    className="group border border-industrial-200 p-6 transition-colors hover:border-industrial-950 rounded-2xl"
                                >
                                    <div className="mb-6 flex size-12 items-center justify-center bg-industrial-950 text-accent-premium rounded-lg">
                                        <Icon className="size-6" aria-hidden="true" />
                                    </div>
                                    <h3 className="text-base font-black uppercase tracking-tight text-industrial-950">
                                        {card.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-industrial-600">{card.description}</p>
                                    <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-industrial-950">
                                        Ver aplicação
                                        <ArrowRight className="size-4 text-accent-dark transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                    </span>
                                </Link>
                            )
                        })}
                    </div>
                </div>
            </section>

            <section className="bg-industrial-950 py-20 text-white md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Downloads</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Catálogos para conversa técnica
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-300">
                            Use os materiais como ponto de partida. O acabamento galvanizado deve ser confirmado no
                            orçamento conforme modelo e especificação.
                        </p>
                    </div>
                    <div className="grid gap-4">
                        {downloadLinks.map((download) => (
                            <TrackedContactLink
                                key={download.href}
                                href={download.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                channel="download"
                                eventSource="produto_poste_metalico_galvanizado"
                                eventLabel={download.title}
                                extraPayload={{ download_type: "datasheet" }}
                                className="group flex items-center justify-between gap-5 border border-white/15 bg-white/5 p-5 transition-colors hover:bg-white hover:text-industrial-950 rounded-lg"
                            >
                                <span className="text-sm font-black uppercase tracking-widest">{download.title}</span>
                                <Download className="size-5 text-accent-premium transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                            </TrackedContactLink>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="space-y-5">
                        <SectionLabel>Perguntas frequentes</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Duvidas sobre poste galvanizado
                        </h2>
                    </div>
                    <div className="space-y-4">
                        {faq.map((item) => (
                            <div key={item.question} className="border border-industrial-200 p-6 rounded-2xl">
                                <h3 className="text-base font-black uppercase tracking-tight text-industrial-950">
                                    {item.question}
                                </h3>
                                <p className="mt-3 text-sm leading-relaxed text-industrial-600">{item.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-industrial-50 py-20 md:py-28">
                <div className="container mx-auto px-4">
                    <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
                        <div className="space-y-5">
                            <SectionLabel>Próximo passo</SectionLabel>
                            <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                                Solicite cotação com especificação clara
                            </h2>
                            <p className="text-base leading-relaxed text-industrial-600">
                                Envie modelo, quantidade, cidade/UF, tipo de fixação, acabamento esperado e prazo. Se
                                houver memorial, desenho ou luminária definida, envie também.
                            </p>
                            <div className="flex flex-col gap-4 sm:flex-row">
                                <WhatsAppLink
                                    message={whatsappMessage}
                                    eventLabel="Solicitar cotação de poste metálico galvanizado"
                                    eventSource="final_poste_metalico_galvanizado"
                                    className="inline-flex h-14 items-center justify-center gap-3 bg-industrial-950 px-7 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-accent-premium hover:text-industrial-950 rounded-lg"
                                    aria-label="Solicitar cotação de poste metálico galvanizado pelo WhatsApp"
                                >
                                    <MessageCircle className="size-5" aria-hidden="true" />
                                    Solicitar cotação
                                </WhatsAppLink>
                                <Link
                                    href="/postes-metalicos"
                                    className="inline-flex h-14 items-center justify-center gap-3 border border-industrial-300 px-7 text-xs font-black uppercase tracking-widest text-industrial-950 transition-colors hover:border-industrial-950 rounded-lg"
                                >
                                    <FileText className="size-5" aria-hidden="true" />
                                    Ver postes metálicos
                                </Link>
                            </div>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {internalLinks.map(([label, href]) => (
                                <Link
                                    key={href}
                                    href={href}
                                    className="group flex items-center justify-between gap-4 border border-industrial-200 bg-white p-5 text-sm font-black uppercase tracking-widest text-industrial-950 transition-colors hover:border-industrial-950 rounded-lg"
                                >
                                    <span>{label}</span>
                                    <ArrowRight className="size-4 text-accent-dark transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    )
}
