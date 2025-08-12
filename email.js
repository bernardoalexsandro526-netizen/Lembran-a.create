import mercadopago from "mercadopago";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res){
  if(req.method !== "POST") return res.status(405).json({error:"Method not allowed"});
  try{
    const { paymentId, to, filename = "lembranca.html", htmlBase64, subject = "Sua Lembrança Digital" } = req.body || {};
    if(!paymentId || !to || !htmlBase64) return res.status(400).json({error:"Campos obrigatórios: paymentId, to, htmlBase64"});

    mercadopago.configure({ access_token: process.env.MP_ACCESS_TOKEN });
    const { response } = await mercadopago.payment.findById(paymentId);
    if(response.status !== "approved"){
      return res.status(400).json({error:"Pagamento ainda não aprovado"});
    }

    const buffer = Buffer.from(htmlBase64, "base64");

    const email = await resend.emails.send({
      from: process.env.FROM_EMAIL,
      to,
      subject,
      html: `<p>Obrigado pela compra! Sua Lembrança Digital segue em anexo.<br>Qualquer dúvida, responda este e‑mail.</p>`,
      attachments: [
        {
          filename,
          content: buffer,
          contentType: "text/html"
        }
      ]
    });

    return res.status(200).json({ ok:true, id: email?.id });
  }catch(err){
    console.error(err);
    return res.status(500).json({error:"Falha ao enviar e‑mail"});
  }
}
