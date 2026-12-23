// Frete fixo por região (v1, PROVISÓRIO até o Lucas aprovar). Será trocado pela cotação do Melhor Envio.

export type UF = 'AC' | 'AL' | 'AP' | 'AM' | 'BA' | 'CE' | 'DF' | 'ES' | 'GO' | 'MA' | 'MT' | 'MS' | 'MG' | 'PA' | 'PB' | 'PR'
  | 'PE' | 'PI' | 'RJ' | 'RN' | 'RS' | 'RO' | 'RR' | 'SC' | 'SP' | 'SE' | 'TO'

// Faixas de CEP dos Correios pelos 5 primeiros dígitos.
const FAIXAS_CEP: [number, number, UF][] = [
  [1000, 19999, 'SP'], [20000, 28999, 'RJ'], [29000, 29999, 'ES'], [30000, 39999, 'MG'],
  [40000, 48999, 'BA'], [49000, 49999, 'SE'], [50000, 56999, 'PE'], [57000, 57999, 'AL'],
  [58000, 58999, 'PB'], [59000, 59999, 'RN'], [60000, 63999, 'CE'], [64000, 64999, 'PI'],
  [65000, 65999, 'MA'], [66000, 68899, 'PA'], [68900, 68999, 'AP'], [69000, 69299, 'AM'],
  [69300, 69399, 'RR'], [69400, 69899, 'AM'], [69900, 69999, 'AC'], [70000, 72799, 'DF'],
  [72800, 72999, 'GO'], [73000, 73699, 'DF'], [73700, 76799, 'GO'], [76800, 76999, 'RO'],
  [77000, 77999, 'TO'], [78000, 78899, 'MT'], [79000, 79999, 'MS'], [80000, 87999, 'PR'],
  [88000, 89999, 'SC'], [90000, 99999, 'RS'],
]

export const limparCep = (cep: string) => String(cep ?? '').replace(/\D/g, '')

export function ufDoCep(cep: string): UF | null {
  const bruto = String(cep ?? '').trim()
  if (!/^\d{5}-?\d{3}$/.test(bruto)) return null
  const p = Number(limparCep(bruto).slice(0, 5))
  return FAIXAS_CEP.find(([a, b]) => p >= a && p <= b)?.[2] ?? null
}

const REGIOES: { nome: string; ufs: UF[]; centavos: number; prazoExtra: number }[] = [
  { nome: 'Centro-Oeste', ufs: ['DF', 'GO', 'MT', 'MS'], centavos: 2490, prazoExtra: 3 },
  { nome: 'Sudeste', ufs: ['SP', 'RJ', 'ES', 'MG'], centavos: 2990, prazoExtra: 5 },
  { nome: 'Sul', ufs: ['PR', 'SC', 'RS'], centavos: 3490, prazoExtra: 6 },
  { nome: 'Nordeste', ufs: ['BA', 'SE', 'PE', 'AL', 'PB', 'RN', 'CE', 'PI', 'MA'], centavos: 3990, prazoExtra: 7 },
  { nome: 'Norte', ufs: ['PA', 'AP', 'AM', 'RR', 'AC', 'TO', 'RO'], centavos: 4490, prazoExtra: 9 },
]

export type Entrega = { tipo: 'retirada' } | { tipo: 'envio'; cep: string }

export type Frete = { ok: true; centavos: number; regiao: string; prazoExtraDiasUteis: number } | { ok: false; erro: string }

export function calcularFrete(entrega: Entrega): Frete {
  if (entrega?.tipo === 'retirada') return { ok: true, centavos: 0, regiao: 'Retirada na fábrica (Goiânia)', prazoExtraDiasUteis: 0 }
  if (entrega?.tipo !== 'envio') return { ok: false, erro: 'Escolha retirada ou envio.' }
  const uf = ufDoCep(entrega.cep)
  if (!uf) return { ok: false, erro: 'CEP inválido. Confira os 8 números.' }
  const r = REGIOES.find(x => x.ufs.includes(uf))!
  return { ok: true, centavos: r.centavos, regiao: `${r.nome} (${uf})`, prazoExtraDiasUteis: r.prazoExtra }
}
