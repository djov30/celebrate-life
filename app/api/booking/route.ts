import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL
  if (!webhookUrl) {
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 500 })
  }

  const body = await request.json()
  const {
    name, email, phone, eventType, eventDate,
    guestCount, venue, services, budget, message
  } = body

  const embed = {
    title: '🎉 New Booking Request',
    color: 0x9333ea,
    fields: [
      { name: 'Name', value: name || 'N/A', inline: true },
      { name: 'Email', value: email || 'N/A', inline: true },
      { name: 'Phone', value: phone || 'N/A', inline: true },
      { name: 'Event Type', value: eventType || 'N/A', inline: true },
      { name: 'Event Date', value: eventDate || 'N/A', inline: true },
      { name: 'Guest Count', value: guestCount || 'N/A', inline: true },
      { name: 'Venue', value: venue || 'N/A', inline: true },
      { name: 'Budget', value: budget || 'N/A', inline: true },
      { name: 'Services', value: services?.length ? services.join(', ') : 'N/A', inline: false },
      { name: 'Message', value: message || 'N/A', inline: false },
    ],
    timestamp: new Date().toISOString(),
    footer: { text: 'Celebrate Life Events' },
  }

  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ embeds: [embed] }),
  })

  if (!res.ok) {
    return NextResponse.json({ error: 'Failed to send notification' }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
