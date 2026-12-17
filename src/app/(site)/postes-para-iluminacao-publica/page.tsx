import { FAQ_O_QUE_FABRICA, FAQ_O_QUE_NAO_FABRICA } from "@/lib/seo/faq-fabricacao"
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
    MapPin,
    MessageCircle,
    Ruler,
    ShieldCheck,
    Truck,
    Zap,
} from "lucide-react"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { SchemaOrg } from "@/components/seo/schema-org"
import { FloatingWhatsApp } from "@/components/ui/floating-whatsapp"
import { WhatsAppLink } from "@/components/ui/whatsapp-link"
import { getPortfolioProjects, getProducts } from "@/lib/data"
import { getPrimaryCatalogProducts } from "@/lib/catalog-curation"
import {
    SITE_URL,
    createBreadcrumbSchema,
    createFaqSchema,
    createImageSchemas,
    createItemListSchema,
    createSchemaGraph,
    createWebPageSchema,
} from "@/lib/seo/schema"
import { createSeoImage } from "@/lib/seo/images"

export const dynamic = "force-dynamic"

const pageUrl = "https://bebiluminacao.com.br/postes-para-iluminacao-publica"
const pageDescription =
    "Postes para iluminação pública direto da fabrica: modelos retos, teleconicos, curvos, braços e suportes com NBR, catalogo e orçamento técnico."
const whatsappMessage =
    "Olá, vim pela página de postes para iluminação pública e quero solicitar um orçamento técnico."
const heroImage = "/images/seo/postes-metalicos/via-iluminada-poste-teleconico-reto.webp"

export const metadata: Metadata = {
    title: {
        absolute: "Postes para Iluminação Pública | Fabrica B&B",
    },
    description: pageDescription,
    alternates: {
        canonical: pageUrl,
    },
    openGraph: {
        title: "Postes para Iluminação Pública | Fabrica B&B",
        description: pageDescription,
        url: pageUrl,
        type: "website",
        images: [
            {
                url: `https://bebiluminacao.com.br${heroImage}`,
                width: 1200,
                height: 630,
                alt: "Poste teleconico reto para iluminação pública em via urbana",
            },
        ],
    },
}

const requirements = [
    {
        title: "Aplicação urbana",
        description: "Vias, avenidas, praças, loteamentos, estacionamentos públicos e áreas institucionais.",
        icon: Landmark,
    },
    {
        title: "Especificação técnica",
        description: "Apoio para definir modelo, altura, avanço, fixação, acabamento e quantidade.",
        icon: ClipboardCheck,
    },
    {
        title: "Fabricacao própria",
        description: "Origem fabril em Goiânia como prova operacional, com atendimento comercial nacional.",
        icon: Factory,
    },
    {
        title: "Entrega por projeto",
        description: "Fornecimento orientado por cidade, UF, prazo, volume, logística e necessidade da obra.",
        icon: Truck,
    },
]

const applications = [
    {
        title: "Vias e avenidas",
        description: "Postes retos, teleconicos, curvos simples ou duplos conforme largura da via e distribuição luminosa.",
        icon: MapPin,
    },
    {
        title: "Praças e parques",
        description: "Modelos ornamentais ou urbanos para áreas de convivência, circulação e segurança visual.",
        icon: Landmark,
    },
    {
        title: "Loteamentos",
        description: "Padronização de modelos, repetibilidade de fornecimento e suporte para compras em volume.",
        icon: Building2,
    },
    {
        title: "Áreas institucionais",
        description: "Postes para escolas, hospitais, estacionamentos, pátios e equipamentos públicos.",
        icon: ShieldCheck,
    },
]

const decisionRows = [
    ["Via local", "Poste reto, teleconico ou curvo simples", "Altura, afastamento, tipo de luminária e fixação"],
    ["Avenida", "Poste curvo duplo ou teleconico", "Canteiro central, dois sentidos e volume de trafego"],
    ["Praça", "Poste ornamental, reto ou decorativo", "Circulação de pessoas, paisagismo e identidade visual"],
    ["Loteamento", "Poste teleconico ou padrão urbano", "Repetibilidade, prazo, quantidade e padronização"],
    ["Estacionamento publico", "Poste reto ou teleconico", "Area de cobertura, altura e interferências no piso"],
    ["Area institucional", "Poste sob especificação", "Ambiente, durabilidade, acabamento e manutenção"],
]

const technicalCatalogRows = [
    ["Poste reto para iluminação pública", "TR engastado ou flangeado", "Vias locais, estacionamentos, pátios e áreas institucionais"],
    ["Poste teleconico para iluminação pública", "TCS/TCD/TR conforme projeto", "Avenidas, loteamentos, condomínios e vias urbanas"],
    ["Poste curvo simples", "Avanço único para luminária", "Ruas, acessos, calcadas e laterais de vias"],
    ["Poste curvo duplo", "Dois avanços para luminárias", "Canteiros centrais, avenidas e áreas com dois sentidos"],
    ["Braço ou suporte para luminária pública", "NEX e suportes metálicos", "Compatibilização entre poste, luminária e projeto luminotecnico"],
]

const publicLightingIntentRows = [
    ["Postes para iluminação pública", "Busca aplicação; precisa conectar via, praça, loteamento, estacionamento e obra urbana."],
    ["Poste para iluminação pública", "Busca produto; precisa orientar modelo, altura, fixação, acabamento e luminária."],
    ["Fabrica de postes para iluminação pública", "Busca origem fabril; precisa provar produção, modelos, acabamento e entrega nacional."],
    ["Fornecedor de postes para iluminação pública", "Busca compra; precisa explicar quantidade, prazo, documentos, logística e suporte técnico."],
    ["Braços e suportes para luminária pública", "Busca conjunto; precisa conectar poste, luminária, avanço, carga e manutenção."],
    ["Normas para postes de iluminação", "Busca segurança técnica; precisa citar referencias e remeter ao memorial da obra."],
]

const complianceRows = [
    ["Material", "Aço carbono ou estrutural conforme desenho, memoriais e solicitação do projeto."],
    ["Acabamento", "Galvanização a fogo, pintura eletrostática ou combinação definida conforme ambiente e memorial."],
    ["Normas de referencia", "NBR 14744 para postes de aço e NBR 6323 para galvanização a fogo quando aplicável."],
    ["Fixação", "Postes engastados, flangeados, bases e chumbadores definidos conforme solo, obra civil e esforços previstos."],
    ["Documentação", "Catalogo, datasheet, desenho técnico, memorial e orientação para briefing de orçamento."],
]

const quoteData = [
    ["Local da obra", "Cidade, UF e tipo de ambiente: via, praça, loteamento, estacionamento ou pátio."],
    ["Modelo desejado", "Reto, teleconico, curvo simples, curvo duplo, ornamental ou estrutura especial."],
    ["Altura e luminária", "Altura aproximada, quantidade de luminárias, braco/suporte e necessidade de avanço."],
    ["Fixação", "Poste engastado, flangeado, base, chumbadores ou definição a partir do projeto civil."],
    ["Acabamento", "Galvanização, pintura eletrostática ou acabamento conforme memorial e ambiente."],
    ["Volume e prazo", "Quantidade, etapa da obra, previsão de entrega e documentos técnicos disponíveis."],
]

const relatedLines = [
    {
        title: "Poste teleconico",
        description: "Postes teleconicos e urbanos para vias, loteamentos e iluminação pública.",
        href: "/produtos/poste-teleconico",
    },
    {
        title: "Poste curvo duplo",
        description: "Postes especiais para projetos com maiores alturas, esforços e complexidade técnica.",
        href: "/produtos/poste-curvo-duplo",
    },
    {
        title: "Postes para praças",
        description: "Postes ornamentais para praças, parques, jardins e áreas urbanas com exigência visual.",
        href: "/postes-para-pracas",
    },
    {
        title: "Braços e suportes",
        description: "Braços, suportes e acessórios metálicos para compatibilização com luminárias.",
        href: "/produtos/braco-para-luminaria-publica",
    },
]

const heroProofs = [
    "Fabrica própria",
    "NBR 14744 e NBR 6323 quando aplicável",
    "Orçamento técnico para obras públicas e privadas",
]

const gallery = [
    createSeoImage("viaIluminadaPosteTeleconicoReto", {
        alt: "Poste teleconico reto para iluminação pública em via com trafego noturno",
        title: "Poste teleconico em via",
    }),
    createSeoImage("viaIluminadaPosteTeleconicoCurvo", {
        alt: "Postes teleconicos curvos para iluminação pública em via urbana",
        title: "Postes curvos em via",
    }),
    createSeoImage("pracaIluminadaPostesJardim", {
        alt: "Postes para iluminação pública em praça e área de convivência",
        title: "Praça iluminada",
    }),
    createSeoImage("avenidaDuasPistasIluminadaPostes", {
        alt: "Postes para iluminação pública em avenida de duas pistas",
        title: "Avenida iluminada",
    }),
]

const internalLinks = [
    ["Postes metálicos", "/postes-metalicos"],
    ["Postes para loteamentos", "/postes-para-loteamentos"],
    ["Postes para condomínios", "/postes-para-condominios"],
    ["Postes para praças", "/postes-para-pracas"],
    ["Postes para estacionamentos", "/postes-para-estacionamentos"],
    ["Altura de poste para iluminação pública", "/blog/altura-de-poste-para-iluminacao-publica"],
    ["Normas para postes de iluminação", "/blog/normas-para-postes-de-iluminacao"],
    ["Poste galvanizado ou pintado", "/blog/poste-galvanizado-ou-pintado"],
    ["Poste teleconico", "/produtos/poste-teleconico"],
    ["Poste teleconico ou reto", "/blog/poste-teleconico-ou-reto"],
    ["Poste flangeado ou engastado", "/blog/poste-flangeado-ou-engastado"],
    ["Poste curvo duplo", "/produtos/poste-curvo-duplo"],
    ["Braço para luminária pública", "/produtos/braco-para-luminaria-publica"],
    ["Suporte para luminária pública", "/produtos/suporte-para-luminaria-publica"],
    ["Chumbador para poste metálico", "/produtos/chumbador-para-poste-metalico"],
    ["Catálogos e downloads", "/downloads"],
]

const faq = [
    {
        question: "A B&B fabrica postes para iluminação pública?",
        answer:
            "Sim. A B&B fabrica postes metálicos para aplicações urbanas e orienta a especificação conforme ambiente, modelo, altura, fixação, acabamento, quantidade e prazo.",
    },
    FAQ_O_QUE_FABRICA,
    FAQ_O_QUE_NAO_FABRICA,
    {
        question: "Quais modelos podem ser usados em iluminação pública?",
        answer:
            "A escolha pode envolver postes retos, teleconicos, curvos simples, curvos duplos, ornamentais, braços e suportes. A aplicação define o modelo mais adequado.",
    },
    {
        question: "A página atende apenas projetos em Goiás?",
        answer:
            "Não. Goiânia e Goiás funcionam como prova de origem fabril. A estratégia comercial da B&B para postes de iluminação pública e nacional.",
    },
    {
        question: "O que enviar para cotar postes para iluminação pública?",
        answer:
            "Envie cidade e UF, tipo de via ou área, quantidade, altura desejada, luminária, tipo de fixação, acabamento, prazo e, se houver, projeto ou memorial técnico.",
    },
    {
        question: "A B&B ajuda a escolher acabamento e fixação?",
        answer:
            "Sim. O time comercial pode orientar a conversa técnica inicial para transformar a demanda em uma cotação mais clara para engenharia e compras.",
    },
    {
        question: "Postes de iluminação pública precisam seguir norma técnica?",
        answer:
            "Projetos de iluminação pública devem considerar requisitos técnicos, memoriais, ambiente, fixação, cargas e normas aplicáveis. A B&B orienta a cotação com referencias como NBR 14744 e NBR 6323 quando cabíveis ao produto e acabamento.",
    },
    {
        question: "Qual a diferença entre poste reto, curvo e teleconico para iluminação pública?",
        answer:
            "O poste reto atende aplicações objetivas e pátios; o curvo posiciona a luminária com avanço lateral; o teleconico combina rigidez, visual limpo e ampla aplicação urbana. A escolha depende de altura, luminária, via, fixação e projeto.",
    },
]

function getSchema() {
    return createSchemaGraph([
        createWebPageSchema({
            url: pageUrl,
            name: "Postes para Iluminação Pública",
            description: pageDescription,
            image: heroImage,
        }),
        createBreadcrumbSchema(pageUrl, [
            { name: "Inicio", item: SITE_URL },
            { name: "Postes para Iluminação Pública", item: pageUrl },
        ]),
        createItemListSchema({
            id: `${pageUrl}#aplicacoes`,
            name: "Aplicações de postes para iluminação pública",
            items: applications.map((application) => ({
                name: application.title,
                description: application.description,
            })),
        }),
        ...createImageSchemas(gallery),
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

export default async function PostesParaIluminacaoPublicaPage() {
    const [products, projects] = await Promise.all([
        getProducts(),
        getPortfolioProjects(),
    ])

    const featuredProducts = getPrimaryCatalogProducts(products)
        .filter((product) => /poste|braco|suporte/i.test(`${product.name} ${product.model}`))
        .slice(0, 6)
    const featuredProjects = projects.filter((project) => project.image).slice(0, 3)

    return (
        <main className="min-h-screen bg-white text-industrial-950">
            <SchemaOrg id="postes-iluminacao-publica-schema" data={getSchema()} />
            <Header />
            <div className="hidden md:block">
                <FloatingWhatsApp message={whatsappMessage} />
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
                    <div className="absolute inset-0 bg-gradient-to-r from-industrial-950/90 via-industrial-950/54 to-industrial-950/10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-industrial-950/58 via-industrial-950/10 to-transparent" />
                </div>

                <div className="container relative z-10 mx-auto px-4 pb-20 pt-12 md:pb-28">
                    <div className="max-w-4xl">
                        <div className="mb-6 inline-flex items-center gap-3 border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.22em] text-white rounded-md">
                            <Landmark className="size-4 text-accent-premium" aria-hidden="true" />
                            Vias, praças e obras urbanas
                        </div>
                        <h1 className="max-w-4xl text-4xl font-black uppercase leading-[0.95] tracking-tight text-white md:text-6xl lg:text-7xl">
                            Postes para Iluminação Pública
                        </h1>
                        <p className="mt-8 max-w-3xl text-base font-medium leading-relaxed text-industrial-200 md:text-xl">
                            Postes metálicos para vias, avenidas, praças, loteamentos e áreas institucionais. A B&B
                            fabrica, orienta a especificação por altura, fixação e acabamento, e atende compras técnicas
                            em todo o Brasil.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2">
                            {heroProofs.map((proof) => (
                                <span
                                    key={proof}
                                    className="rounded-md border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-black uppercase tracking-widest text-white"
                                >
                                    {proof}
                                </span>
                            ))}
                        </div>
                        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                            <WhatsAppLink
                                message={whatsappMessage}
                                className="inline-flex h-14 items-center justify-center gap-3 bg-accent-premium px-7 text-xs font-black uppercase tracking-widest text-industrial-950 transition-colors hover:bg-yellow-300 rounded-lg"
                                aria-label="Solicitar orçamento de postes para iluminação pública pelo WhatsApp"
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
                    {requirements.map((item) => {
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
                        <SectionLabel>Aplicação pública</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            A compra depende do ambiente, não só do poste
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600 md:text-lg">
                            Em iluminação pública, o comprador precisa alinhar segurança, durabilidade, manutenção,
                            padrão visual, fixação e compatibilidade com luminárias. A página existe para tirar a busca do
                            termo genérico e levar o lead para uma especificação objetiva.
                        </p>
                        <p className="text-base leading-relaxed text-industrial-600 md:text-lg">
                            A B&B deve aparecer como fabricante que orienta a decisão: qual modelo usar, onde aplicar,
                            quais informações enviar e como transformar demanda pública ou urbana em orçamento técnico.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {applications.map((item) => {
                            const Icon = item.icon
                            return (
                                <div key={item.title} className="border border-industrial-200 p-6 rounded-2xl">
                                    <div className="mb-6 flex size-12 items-center justify-center bg-industrial-950 text-accent-premium rounded-lg">
                                        <Icon className="size-6" aria-hidden="true" />
                                    </div>
                                    <h3 className="text-base font-black uppercase tracking-tight text-industrial-950">
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-industrial-600">{item.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            <section className="bg-industrial-950 py-20 text-white md:py-28">
                <div className="container mx-auto px-4">
                    <div className="mb-12 max-w-3xl space-y-5">
                        <SectionLabel>Critério de escolha</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Onde cada modelo tende a entrar
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-300">
                            Esta tabela ajuda compras, engenharia e obras a organizar uma conversa técnica antes de pedir
                            preço.
                        </p>
                    </div>

                    <div className="overflow-hidden border border-white/15 rounded-2xl">
                        {decisionRows.map(([place, model, criterion]) => (
                            <div key={place} className="grid border-b border-white/15 last:border-b-0 md:grid-cols-[220px_1fr_1fr]">
                                <div className="bg-white/10 px-5 py-4 text-xs font-black uppercase tracking-widest text-white">
                                    {place}
                                </div>
                                <div className="px-5 py-4 text-sm font-medium leading-relaxed text-industrial-200">
                                    {model}
                                </div>
                                <div className="px-5 py-4 text-sm font-medium leading-relaxed text-industrial-200">
                                    {criterion}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Catalogo técnico</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Modelos B&B para postes de iluminação pública
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            A página precisa responder a busca comercial e técnica ao mesmo tempo. Por isso, a B&B
                            apresenta os tipos de poste, acessórios e aplicações antes do orçamento, deixando claro o
                            caminho entre demanda urbana e especificação.
                        </p>
                    </div>
                    <div className="overflow-hidden border border-industrial-200 rounded-2xl">
                        {technicalCatalogRows.map(([model, configuration, use]) => (
                            <div key={model} className="grid border-b border-industrial-200 last:border-b-0 md:grid-cols-[240px_1fr_1fr]">
                                <div className="bg-industrial-50 px-5 py-4 text-xs font-black uppercase tracking-widest text-industrial-700">
                                    {model}
                                </div>
                                <div className="px-5 py-4 text-sm font-medium leading-relaxed text-industrial-800">
                                    {configuration}
                                </div>
                                <div className="px-5 py-4 text-sm font-medium leading-relaxed text-industrial-800">
                                    {use}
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
                            Buscas que esta página precisa resolver
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            A busca por postes para iluminação pública mistura aplicação, produto, fabrica, fornecedor,
                            braços, suportes e normas. Separar cada intenção reduz atrito antes do orçamento.
                        </p>
                    </div>
                    <div className="overflow-hidden border border-industrial-200 bg-white rounded-2xl">
                        {publicLightingIntentRows.map(([term, answer]) => (
                            <div key={term} className="grid border-b border-industrial-200 last:border-b-0 md:grid-cols-[270px_1fr]">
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

            <section className="bg-industrial-50 py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Norma e acabamento</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Especificação que evita retrabalho na obra
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            O comprador de postes para iluminação pública não precisa apenas de preço. Precisa de um
                            produto compatível com ambiente, luminária, fixação, memorial técnico, prazo e fiscalização.
                        </p>
                    </div>
                    <div className="overflow-hidden border border-industrial-200 bg-white rounded-2xl">
                        {complianceRows.map(([label, value]) => (
                            <div key={label} className="grid border-b border-industrial-200 last:border-b-0 md:grid-cols-[220px_1fr]">
                                <div className="bg-white px-5 py-4 text-xs font-black uppercase tracking-widest text-industrial-600">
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

            <section className="py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Dados para cotação</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Informações que evitam orçamento incompleto
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            Iluminação pública costuma envolver volume, prazo, memoriais e etapas de obra. Quanto mais
                            claro o briefing, mais rápido o time comercial consegue orientar o modelo certo.
                        </p>
                    </div>
                    <div className="overflow-hidden border border-industrial-200 rounded-2xl">
                        {quoteData.map(([label, value]) => (
                            <div key={label} className="grid border-b border-industrial-200 last:border-b-0 md:grid-cols-[220px_1fr]">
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
                <div className="container mx-auto px-4">
                    <div className="mb-12 max-w-3xl space-y-5">
                        <SectionLabel>Linhas relacionadas</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Produtos que sustentam projetos urbanos
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            A página de aplicação distribui autoridade para linhas técnicas e ajuda o comprador a
                            comparar caminhos antes do contato comercial.
                        </p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-4">
                        {relatedLines.map((line) => (
                            <Link
                                key={line.href}
                                href={line.href}
                                className="group border border-industrial-200 bg-white p-6 transition-colors hover:border-industrial-950 rounded-2xl"
                            >
                                <h3 className="text-base font-black uppercase tracking-tight text-industrial-950">
                                    {line.title}
                                </h3>
                                <p className="mt-3 text-sm leading-relaxed text-industrial-600">{line.description}</p>
                                <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-industrial-500 group-hover:text-industrial-950">
                                    Ver linha
                                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 md:py-28">
                <div className="container mx-auto px-4">
                    <div className="mb-12 max-w-3xl space-y-5">
                        <SectionLabel>Galeria indexavel</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Imagens de postes aplicados em áreas urbanas
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            Fotos por aplicação ajudam o lead a reconhecer o contexto do projeto e reforçam sinais para
                            busca orgânica e Google Imagens.
                        </p>
                    </div>
                    <div className="grid gap-5 md:grid-cols-4">
                        {gallery.map((image) => (
                            <div key={image.src} className="border border-industrial-200 bg-white rounded-2xl">
                                <div className="relative aspect-[4/3] bg-industrial-100">
                                    <Image
                                        src={image.src}
                                        alt={image.alt}
                                        fill
                                        className="object-cover"
                                        sizes="(min-width: 768px) 25vw, 100vw"
                                    />
                                </div>
                                <div className="p-5">
                                    <h3 className="text-base font-black uppercase text-industrial-950">{image.title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-industrial-600">{image.alt}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {featuredProducts.length > 0 && (
                <section className="bg-industrial-50 py-20 md:py-28">
                    <div className="container mx-auto px-4">
                        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                            <div className="max-w-3xl space-y-5">
                                <SectionLabel>Catalogo B&B</SectionLabel>
                                <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                                    Produtos relacionados
                                </h2>
                            </div>
                            <Link
                                href="/produtos"
                                className="inline-flex h-12 items-center justify-center gap-2 border border-industrial-300 px-5 text-xs font-black uppercase tracking-widest text-industrial-800 hover:border-industrial-950 rounded-lg"
                            >
                                Ver catalogo
                                <ArrowRight className="size-4" aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {featuredProducts.map((product) => (
                                <Link
                                    key={product.id}
                                    href={`/produtos/item/${product.id}`}
                                    className="group flex min-h-[340px] flex-col border border-industrial-200 bg-white transition-colors hover:border-industrial-950 rounded-2xl"
                                >
                                    <div className="relative aspect-[4/3] border-b border-industrial-100 bg-industrial-50">
                                        {product.image ? (
                                            <Image
                                                src={product.image}
                                                alt={product.name}
                                                fill
                                                className="object-contain p-5"
                                                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-4xl font-black text-industrial-200">
                                                B&B
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex flex-1 flex-col p-5">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-industrial-400">
                                            {product.model || "Produto B&B"}
                                        </p>
                                        <h3 className="mt-2 text-base font-black uppercase leading-tight text-industrial-950">
                                            {product.name}
                                        </h3>
                                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-industrial-600">
                                            {product.description}
                                        </p>
                                        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[11px] font-black uppercase tracking-widest text-industrial-500 group-hover:text-industrial-950">
                                            Ver produto
                                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="bg-industrial-950 py-20 text-white md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Interlinking P0</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Próximos passos para comprar com especificação técnica
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-300">
                            A página conecta fabricante, linhas de postes, braços, catálogos, aplicações e artigos
                            técnicos para reduzir duvida antes da cotação.
                        </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {internalLinks.map(([label, href]) => (
                            <Link
                                key={href}
                                href={href}
                                className="group flex items-center justify-between gap-4 border border-white/10 bg-white/5 p-5 text-sm font-black uppercase tracking-widest text-white transition-colors hover:border-accent-premium rounded-lg"
                            >
                                {label}
                                <ArrowRight className="size-4 shrink-0 text-accent-premium transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {featuredProjects.length > 0 && (
                <section className="py-20 md:py-28">
                    <div className="container mx-auto px-4">
                        <div className="mb-12 max-w-3xl space-y-5">
                            <SectionLabel>Prova real</SectionLabel>
                            <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                                Obras ajudam a validar aplicação e capacidade
                            </h2>
                            <p className="text-base leading-relaxed text-industrial-600">
                                A prova local de fabrica e portfolio sustenta a ambição nacional quando aparece conectada
                                a páginas específicas.
                            </p>
                        </div>
                        <div className="grid gap-5 md:grid-cols-3">
                            {featuredProjects.map((project) => (
                                <div key={project.title} className="border border-industrial-200 bg-white rounded-2xl">
                                    <div className="relative aspect-[4/3] bg-industrial-50">
                                        <Image
                                            src={project.image}
                                            alt={`${project.title} - ${project.location}`}
                                            fill
                                            className="object-cover"
                                            sizes="(min-width: 768px) 33vw, 100vw"
                                        />
                                    </div>
                                    <div className="p-5">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-industrial-400">
                                            {project.category}
                                        </p>
                                        <h3 className="mt-2 text-base font-black uppercase text-industrial-950">
                                            {project.title}
                                        </h3>
                                        <p className="mt-2 text-sm font-bold text-industrial-500">{project.location}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="bg-industrial-50 py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[1fr_1fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Perguntas frequentes</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Duvidas comuns antes do orçamento
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            Respostas para compradores que precisam transformar uma demanda urbana em briefing técnico.
                        </p>
                    </div>
                    <div className="space-y-4">
                        {faq.map((item) => (
                            <details key={item.question} className="group border border-industrial-200 bg-white p-6 rounded-2xl" open={item === faq[0]}>
                                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-black uppercase text-industrial-950">
                                    {item.question}
                                    <span className="text-accent-dark transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                                </summary>
                                <p className="mt-4 text-sm leading-relaxed text-industrial-600">{item.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-accent-premium py-16 md:py-20">
                <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-[1fr_auto] lg:items-center">
                    <div>
                        <h2 className="text-3xl font-black uppercase leading-tight text-industrial-950 md:text-5xl">
                            Envie a demanda da obra pública ou urbana
                        </h2>
                        <p className="mt-4 max-w-3xl text-base font-bold leading-relaxed text-industrial-800">
                            Informe local, aplicação, quantidade, altura desejada, luminárias, fixação, acabamento e prazo.
                            A B&B ajuda a organizar a especificação para orçamento.
                        </p>
                    </div>
                    <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                        <WhatsAppLink
                            message={whatsappMessage}
                            className="inline-flex h-14 items-center justify-center gap-3 bg-industrial-950 px-7 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-industrial-800 rounded-lg"
                            aria-label="Falar com especialista sobre postes para iluminação pública"
                        >
                            <MessageCircle className="size-5" aria-hidden="true" />
                            Falar com especialista
                        </WhatsAppLink>
                        <Link
                            href="/downloads"
                            className="inline-flex h-14 items-center justify-center gap-3 border-2 border-industrial-950 px-7 text-xs font-black uppercase tracking-widest text-industrial-950 transition-colors hover:bg-white rounded-lg"
                        >
                            <FileText className="size-5" aria-hidden="true" />
                            Ver catálogos
                        </Link>
                    </div>
                </div>
            </section>

            <section className="border-b border-industrial-200 bg-white py-10">
                <div className="container mx-auto grid gap-4 px-4 md:grid-cols-3">
                    <Link href="/postes-metalicos" className="flex items-center gap-4 border border-industrial-200 p-5 hover:border-industrial-950 rounded-lg">
                        <Zap className="size-6 text-accent-dark" aria-hidden="true" />
                        <span className="text-sm font-black uppercase tracking-widest">Comparar modelos de postes</span>
                    </Link>
                    <Link href="/postes-metalicos" className="flex items-center gap-4 border border-industrial-200 p-5 hover:border-industrial-950 rounded-lg">
                        <Factory className="size-6 text-accent-dark" aria-hidden="true" />
                        <span className="text-sm font-black uppercase tracking-widest">Comprar direto de fabricante</span>
                    </Link>
                    <Link href="/downloads" className="flex items-center gap-4 border border-industrial-200 p-5 hover:border-industrial-950 rounded-lg">
                        <Ruler className="size-6 text-accent-dark" aria-hidden="true" />
                        <span className="text-sm font-black uppercase tracking-widest">Catálogos e desenhos técnicos</span>
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    )
}
