import { useMutation } from '@urql/vue'
import { graphql } from '~~/gql/generated'

export const useGameRandomFactsVoteCreateMutation = () =>
  useMutation(
    graphql(`
      mutation gameRandomFactsVoteCreate(
        $invitationCode: UUID!
        $roundId: Int!
        $answer: Int!
      ) {
        gameRandomFactsVoteCreate(
          input: {
            invitationCode: $invitationCode
            roundId: $roundId
            answer: $answer
          }
        ) {
          result {
            ...GameRandomFactsVoteItem
          }
        }
      }
    `),
  )
