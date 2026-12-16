import { useQuery } from '@urql/vue'
import { graphql } from '~~/gql/generated'
import type { PlayerNameByIdQueryVariables } from '~~/gql/generated/graphql'

export const usePlayerNameByIdQuery = (
  variables: PlayerNameByIdQueryVariables,
) =>
  useQuery({
    query: playerNameByIdQuery,
    variables,
  })

export const playerNameByIdQuery = graphql(`
  query playerNameById($invitationCode: UUID!, $id: Int!) {
    playerNameById(invitationCode: $invitationCode, id: $id)
  }
`)
