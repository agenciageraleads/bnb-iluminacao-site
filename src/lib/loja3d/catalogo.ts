// Catálogo da loja B&B 3D (v1: kimono em miniatura).
// Preços em centavos, escolhidos com o Lucas em 23/12/2026: ganho de ~R$ 15 por hora de máquina com
// mesa cheia, 2 paredes, 10% de preenchimento e 10% do preço para anúncio (conta em
// ~/Projetos/3D/bonecos/kimono-fantoy/ESTADO.md).

export type Arte = 'karate' | 'jiujitsu-adulto' | 'jiujitsu-infantil'
export type Cor = 'branco' | 'preto' | 'cinza' | 'azul' | 'amarelo' | 'laranja' | 'verde' | 'vermelho' | 'roxo' | 'marrom'
export type ProdutoId = 'combo-kimono' | 'kit-kimono' | 'expositor-faixas' | 'faixa-avulsa'

export const ARTES: Record<Arte, string> = {
  karate: 'karatê',
  'jiujitsu-adulto': 'jiu-jitsu adulto',
  'jiujitsu-infantil': 'jiu-jitsu infantil',
}

// Ordem das graduações mais comum; varia por federação e academia (a página avisa).
export const FAIXAS: Record<Arte, Cor[]> = {
  karate: ['branco', 'amarelo', 'laranja', 'verde', 'azul', 'vermelho', 'marrom', 'preto'],
  'jiujitsu-adulto': ['branco', 'azul', 'roxo', 'marrom', 'preto'],
  'jiujitsu-infantil': ['cinza', 'amarelo', 'laranja', 'verde'],
}

export const CORES_KIMONO: Record<Arte, Cor[]> = {
  karate: ['branco'],
  'jiujitsu-adulto': ['branco', 'azul', 'preto'],
  'jiujitsu-infantil': ['branco', 'azul', 'preto'],
}

// Filamento que o Lucas tem em casa (23/12/2026). Cor fora daqui é comprada na venda: prazo maior.
export const CORES_EM_CASA: Cor[] = ['branco', 'preto', 'cinza', 'azul', 'amarelo', 'vermelho']

export const HEX: Record<Cor, string> = {
  branco: '#F4F4F2', preto: '#1A1A1A', cinza: '#8C8C8C', azul: '#1F4FB4', amarelo: '#FFDE00',
  laranja: '#F07D1A', verde: '#2E8B3E', vermelho: '#C8102E', roxo: '#6A2C91', marrom: '#6B4226',
}

const FEMININO: Record<Cor, string> = {
  branco: 'branca', preto: 'preta', cinza: 'cinza', azul: 'azul', amarelo: 'amarela',
  laranja: 'laranja', verde: 'verde', vermelho: 'vermelha', roxo: 'roxa', marrom: 'marrom',
}
export const nomeFaixa = (c: Cor) => `faixa ${FEMININO[c]}`
export const nomeCorFaixa = (c: Cor) => FEMININO[c]

export const PRODUTOS: Record<ProdutoId, { nome: string; centavos: number }> = {
  'combo-kimono': { nome: 'Kimono com nome + expositor de faixas', centavos: 19990 },
  'kit-kimono': { nome: 'Kit kimono em miniatura com nome', centavos: 9990 },
  'expositor-faixas': { nome: 'Expositor de 7 faixas', centavos: 12990 },
  'faixa-avulsa': { nome: 'Faixa avulsa', centavos: 1990 },
}

// Combo: a faixa atual fica no kimono e as outras no expositor. Karatê tem 8 cores, então leva o de 7.
export const COMBO: Record<Arte, { lugares: 5 | 7; centavos: number }> = {
  karate: { lugares: 7, centavos: 21990 },
  'jiujitsu-adulto': { lugares: 5, centavos: 19990 },
  'jiujitsu-infantil': { lugares: 5, centavos: 19990 },
}

export const NOME_MAX = 12
export const QTD_MAX = 5
export const PRAZO_EM_CASA = 3
export const PRAZO_COMPRAR_COR = 7

export type ItemCarrinho = {
  produto: ProdutoId
  arte?: Arte
  faixa?: Cor
  corKimono?: Cor
  nome?: string
  quantidade: number
}

type Resultado<T> = { ok: true } & T | { ok: false; erro: string }

export function normalizarNome(bruto: string): Resultado<{ nome: string }> {
  const nome = String(bruto ?? '').trim().replace(/\s+/g, ' ')
  if (!nome) return { ok: false, erro: 'Escreva o nome que vai na base.' }
  if ([...nome].length > NOME_MAX) return { ok: false, erro: `O nome cabe com até ${NOME_MAX} caracteres.` }
  if (!/^[\p{L}\d .'-]+$/u.test(nome)) return { ok: false, erro: 'Use só letras, números, espaço, ponto e hífen.' }
  return { ok: true, nome }
}

const ehArte = (a: unknown): a is Arte => typeof a === 'string' && a in ARTES

export function validarItem(item: ItemCarrinho): Resultado<{ item: ItemCarrinho }> {
  if (!item || !(item.produto in PRODUTOS)) return { ok: false, erro: 'Produto desconhecido.' }
  const q = item.quantidade
  if (!Number.isInteger(q) || q < 1 || q > QTD_MAX) return { ok: false, erro: `Quantidade de 1 a ${QTD_MAX}.` }

  if (item.produto === 'expositor-faixas') return { ok: true, item: { produto: item.produto, quantidade: q } }

  if (!ehArte(item.arte)) return { ok: false, erro: 'Escolha a arte marcial.' }
  if (!item.faixa || !FAIXAS[item.arte].includes(item.faixa)) return { ok: false, erro: 'Essa faixa não existe nessa arte marcial.' }
  if (item.produto === 'faixa-avulsa') return { ok: true, item: { produto: item.produto, arte: item.arte, faixa: item.faixa, quantidade: q } }

  if (!item.corKimono || !CORES_KIMONO[item.arte].includes(item.corKimono)) return { ok: false, erro: 'Essa cor de kimono não está disponível.' }
  const n = normalizarNome(item.nome ?? '')
  if (!n.ok) return n
  return { ok: true, item: { produto: item.produto, arte: item.arte, corKimono: item.corKimono, faixa: item.faixa, nome: n.nome, quantidade: q } }
}

// Único lugar que decide preço: página, total do pedido e cobrança usam esta função.
export const precoUnitario = (item: ItemCarrinho) =>
  item.produto === 'combo-kimono' ? COMBO[item.arte!].centavos : PRODUTOS[item.produto].centavos
export const precoItem = (item: ItemCarrinho) => precoUnitario(item) * item.quantidade

const coresDoItem = (i: ItemCarrinho): Cor[] =>
  i.produto === 'kit-kimono' || i.produto === 'combo-kimono' ? [i.corKimono!, i.faixa!, 'preto', 'branco'] : i.produto === 'faixa-avulsa' ? [i.faixa!] : ['preto']

export function prazoDiasUteis(itens: ItemCarrinho[]): number {
  return itens.some(i => coresDoItem(i).some(c => !CORES_EM_CASA.includes(c))) ? PRAZO_COMPRAR_COR : PRAZO_EM_CASA
}

export function descricaoItem(i: ItemCarrinho): string {
  if (i.produto === 'expositor-faixas') return PRODUTOS[i.produto].nome
  const arte = ARTES[i.arte!]
  if (i.produto === 'faixa-avulsa') return `Faixa avulsa ${arte}, ${nomeFaixa(i.faixa!)}`
  const kit = `kimono ${i.corKimono}, ${nomeFaixa(i.faixa!)}, nome "${i.nome}"`
  if (i.produto === 'combo-kimono') return `Combo ${arte} com expositor de ${COMBO[i.arte!].lugares} faixas, ${kit}`
  return `Kit kimono ${arte}, ${kit}`
}

export const reais = (centavos: number) => (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
