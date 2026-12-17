import { graphql } from '~~/gql/generated'

export const gameRandomFactsRoundQuestionerNameQuery = graphql(`
  query gameRandomFactsRoundQuestionerName(
    $invitationCode: UUID!
    $roundId: Int!
  ) {
    gameRandomFactsRoundQuestionerName(
      invitationCode: $invitationCode
      roundId: $roundId
    )
  }
`)
