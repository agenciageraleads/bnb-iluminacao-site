// E-mails do pedido pago: um para o Lucas (o que imprimir e para onde mandar), outro para o comprador.
import { Resend } from 'resend'
import { descricaoItem, reais } from './catalogo'
import type { Pedido } from './pedido'

const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export function emailLucas(p: Pedido) {
  const e = p.comprador.endereco
  const linhas = p.itens.map(i => `<li>${i.quantidade}× ${esc(descricaoItem(i))}</li>`).join('')
  const destino = e
    ? `${esc(e.rua)}, ${esc(e.numero)}${e.complemento ? ' - ' + esc(e.complemento) : ''}<br>${esc(e.bairro)}, ${esc(e.cidade)}/${esc(e.uf)} - CEP ${esc(e.cep)}`
    : 'Retirada na fábrica (Goiânia)'
  return {
    subject: `Pedido pago B&B 3D ${p.orderNsu}: ${reais(p.totalCentavos)}`,
    html: `<h2>Pedido pago ${esc(p.orderNsu)}</h2>
<ul>${linhas}</ul>
<p><strong>Total:</strong> ${reais(p.totalCentavos)} (frete ${reais(p.freteCentavos)}, ${esc(p.regiao)}) · pago ${reais(p.pagoCentavos ?? 0)} por ${esc(p.metodo)}</p>
<p><strong>Prazo prometido:</strong> ${p.prazoDiasUteis} dias úteis</p>
<p><strong>Comprador:</strong> ${esc(p.comprador.nome)} · ${esc(p.comprador.email)} · WhatsApp ${esc(p.comprador.whatsapp)}</p>
<p><strong>Entrega:</strong><br>${destino}</p>`,
  }
}

export function emailComprador(p: Pedido) {
  const linhas = p.itens.map(i => `<li>${i.quantidade}× ${esc(descricaoItem(i))}</li>`).join('')
  const entrega = p.entrega.tipo === 'retirada'
    ? 'Quando estiver pronto, avisamos pelo WhatsApp para você retirar na nossa fábrica em Goiânia.'
    : 'Quando sair para entrega, mandamos o código de rastreio pelo WhatsApp.'
  return {
    subject: `Seu pedido B&B 3D ${p.orderNsu} está confirmado`,
    html: `<p>Olá, ${esc(p.comprador.nome.split(' ')[0])}!</p>
<p>Recebemos o seu pagamento de ${reais(p.pagoCentavos ?? p.totalCentavos)}. Seu pedido já entrou na fila de impressão:</p>
<ul>${linhas}</ul>
<p>Prazo: até <strong>${p.prazoDiasUteis} dias úteis</strong>. ${entrega}</p>
<p>Qualquer dúvida, responda este e-mail ou fale com a gente pelo WhatsApp (62) 98243-5286.</p>
<p>B&B 3D · impressão 3D feita na fábrica da B&B em Goiânia</p>`,
  }
}

export async function avisarPedidoPago(p: Pedido) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  const from = 'B&B 3D <leads@bebiluminacao.com.br>'
  const lucas = process.env.LOJA3D_AVISO_EMAIL || 'contato@bebiluminacao.com'
  for (const [to, msg] of [[lucas, emailLucas(p)], [p.comprador.email, emailComprador(p)]] as const) {
    try {
      const { error } = await resend.emails.send({ from, to: [to], replyTo: lucas, ...msg })
      if (error) console.error('loja3d: e-mail não enviado', p.orderNsu, error)
    } catch (err) {
      console.error('loja3d: e-mail não enviado', p.orderNsu, err)
    }
  }
}
