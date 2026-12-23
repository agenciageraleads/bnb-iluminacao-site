import type { Metadata } from "next"

export const metadata: Metadata = { title: "Prazo, trocas e privacidade | B&B 3D", robots: { index: false, follow: true } }

// RASCUNHO para o Lucas (e o contador/advogado) revisarem antes de a loja abrir.
const SECOES = [
    {
        t: "Prazo de produção",
        p: [
            "Cada peça é impressa depois do pagamento. O prazo de produção aparece no carrinho antes de pagar: até 3 dias úteis quando as cores estão em estoque e até 7 dias úteis quando a cor da faixa é comprada para o pedido.",
            "O prazo do frete começa a contar quando o pedido é despachado. O código de rastreio vai pelo WhatsApp.",
        ],
    },
    {
        t: "Arrependimento",
        p: [
            "Em compras pela internet, você pode desistir em até 7 dias depois de receber (Código de Defesa do Consumidor, art. 49). Fale com a gente pelo WhatsApp ou por e-mail, devolva a peça como recebeu e devolvemos o valor pago, incluindo o frete de ida.",
            "As peças levam o nome escolhido por você. Se a desistência acontecer antes de a impressão começar, devolvemos tudo. Depois de impressa, a gente conversa caso a caso para chegar a uma solução justa.",
        ],
    },
    {
        t: "Peça com defeito ou quebrada no transporte",
        p: [
            "Mande uma foto da peça e da embalagem em até 7 dias depois de receber. Imprimimos de novo e enviamos sem custo, ou devolvemos o valor, como você preferir.",
            "Pequenas linhas de camada fazem parte da impressão 3D e não são defeito.",
        ],
    },
    {
        t: "Pagamento",
        p: ["Pix ou cartão, pelo ambiente seguro da InfinitePay. A B&B 3D não vê nem guarda os dados do seu cartão."],
    },
    {
        t: "Privacidade",
        p: [
            "Pedimos nome, e-mail, WhatsApp e endereço só para produzir, entregar e dar suporte ao seu pedido (Lei Geral de Proteção de Dados, Lei 13.709/2018). Não vendemos nem repassamos seus dados, a não ser para a transportadora entregar e para a InfinitePay processar o pagamento.",
            "Para pedir uma cópia ou a exclusão dos seus dados, escreva para contato@bebiluminacao.com.",
        ],
    },
    {
        t: "Quem vende",
        p: ["B&B 3D, impressão 3D da B&B Iluminação, Goiânia-GO. WhatsApp (62) 98243-5286."],
    },
]

export default function PoliticasPage() {
    return (
        <main className="container mx-auto px-4 max-w-3xl py-12 md:py-20">
            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-10">Prazo, trocas e privacidade</h1>
            <div className="space-y-10">
                {SECOES.map(s => (
                    <section key={s.t}>
                        <h2 className="text-xl font-black mb-3">{s.t}</h2>
                        <div className="space-y-3 text-industrial-700 leading-relaxed">{s.p.map((x, i) => <p key={i}>{x}</p>)}</div>
                    </section>
                ))}
            </div>
        </main>
    )
}
