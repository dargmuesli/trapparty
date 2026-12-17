import { useMutation } from '@urql/vue'
import { graphql } from '~~/gql/generated'

export const useGameRandomFactsRoundCreateMutation = () =>
  useMutation(
    graphql(`
      mutation gameRandomFactsRoundCreate(
        $invitationCode: UUID!
        $gameId: Int!
      ) {
        gameRandomFactsRoundCreate(
          input: { invitationCode: $invitationCode, gameId: $gameId }
        ) {
          result {
            ...GameRandomFactsRoundItem
          }
        }
      }
    `),
  )
