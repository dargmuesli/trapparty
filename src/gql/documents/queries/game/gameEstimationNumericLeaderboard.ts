import { useQuery } from '@urql/vue'
import { graphql } from '~~/gql/generated'
import type { GameEstimationNumericLeaderboardQueryVariables } from '~~/gql/generated/graphql'

export const useGameEstimationNumericLeaderboardQuery = (
  variables: GameEstimationNumericLeaderboardQueryVariables,
) =>
  useQuery({
    query: gameEstimationNumericLeaderboardQuery,
    variables,
  })

export const gameEstimationNumericLeaderboardQuery = graphql(`
  query gameEstimationNumericLeaderboard(
    $invitationCode: UUID!
    $gameId: Int!
  ) {
    gameEstimationNumericLeaderboard(
      invitationCode: $invitationCode
      gameId: $gameId
    ) {
      nodes {
        playerName
        totalPoints
      }
    }
  }
`)
