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

  const session = { eventId: await twinEventOf(guest), guestId: guest.guestId }

  if (isViaWristband && !(await twinClaim(session)))
    throw createError({ status: 409, statusText: 'Wristband already claimed' })

  const token = await twinSessionCreate(session)
  const round = await twinRoundActive(session.eventId)
  if (round) await twinStoreChange(round.id, (s) => twinPlayerUpdate(s, guest))

  return { token, view: await twinViewOf(session, round) }
})
