import { useMutation } from '@urql/vue'
import { graphql } from '~~/gql/generated'

export const useGameEstimationNumericVoteCreateMutation = () =>
  useMutation(
    graphql(`
      mutation gameEstimationNumericVoteCreate(
        $invitationCode: UUID!
        $roundId: Int!
        $answer: Float!
      ) {
        gameEstimationNumericVoteCreate(
          input: {
            invitationCode: $invitationCode
            roundId: $roundId
            answer: $answer
          }
        ) {
          result {
            ...GameEstimationNumericVoteItem
          }
        }
      }
    `),
  )
