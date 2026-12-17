import { useMutation } from '@urql/vue'
import { graphql } from '~~/gql/generated'

export const useGameRandomFactsRoundAnswerMutation = () =>
  useMutation(
    graphql(`
      mutation gameRandomFactsRoundAnswer(
        $invitationCode: UUID!
        $roundId: Int!
        $answer: Int!
      ) {
        gameRandomFactsRoundAnswer(
          input: {
            invitationCode: $invitationCode
            roundId: $roundId
            answer: $answer
          }
        ) {
          result {
            ...GameRandomFactsRoundItem
          }
        }
      }
    `),
  )
