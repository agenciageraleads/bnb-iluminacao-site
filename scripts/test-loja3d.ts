import assert from 'node:assert/strict'
import { normalizarNome, validarItem, precoItem, prazoDiasUteis, descricaoItem, type ItemCarrinho } from '../src/lib/loja3d/catalogo'
import { ufDoCep, calcularFrete } from '../src/lib/loja3d/frete'

// ── Tarefa 1: catálogo e regras do kit ──────────────────────────
assert.deepEqual(normalizarNome('  João '), { ok: true, nome: 'João' })
assert.deepEqual(normalizarNome('Ana-Clara'), { ok: true, nome: 'Ana-Clara' })
assert.equal(normalizarNome('Maria Eduarda S').ok, false)
assert.equal(normalizarNome('Léo 🥋').ok, false)
assert.equal(normalizarNome('   ').ok, false)

const kit = (x: Partial<ItemCarrinho>): ItemCarrinho => ({ produto: 'kit-kimono', arte: 'karate', corKimono: 'branco', faixa: 'preto', nome: 'Davi', quantidade: 1, ...x })
assert.equal(validarItem(kit({ faixa: 'roxo' })).ok, false, 'karatê não tem faixa roxa')
assert.equal(validarItem(kit({ corKimono: 'azul' })).ok, false, 'karatê só kimono branco')
assert.equal(validarItem(kit({ arte: 'jiujitsu-infantil', faixa: 'cinza' })).ok, true)
assert.equal(validarItem(kit({ arte: 'jiujitsu-adulto', corKimono: 'azul', faixa: 'roxo' })).ok, true)
assert.equal(validarItem(kit({ nome: undefined })).ok, false, 'kit exige nome')
assert.equal(validarItem(kit({ quantidade: 0 })).ok, false)
assert.equal(validarItem(kit({ quantidade: 6 })).ok, false)
assert.equal(validarItem(kit({ quantidade: 1.5 })).ok, false)
assert.equal(validarItem({ produto: 'faixa-avulsa', arte: 'karate', faixa: 'verde', quantidade: 1 }).ok, true)
assert.equal(validarItem({ produto: 'faixa-avulsa', quantidade: 1 }).ok, false)
assert.equal(validarItem({ produto: 'expositor-faixas', quantidade: 1 }).ok, true)
assert.equal(validarItem({ produto: 'outro' as never, quantidade: 1 }).ok, false)

assert.equal(precoItem(kit({ quantidade: 2 })), 17980)
assert.equal(prazoDiasUteis([kit({ faixa: 'preto' })]), 3)
assert.equal(prazoDiasUteis([kit({ arte: 'jiujitsu-adulto', faixa: 'roxo' })]), 7)
assert.equal(descricaoItem(kit({ arte: 'jiujitsu-adulto', corKimono: 'azul', faixa: 'roxo', nome: 'João' })), 'Kit kimono jiu-jitsu adulto, kimono azul, faixa roxa, nome "João"')

// ── Tarefa 2: frete ─────────────────────────────────────────────
assert.equal(ufDoCep('74000-000'), 'GO')
assert.equal(ufDoCep('01310100'), 'SP')
assert.equal(ufDoCep('69000000'), 'AM')
assert.equal(ufDoCep('70040010'), 'DF')
assert.equal(ufDoCep('1234567'), null)
assert.equal(ufDoCep('abcdefgh'), null)
assert.deepEqual(calcularFrete({ tipo: 'retirada' }), { ok: true, centavos: 0, regiao: 'Retirada na fábrica (Goiânia)', prazoExtraDiasUteis: 0 })
const sp = calcularFrete({ tipo: 'envio', cep: '01310-100' })
assert.equal(sp.ok && sp.centavos, 2990)
assert.equal(calcularFrete({ tipo: 'envio', cep: '123' }).ok, false)

console.log('loja3d: catálogo e frete ok')
