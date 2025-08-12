import mercadopago from "mercadopago";

export default async function handler(req, res){
  if(req.method !== "POST") return res.status(405).json({error:"Method not allowed"});
  try{
    const { email, title="Lembrança Digital", amount=19.9, slug="lembranca" } = req.body || {};
    if(!email) return res.status(400).json({error:"email é obrigatório"});

    mercadopago.configure({ access_token: process.env.MP_ACCESS_TOKEN });

    const paymentData = {
      transaction_amount: Number(amount),
      description: `${title} • ${slug}`.slice(0,255),
      payment_method_id: "pix",
      payer: { email },
      metadata: { slug }
    };

    const { response } = await mercadopago.payment.create(paymentData);
    const tx = response?.point_of_interaction?.transaction_data;

    return res.status(200).json({
      id: response.id,
      status: response.status,
      qr_code: tx?.qr_code,
      qr_base64: tx?.qr_code_base64,
      expires_at: tx?.qr_code_expiration_date
    });
  }catch(err){
    console.error(err);
    return res.status(500).json({error:"Erro ao criar PIX"});
  }
}
