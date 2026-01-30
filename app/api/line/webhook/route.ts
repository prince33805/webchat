export async function POST(req: Request) {
  const body = await req.json()

  console.log('LINE WEBHOOK:', body)

  return Response.json({ status: 'ok' })
}
