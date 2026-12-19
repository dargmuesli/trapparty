import { createError, useRuntimeConfig } from 'nuxt/server'

export interface VibetypeGuest {
  guestId: string
  attendanceId?: string
  arrivedAt?: number
  checkedOut?: boolean
  name: string
  vibetypeEventId: string
}

interface Contact {
  firstName?: string | null
  nickname?: string | null
}

interface AttendanceNode {
  checkedOut?: boolean | null
  createdAt: string
  rowId: string
}

const nameGet = (contact?: Contact | null) =>
  contact?.nickname || contact?.firstName || '?'

// Shortcut: reads guests with the organizer's own session token from a secret. Upgrade path: an OAuth client grant for TrapParty as a vibetype app, scoped to the event it is installed on.
const request = async <T>(
  query: string,
  variables: Record<string, unknown>,
) => {
  const { graphqlUrl, jwt } = useRuntimeConfig().trapparty.vibetype

  if (!jwt) {
    throw createError({
      status: 500,
      statusText: 'Vibetype access not configured',
    })
  }

  const response = (await fetch(graphqlUrl, {
    body: JSON.stringify({ query, variables }),
    headers: {
      authorization: `Bearer ${jwt}`,
      'content-type': 'application/json',
    },
    method: 'POST',
  })
    .then(async (r) => {
      const text = await r.text()
      try {
        return JSON.parse(text)
      } catch {
        // a proxy or firewall in between answers with HTML, whose status and start tell which one
        return {
          errors: [{ message: `HTTP ${r.status}: ${text.slice(0, 300)}` }],
        }
      }
    })
    .catch((error) => ({ errors: [{ message: String(error) }] }))) as {
    data?: T
    errors?: { message: string }[]
  }

  if (response.errors?.length || !response.data) {
    console.error('Vibetype request failed', response.errors)
    throw createError({ status: 502, statusText: 'Vibetype request failed' })
  }

  return response.data
}

export const vibetypeGuestByAttendanceId = async (attendanceId: string) => {
  const data = await request<{
    attendanceByRowId:
      | (AttendanceNode & {
          guestByGuestId?: {
            contactByContactId?: Contact | null
            eventId: string
            rowId: string
          } | null
        })
      | null
  }>(
    `query TwinAttendance($id: UUID!) {
      attendanceByRowId(rowId: $id) {
        checkedOut
        createdAt
        rowId
        guestByGuestId { eventId rowId contactByContactId { firstName nickname } }
      }
    }`,
    { id: attendanceId },
  )

  const attendance = data.attendanceByRowId
  const guest = attendance?.guestByGuestId
  if (!attendance || !guest) return undefined

  return {
    arrivedAt: Date.parse(attendance.createdAt),
    attendanceId: attendance.rowId,
    checkedOut: !!attendance.checkedOut,
    guestId: guest.rowId,
    name: nameGet(guest.contactByContactId),
    vibetypeEventId: guest.eventId,
  } satisfies VibetypeGuest
}

export const vibetypeGuestByGuestId = async (guestId: string) => {
  const data = await request<{
    guestByRowId: {
      attendanceByGuestId?: AttendanceNode | null
      contactByContactId?: Contact | null
      eventId: string
      rowId: string
    } | null
  }>(
    `query TwinGuest($id: UUID!) {
      guestByRowId(rowId: $id) {
        eventId
        rowId
        contactByContactId { firstName nickname }
        attendanceByGuestId { checkedOut createdAt rowId }
      }
    }`,
    { id: guestId },
  )

  const guest = data.guestByRowId
  if (!guest) return undefined

  const attendance = guest.attendanceByGuestId
  return {
    arrivedAt: attendance ? Date.parse(attendance.createdAt) : undefined,
    attendanceId: attendance?.rowId,
    checkedOut: !!attendance?.checkedOut,
    guestId: guest.rowId,
    name: nameGet(guest.contactByContactId),
    vibetypeEventId: guest.eventId,
  } satisfies VibetypeGuest
}
