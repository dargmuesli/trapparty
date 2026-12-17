import { randomUUID } from 'node:crypto'

import { createError, defineEventHandler } from 'nuxt/server'

export default defineEventHandler(async (event) => {
  const body = await twinBody(event)
  const isViaWristband = body.invitationCode === undefined

  const guest = isViaWristband
    ? await vibetypeGuestByAttendanceId(
        twinUuid(body.attendanceId, 'attendanceId'),
      )
    : await vibetypeGuestByGuestId(
        twinUuid(body.invitationCode, 'invitationCode'),
      )

  if (!guest) throw createError({ status: 404, statusText: 'Unknown guest' })

  const token = randomUUID()

  await twinStoreChange((current) => {
    if (isViaWristband) {
      if (current.claimed.includes(guest.guestId))
        throw createError({
          status: 409,
          statusText: 'Wristband already claimed',
        })
      current.claimed.push(guest.guestId)
    }

    current.state.players[guest.guestId] ??= {
      guestId: guest.guestId,
      name: guest.name,
      searching: false,
      seenAt: Date.now(),
    }
    twinPlayerUpdate(current.state, guest)
    current.sessions[token] = guest.guestId
  })

  return { token, view: await twinViewOf(guest.guestId) }
})
