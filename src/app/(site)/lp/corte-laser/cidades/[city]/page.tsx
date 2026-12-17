import { Phone, MapPin } from "lucide-react"
import { ClientsMarquee } from "@/components/sections/clients-marquee"
import { WhatsAppLink } from "@/components/ui/whatsapp-link"
import { LaserQuoteForm } from "../../LaserQuoteForm"
import { getClientLogos, getRegionBySlug } from "@/lib/data"
import { notFound } from "next/navigation"
import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const dynamic = 'force-dynamic'

// Corte a laser é serviço local — campanha targeteia 80km de Goiânia
const LASER_CITIES = ['goiania', 'aparecida-de-goiania', 'anapolis', 'brasilia']

const LASER_CITY_LABELS: Record<string, { name: string; uf: string }> = {
  'goiania': { name: 'Goiânia', uf: 'GO' },
  'aparecida-de-goiania': { name: 'Aparecida de Goiânia', uf: 'GO' },
  'anapolis': { name: 'Anápolis', uf: 'GO' },
  'brasilia': { name: 'Brasília', uf: 'DF' },
}

interface Props {
  params: Promise<{ city: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug } = await params
  const label = LASER_CITY_LABELS[citySlug]
  if (!label) return {}

  const title = `Corte a Laser Industrial em ${label.name} - ${label.uf} | B&B Iluminação`
  const description = `Corte a laser de fibra de 3 kW para indústrias e metalúrgicas em ${label.name}. Chapas e tubos de aço, sem rebarba. A partir de 10 peças por pedido, ou demanda programada e recorrente.`

  return {
    title,
    description,
    alternates: { canonical: `/lp/corte-laser/cidades/${citySlug}` },
  }
}

export default async function LaserCityLP({ params }: Props) {
  const { city: citySlug } = await params
  if (!LASER_CITIES.includes(citySlug)) notFound()

  const label = LASER_CITY_LABELS[citySlug]
  const [clients, region] = await Promise.all([
    getClientLogos(),
    getRegionBySlug(citySlug),
  ])

  const cityName = region?.cityName || label.name
  const uf = label.uf

  const WA_MSG = `Olá, estou em ${cityName} e preciso de orçamento para corte a laser industrial.`

  return (
    <main className="min-h-screen bg-white">
      <header className="bg-white border-b border-industrial-200 shadow-sm py-3 sticky top-0 z-50">
        <div className="container mx-auto px-4 flex justify-between items-center h-14">
          <div className="relative h-10 w-40">
            <Image src="/logo.svg" alt="B&B Iluminação" fill className="object-contain object-left" priority />
          </div>
          <WhatsAppLink
            message={WA_MSG}
            className="flex items-center gap-2 bg-industrial-950 text-white hover:bg-industrial-800 font-black uppercase tracking-widest text-[10px] px-4 h-10 transition-colors rounded-lg"
          >
            <Phone className="size-4" />
            <span className="hidden sm:inline">ORÇAMENTO RÁPIDO</span>
            <span className="sm:hidden">WHATSAPP</span>
          </WhatsAppLink>
        </div>
      </header>

      <section className="pt-10 pb-16 md:py-20 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-accent-premium" aria-hidden="true" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-industrial-50 border border-industrial-200 text-industrial-600 text-[11px] font-bold tracking-widest uppercase mb-8 rounded-md">
                <span className="size-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true" />
                Atendemos {cityName}, {uf}
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-industrial-950 leading-[0.9] mb-6 uppercase tracking-tighter">
                Corte a Laser <br />
                em <span className="text-accent-premium">{cityName}</span>
              </h1>
              <p className="text-industrial-500 text-lg font-medium leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
                Corte a laser de fibra de 3 kW para metalúrgicas, construtoras e indústrias em {cityName}. Chapas e tubos de aço, sem rebarba e com medida repetível.
              </p>
              <p className="inline-flex items-center gap-2 px-3 py-2 bg-industrial-50 border border-industrial-200 text-industrial-800 text-xs font-bold rounded-md mb-8">
                  Lote mínimo: 10 peças por pedido, ou demanda programada e recorrente.
              </p>
              <p className="inline-flex items-center gap-2 px-3 py-2 bg-industrial-50 border border-industrial-200 text-industrial-800 text-xs font-bold rounded-md mb-8">
                  Lote mínimo: 10 peças por pedido, ou demanda programada e recorrente.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl mx-auto lg:mx-0 mb-6">
                {[
                  { value: "Fibra 3 kW", label: "Tipo de laser" },
                  { value: "3×1,5m", label: "Área de mesa" },
                  { value: "Chapa e tubo", label: "Formatos" },
                  { value: "Sem rebarba", label: "Acabamento do corte" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-industrial-50 border border-industrial-200 p-4 text-center rounded-lg">
                    <p className="text-base font-black text-industrial-950 leading-tight">{stat.value}</p>
                    <p className="text-[10px] font-bold text-industrial-400 uppercase tracking-widest mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full lg:w-[480px] shrink-0">
              <div className="bg-industrial-50 border border-industrial-200 p-6 md:p-8 rounded-2xl">
                <h2 className="text-lg font-black text-industrial-950 uppercase tracking-tight mb-1">
                  Cotação para {cityName}
                </h2>
                <p className="text-industrial-500 text-xs mb-6">
                  Descreva sua peça ou envie DXF via WhatsApp após preencher.
                </p>
                <LaserQuoteForm cidade={cityName} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClientsMarquee clients={clients} />


      {/* Interlinking cidades locais */}
      <section className="py-12 bg-white border-t border-industrial-100">
        <div className="container mx-auto px-4">
          <p className="text-industrial-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-center">
            Cidades atendidas para corte a laser
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {LASER_CITIES.filter(c => c !== citySlug).map(c => (
              <Link
                key={c}
                href={`/lp/corte-laser/cidades/${c}`}
                className="text-industrial-500 hover:text-accent-premium text-xs font-bold transition-colors uppercase tracking-widest flex items-center gap-2"
              >
                <MapPin className="size-3" />
                {LASER_CITY_LABELS[c]?.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-industrial-950">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-black text-white uppercase leading-none tracking-tighter">
            TEM UM LOTE<br />
            <span className="text-accent-premium">PARA CORTAR?</span>
          </h2>
          <WhatsAppLink
            message={WA_MSG}
            className="inline-flex items-center justify-center gap-3 bg-accent-premium text-black hover:bg-yellow-300 font-black h-16 w-full sm:w-auto px-12 uppercase tracking-widest transition-transform hover:scale-105 shadow-2xl rounded-lg"
          >
            <Phone className="size-5" />
            FALAR PELO WHATSAPP
          </WhatsAppLink>
        </div>
      </section>
    </main>
  )
}
