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
    Flower2,
    Landmark,
    MapPin,
    MessageCircle,
    Ruler,
    ShieldCheck,
    Trees,
    Users,
    Wrench,
} from "lucide-react"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { SchemaOrg } from "@/components/seo/schema-org"
import { FloatingWhatsApp } from "@/components/ui/floating-whatsapp"
import { WhatsAppLink } from "@/components/ui/whatsapp-link"
import { createSeoImage } from "@/lib/seo/images"
import {
    SITE_URL,
    absoluteUrl,
    createBreadcrumbSchema,
    createFactoryOrganizationSchema,
    createFaqSchema,
    createImageSchemas,
    createItemListSchema,
    createSchemaGraph,
    createWebPageSchema,
} from "@/lib/seo/schema"

const pageUrl = "https://bebiluminacao.com.br/postes-para-pracas"
const pageDescription =
    "Postes para praças, parques e áreas de convivência: modelos urbanos e ornamentais fabricados pela B&B com acabamento, NBR e orçamento técnico."
const whatsappMessage =
    "Olá, vim pela página de postes para praças e quero ajuda para especificar modelos, quantidades e orçamento técnico."
const heroImage = "/images/seo/iluminacao-publica/praca-iluminada-postes-jardim.webp"

export const metadata: Metadata = {
    title: {
        absolute: "Postes para Praças e Parques | Fabrica B&B",
    },
    description: pageDescription,
    alternates: {
        canonical: pageUrl,
    },
    openGraph: {
        title: "Postes para Praças e Parques | Fabrica B&B",
        description: pageDescription,
        url: pageUrl,
        type: "website",
        images: [
            {
                url: absoluteUrl(heroImage),
                width: 1200,
                height: 630,
                alt: "Postes metálicos para praça, jardim e área de convivência iluminada",
            },
        ],
    },
}

const priorities = [
    {
        title: "Conforto visual",
        description:
            "Praças pedem iluminação agradável, segura e coerente com paisagismo, mobiliário urbano e circulação de pessoas.",
        icon: Flower2,
    },
    {
        title: "Segurança urbana",
        description:
            "A especificação deve considerar permanência noturna, visibilidade, caminhos, bancos, playgrounds e travessias.",
        icon: ShieldCheck,
    },
    {
        title: "Modelo certo",
        description:
            "Postes ornamentais, retos, teleconicos ou curvos podem fazer sentido conforme área, altura e identidade visual.",
        icon: Ruler,
    },
    {
        title: "Origem fabril",
        description:
            "A B&B fabrica postes e orienta acabamento, fixação, braços, luminárias e briefing de compra em todo o Brasil.",
        icon: Factory,
    },
]

const applicationCards = [
    {
        title: "Praças públicas",
        description:
            "Postes urbanos ou ornamentais para áreas abertas, circulação de pedestres, bancos, jardins e convivência.",
        icon: Landmark,
    },
    {
        title: "Parques e jardins",
        description:
            "Modelos que precisam dialogar com paisagismo, caminhos, áreas verdes e manutenção recorrente.",
        icon: Trees,
    },
    {
        title: "Áreas de lazer",
        description:
            "Quadras, playgrounds, academias ao ar livre e áreas de permanência pedem critérios de segurança e conforto.",
        icon: Users,
    },
    {
        title: "Condomínios e loteamentos",
        description:
            "Praças internas precisam manter padrão visual com ruas, portarias, acessos e áreas comuns do empreendimento.",
        icon: Building2,
    },
    {
        title: "Centros urbanos",
        description:
            "Calçadas, canteiros, praças secas e áreas comerciais exigem resistência, manutenção e boa leitura visual.",
        icon: MapPin,
    },
    {
        title: "Compra sob projeto",
        description:
            "Quando existe memorial, o orçamento deve partir de desenhos, altura, luminária, acabamento e fixação.",
        icon: FileText,
    },
]

const decisionRows = [
    [
        "Praça pública",
        "Poste ornamental, urbano ou teleconico",
        "Paisagismo, segurança, vandalismo, manutenção, altura e distribuição da luz.",
    ],
    [
        "Caminho de pedestres",
        "Poste baixo, urbano ou ornamental",
        "Conforto visual, continuidade da rota, pontos escuros e interferência com arvores.",
    ],
    [
        "Area de lazer",
        "Poste reto, curvo ou conjunto com braço",
        "Uso noturno, quadra, playground, bancos, fluxo de pessoas e orientação da luminária.",
    ],
    [
        "Jardim ou paisagismo",
        "Poste ornamental ou decorativo",
        "Identidade visual, proporção, cor, acabamento e manutenção da área verde.",
    ],
    [
        "Praça de loteamento",
        "Família padronizada com ruas internas",
        "Repetibilidade, acabamento, reposição futura e compatibilidade com o empreendimento.",
    ],
    [
        "Area comercial aberta",
        "Poste reto, teleconico ou urbano",
        "Fachadas, vitrines, estacionamento, circulação e segurança patrimonial.",
    ],
]

const processSteps = [
    {
        title: "1. Defina a área",
        description:
            "Separe praça, jardim, parque, caminho, área de lazer, quadra, estacionamento ou canteiro.",
        icon: MapPin,
    },
    {
        title: "2. Escolha o efeito visual",
        description:
            "A decisão não é só técnica: modelo, altura, luminária e cor precisam conversar com o ambiente.",
        icon: Flower2,
    },
    {
        title: "3. Revise fixação",
        description:
            "Confirme base, chumbadores, engastamento, fundação, piso, jardins e interferências no local.",
        icon: Wrench,
    },
    {
        title: "4. Envie memorial ou fotos",
        description:
            "Projeto, planta, referencia visual e fotos ajudam a transformar a demanda em orçamento comparável.",
        icon: ClipboardCheck,
    },
]

const quoteData = [
    ["Local", "Nome da praça, parque, condomínio, loteamento, cidade, UF e responsável pelo contato."],
    ["Tipo de área", "Praça pública, jardim, parque, caminho, área de lazer, quadra, canteiro ou área comercial."],
    ["Quantidade", "Quantidade total e separação por área, modelo, fase ou prioridade de instalação."],
    ["Modelo e altura", "Poste ornamental, reto, teleconico, curvo simples, curvo duplo ou modelo indefinido."],
    ["Luminária e braço", "Tipo de luminária, quantidade por poste, orientação da luz, avanço e suporte desejado."],
    ["Fixação", "Flangeado, engastado, base com chumbador, fundação existente, piso pronto ou decisão pendente."],
    ["Acabamento", "Galvanizado, pintado, galvanizado com pintura ou cor definida pelo projeto urbano/paisagistico."],
    ["Documentos", "Memorial, planta, desenho, fotos, referencia visual, edital ou projeto luminotecnico."],
]

const relatedPages = [
    {
        title: "Postes metálicos",
        description: "Hub para comparar modelos, acabamento, fixação e aplicações de postes metálicos.",
        href: "/postes-metalicos",
        icon: Trees,
    },
    {
        title: "Postes para iluminação pública",
        description: "Base para vias, praças, parques, áreas institucionais e obras urbanas.",
        href: "/postes-para-iluminacao-publica",
        icon: Landmark,
    },
    {
        title: "Postes para condomínios",
        description: "Referencia para praças internas, jardins, portarias e áreas comuns.",
        href: "/postes-para-condominios",
        icon: Building2,
    },
    {
        title: "Poste flangeado ou engastado",
        description: "Compare fixação, base, chumbadores e fundação antes da proposta.",
        href: "/blog/poste-flangeado-ou-engastado",
        icon: Wrench,
    },
    {
        title: "Poste galvanizado ou pintado",
        description: "Ajuda a decidir durabilidade, acabamento visual e manutenção.",
        href: "/blog/poste-galvanizado-ou-pintado",
        icon: ShieldCheck,
    },
]

const heroProofs = [
    "Praças públicas e privadas",
    "Modelos urbanos e ornamentais",
    "Cotação por altura, luminária e acabamento",
]

const gallery = [
    createSeoImage("pracaIluminadaPostesJardim", {
        alt: "Postes metálicos para praça e área de convivência",
        title: "Praças e convivência",
    }),
    createSeoImage("pracaPublicaPostesIluminacaoDia", {
        alt: "Postes para praça pública, caminhos e áreas de lazer",
        title: "Praça pública",
    }),
    createSeoImage("pracaBelaVistaPostesOrnamentais", {
        alt: "Postes ornamentais em praça ajardinada com circulação urbana",
        title: "Praça ajardinada",
    }),
    createSeoImage("pracaEstacaoFerroviariaPosteUrbano", {
        alt: "Poste urbano em caminho de praça com área aberta para pedestres",
        title: "Caminhos e calçadas",
    }),
    createSeoImage("pracaGoiatubaIluminacaoNoturna", {
        alt: "Praça iluminada a noite com postes em área de convivência",
        title: "Iluminação noturna",
    }),
    createSeoImage("quadraAreiaIluminadaPostes", {
        alt: "Postes para área de lazer com quadra de areia iluminada",
        title: "Áreas de lazer",
    }),
    createSeoImage("quadraPoliesportivaPostes", {
        alt: "Postes para quadra poliesportiva e convivência em áreas públicas",
        title: "Quadra e convivência",
    }),
]

const internalLinks = [
    ["Postes metálicos", "/postes-metalicos"],
    ["Postes para iluminação pública", "/postes-para-iluminacao-publica"],
    ["Postes para condomínios", "/postes-para-condominios"],
    ["Postes para loteamentos", "/postes-para-loteamentos"],
    ["Postes para estacionamentos", "/postes-para-estacionamentos"],
    ["Poste teleconico", "/produtos/poste-teleconico"],
    ["Poste curvo simples", "/produtos/poste-curvo-simples"],
    ["Poste curvo duplo", "/produtos/poste-curvo-duplo"],
    ["Poste metálico galvanizado", "/produtos/poste-metalico-galvanizado"],
    ["Braço para luminária pública", "/produtos/braco-para-luminaria-publica"],
    ["Suporte para luminária pública", "/produtos/suporte-para-luminaria-publica"],
    ["Poste flangeado ou engastado", "/blog/poste-flangeado-ou-engastado"],
    ["Chumbador para poste metálico", "/produtos/chumbador-para-poste-metalico"],
    ["Poste galvanizado ou pintado", "/blog/poste-galvanizado-ou-pintado"],
    ["Normas para postes de iluminação", "/blog/normas-para-postes-de-iluminacao"],
    ["Catálogos e downloads", "/downloads"],
]

const faq = [
    {
        question: "A B&B fabrica postes para praças?",
        answer:
            "Sim. A B&B fabrica postes metálicos para praças, parques, jardins, áreas de lazer e convivência, com atendimento nacional e suporte para organizar a cotação técnica.",
    },
    {
        question: "Qual modelo de poste usar em praça?",
        answer:
            "Depende da área, altura desejada, luminária, paisagismo, fluxo de pessoas, segurança, acabamento e fixação. Postes ornamentais, retos, teleconicos e curvos podem ser avaliados conforme o projeto.",
    },
    {
        question: "Poste ornamental serve para praça pública?",
        answer:
            "Pode servir quando o projeto pede identidade visual e compatibilidade com paisagismo, mas a escolha deve considerar resistência, manutenção, luminária, fundação e ambiente.",
    },
    {
        question: "A B&B atende projetos de praças em todo o Brasil?",
        answer:
            "Sim. Goiânia e Goiás comprovam origem fabril, mas a estratégia comercial e nacional para obras urbanas, condomínios, loteamentos e áreas públicas.",
    },
    {
        question: "O que enviar para orçar postes para praça?",
        answer:
            "Envie cidade, UF, quantidade, área de aplicação, altura, modelo desejado, luminária, fixação, acabamento, prazo, fotos, planta, memorial ou referencia visual.",
    },
]

function getSchema() {
    return createSchemaGraph([
        createFactoryOrganizationSchema(),
        createWebPageSchema({
            url: pageUrl,
            name: "Postes para Praças",
            description: pageDescription,
            image: heroImage,
        }),
        createBreadcrumbSchema(pageUrl, [
            { name: "Inicio", item: SITE_URL },
            { name: "Postes para Praças", item: pageUrl },
        ]),
        createItemListSchema({
            id: `${pageUrl}#aplicacoes`,
            name: "Aplicações de postes para praças",
            items: applicationCards.map((application) => ({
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

export default function PostesParaPracasPage() {
    return (
        <main className="min-h-screen bg-white text-industrial-950">
            <SchemaOrg id="postes-para-pracas-schema" data={getSchema()} />
            <Header />
            <div className="hidden 2xl:block">
                <FloatingWhatsApp
                    message={whatsappMessage}
                    eventLabel="Solicitar orçamento de postes para praças"
                    eventSource="floating_postes_pracas"
                />
            </div>

            <section className="relative overflow-hidden bg-industrial-950 pt-28 md:pt-36">
                <div className="absolute inset-0" aria-hidden="true">
                    <Image
                        src={heroImage}
                        alt=""
                        fill
                        priority
                        className="object-cover opacity-90 md:opacity-100"
                        sizes="100vw"
                        style={{ objectPosition: "center center" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-industrial-950/90 via-industrial-950/56 to-industrial-950/14" />
                    <div className="absolute inset-0 bg-gradient-to-t from-industrial-950/54 via-industrial-950/8 to-transparent" />
                </div>

                <div className="container relative z-10 mx-auto px-4 pb-20 pt-12 md:pb-28">
                    <div className="max-w-4xl">
                        <div className="mb-6 inline-flex max-w-full items-center gap-3 border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-white rounded-md">
                            <Flower2 className="size-4 shrink-0 text-accent-premium" aria-hidden="true" />
                            Praças, parques, jardins e áreas de convivência
                        </div>
                        <h1 className="max-w-4xl text-4xl font-black uppercase leading-[0.95] text-white md:text-6xl lg:text-7xl">
                            Postes para Praças
                        </h1>
                        <p className="mt-8 max-w-3xl text-base font-medium leading-relaxed text-industrial-200 md:text-xl">
                            Postes metálicos para praças, parques, jardins, caminhos e áreas de convivência. A B&B
                            fabrica modelos urbanos ou ornamentais e orienta a escolha por altura, luminária, fixação e
                            acabamento.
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
                                eventLabel="Solicitar orçamento de postes para praças"
                                eventSource="hero_postes_pracas"
                                className="inline-flex h-14 items-center justify-center gap-3 bg-accent-premium px-7 text-xs font-black uppercase tracking-widest text-industrial-950 transition-colors hover:bg-yellow-300 rounded-lg"
                                aria-label="Solicitar orçamento de postes para praças pelo WhatsApp"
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
                    {priorities.map((item) => {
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
                        <SectionLabel>Aplicação em praças</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Praça precisa iluminar circulação, permanência e paisagismo
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600 md:text-lg">
                            A escolha do poste para praça envolve conforto visual, segurança, distribuição da luz,
                            resistência, manutenção, fundação, interferência com arvores e identidade urbana.
                        </p>
                        <p className="text-base leading-relaxed text-industrial-600 md:text-lg">
                            A página organiza o briefing para prefeituras, construtoras, condomínios, loteadoras e
                            equipes de engenharia que precisam transformar uma área aberta em cotação técnica.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {applicationCards.map((item) => {
                            const Icon = item.icon
                            return (
                                <div key={item.title} className="border border-industrial-200 p-6 rounded-2xl">
                                    <div className="mb-6 flex size-12 items-center justify-center bg-industrial-950 text-accent-premium rounded-lg">
                                        <Icon className="size-6" aria-hidden="true" />
                                    </div>
                                    <h3 className="text-base font-black uppercase text-industrial-950">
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
                        <SectionLabel>Escolha por contexto</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Cada trecho da praça pede um critério diferente
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-300">
                            A tabela ajuda a separar modelo, aplicação e critério técnico antes do pedido de preço.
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
                <div className="container mx-auto px-4">
                    <div className="mb-12 max-w-3xl space-y-5">
                        <SectionLabel>Fluxo de compra</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Como preparar uma cotação para praça
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            Quanto mais clara a separação por área e efeito visual, mais objetiva fica a proposta de
                            poste, luminária, acabamento e fixação.
                        </p>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {processSteps.map((step) => {
                            const Icon = step.icon
                            return (
                                <div key={step.title} className="border border-industrial-200 p-6 rounded-2xl">
                                    <div className="mb-6 flex size-12 items-center justify-center bg-industrial-950 text-accent-premium rounded-lg">
                                        <Icon className="size-6" aria-hidden="true" />
                                    </div>
                                    <h3 className="text-base font-black uppercase text-industrial-950">
                                        {step.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-industrial-600">{step.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            <section className="bg-industrial-50 py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Dados para cotação</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            O que enviar para cotar postes para praças
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            Se ainda não existe projeto completo, fotos e referencias já ajudam a orientar modelos
                            prováveis e lacunas de especificação.
                        </p>
                    </div>
                    <div className="overflow-hidden border border-industrial-200 bg-white rounded-2xl">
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

            <section className="py-20 md:py-28">
                <div className="container mx-auto px-4">
                    <div className="mb-12 max-w-3xl space-y-5">
                        <SectionLabel>Cluster técnico</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Paginas que ajudam a fechar modelo, acabamento e fixação
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            Praças conectam paisagismo, iluminação pública, modelo ornamental, manutenção e obra civil.
                            Estes caminhos mantem a especificação dentro do cluster certo.
                        </p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-4">
                        {relatedPages.map((item) => {
                            const Icon = item.icon
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="group border border-industrial-200 bg-white p-6 transition-colors hover:border-industrial-950 rounded-2xl"
                                >
                                    <Icon className="mb-5 size-6 text-accent-dark" aria-hidden="true" />
                                    <h3 className="text-base font-black uppercase text-industrial-950">
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-industrial-600">{item.description}</p>
                                    <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-industrial-500 group-hover:text-industrial-950">
                                        Ver página
                                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                    </span>
                                </Link>
                            )
                        })}
                    </div>
                </div>
            </section>

            <section className="bg-industrial-50 py-20 md:py-28">
                <div className="container mx-auto px-4">
                    <div className="mb-12 max-w-3xl space-y-5">
                        <SectionLabel>Galeria indexavel</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Referencias visuais para praças, jardins e caminhos
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            Imagens por contexto reduzem ambiguidade entre poste ornamental, urbano, reto, curvo e
                            aplicações de convivência.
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

            <section className="bg-industrial-950 py-20 text-white md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Interlinking P1</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Caminhos para especificar praças com menos retrabalho
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-300">
                            A página conecta aplicação pública, loteamentos, condomínios, produto, acabamento, fixação e
                            catálogos para transformar referencia visual em cotação comparável.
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

            <section className="bg-white py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[1fr_1fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Perguntas frequentes</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Duvidas comuns antes de cotar postes para praças
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            Respostas para transformar uma demanda urbana, paisagística ou condominial em briefing
                            técnico de compra.
                        </p>
                    </div>
                    <div className="space-y-4">
                        {faq.map((item) => (
                            <details key={item.question} className="group border border-industrial-200 bg-industrial-50 p-6 rounded-2xl" open={item === faq[0]}>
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
                            Envie o projeto ou fotos da praça
                        </h2>
                        <p className="mt-4 max-w-3xl text-base font-bold leading-relaxed text-industrial-800">
                            Informe cidade, área de aplicação, quantidade, modelo desejado, altura, luminária, fixação,
                            acabamento e prazo. A B&B ajuda a organizar o orçamento técnico.
                        </p>
                    </div>
                    <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                        <WhatsAppLink
                            message={whatsappMessage}
                            eventLabel="Enviar dados de postes para praça"
                            eventSource="final_postes_pracas"
                            className="inline-flex h-14 items-center justify-center gap-3 bg-industrial-950 px-7 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-industrial-800 rounded-lg"
                            aria-label="Enviar dados de postes para praça pelo WhatsApp"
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
                    <Link href="/postes-para-iluminacao-publica" className="flex items-center gap-4 border border-industrial-200 p-5 hover:border-industrial-950 rounded-lg">
                        <Landmark className="size-6 text-accent-dark" aria-hidden="true" />
                        <span className="text-sm font-black uppercase tracking-widest">Ver iluminação pública</span>
                    </Link>
                    <Link href="/postes-metalicos" className="flex items-center gap-4 border border-industrial-200 p-5 hover:border-industrial-950 rounded-lg">
                        <Trees className="size-6 text-accent-dark" aria-hidden="true" />
                        <span className="text-sm font-black uppercase tracking-widest">Comparar postes metálicos</span>
                    </Link>
                    <Link href="/postes-metalicos" className="flex items-center gap-4 border border-industrial-200 p-5 hover:border-industrial-950 rounded-lg">
                        <Factory className="size-6 text-accent-dark" aria-hidden="true" />
                        <span className="text-sm font-black uppercase tracking-widest">Comprar direto da fabrica</span>
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    )
}
