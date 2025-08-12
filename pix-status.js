import mercadopago from "mercadopago";

export default async function handler(req, res){
  try{
    const { id } = req.query;
    if(!id) return res.status(400).json({error:"id é obrigatório"});

    mercadopago.configure({ access_token: process.env.MP_ACCESS_TOKEN });
    const { response } = await mercadopago.payment.findById(id);

    return res.status(200).json({ id: response.id, status: response.status });
  }catch(err){
    console.error(err);
    return res.status(500).json({error:"Erro ao consultar status"});
  }
}
