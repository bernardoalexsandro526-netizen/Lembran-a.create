# Lembrança Digital + PIX (Vercel)
Passo a passo (pelo celular):
1. Suba esta pasta como um repositório no GitHub (nome sugerido: `lembranca-pix`).
2. Na Vercel, conecte seu GitHub e importe o repositório.
3. Em Settings → Environment Variables, crie:
   - MP_ACCESS_TOKEN (Mercado Pago - Produção)
   - RESEND_API_KEY (Resend)
   - FROM_EMAIL (ex.: `Lembranças <no-reply@seudominio.com>`)
4. Faça o Deploy. Abra a URL pública para usar o builder.
