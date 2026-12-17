/* eslint-disable */
import * as types from './graphql'
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core'

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
  '\n  fragment CharityOrganizationItem on CharityOrganization {\n    id: rowId\n    name\n    url\n  }\n': typeof types.CharityOrganizationItemFragmentDoc
  '\n  fragment EventItem on Event {\n    id: rowId\n    name\n    start\n    end\n    streamUrl\n    commonDonationUrl\n    commonDonationIsLive\n    commonDonationAmount\n    gamesByEventId {\n      nodes {\n        ...GameItem\n      }\n    }\n  }\n': typeof types.EventItemFragmentDoc
  '\n  fragment GameEstimationNumericRoundItem on GameEstimationNumericRound {\n    id: rowId\n    answerCorrect\n    elementName\n    gameId\n  }\n': typeof types.GameEstimationNumericRoundItemFragmentDoc
  '\n  fragment GameEstimationNumericVoteItem on GameEstimationNumericVote {\n    id: rowId\n    answer\n    playerId\n    roundId\n  }\n': typeof types.GameEstimationNumericVoteItemFragmentDoc
  '\n  fragment GameItem on Game {\n    id: rowId\n    eventId\n    isActive\n    name\n    type\n  }\n': typeof types.GameItemFragmentDoc
  '\n  fragment GameRandomFactsRoundItem on GameRandomFactsRound {\n    id: rowId\n    answerCorrect\n    gameId\n  }\n': typeof types.GameRandomFactsRoundItemFragmentDoc
  '\n  fragment GameRandomFactsVoteItem on GameRandomFactsVote {\n    id: rowId\n    answer\n    playerId\n    roundId\n  }\n': typeof types.GameRandomFactsVoteItemFragmentDoc
  '\n  fragment PlayerItem on Player {\n    id: rowId\n    invitationCode\n    name\n    teamId\n  }\n': typeof types.PlayerItemFragmentDoc
  '\n  fragment TeamItem on Team {\n    id: rowId\n    eventId\n    name\n    emoji\n    charityOrganizationId\n    donationUrl\n    donationAmount\n    charityOrganizationByCharityOrganizationId {\n      ...CharityOrganizationItem\n    }\n  }\n': typeof types.TeamItemFragmentDoc
  '\n      mutation gameEstimationNumericVoteCreate(\n        $invitationCode: UUID!\n        $roundId: Int!\n        $answer: Float!\n      ) {\n        gameEstimationNumericVoteCreate(\n          input: {\n            invitationCode: $invitationCode\n            roundId: $roundId\n            answer: $answer\n          }\n        ) {\n          result {\n            ...GameEstimationNumericVoteItem\n          }\n        }\n      }\n    ': typeof types.GameEstimationNumericVoteCreateDocument
  '\n      mutation gameRandomFactsRoundAnswer(\n        $invitationCode: UUID!\n        $roundId: Int!\n        $answer: Int!\n      ) {\n        gameRandomFactsRoundAnswer(\n          input: {\n            invitationCode: $invitationCode\n            roundId: $roundId\n            answer: $answer\n          }\n        ) {\n          result {\n            ...GameRandomFactsRoundItem\n          }\n        }\n      }\n    ': typeof types.GameRandomFactsRoundAnswerDocument
  '\n      mutation gameRandomFactsRoundCreate(\n        $invitationCode: UUID!\n        $gameId: Int!\n      ) {\n        gameRandomFactsRoundCreate(\n          input: { invitationCode: $invitationCode, gameId: $gameId }\n        ) {\n          result {\n            ...GameRandomFactsRoundItem\n          }\n        }\n      }\n    ': typeof types.GameRandomFactsRoundCreateDocument
  '\n      mutation gameRandomFactsVoteCreate(\n        $invitationCode: UUID!\n        $roundId: Int!\n        $answer: Int!\n      ) {\n        gameRandomFactsVoteCreate(\n          input: {\n            invitationCode: $invitationCode\n            roundId: $roundId\n            answer: $answer\n          }\n        ) {\n          result {\n            ...GameRandomFactsVoteItem\n          }\n        }\n      }\n    ': typeof types.GameRandomFactsVoteCreateDocument
  '\n  query allEvents {\n    allEvents(orderBy: START_DESC) {\n      nodes {\n        ...EventItem\n      }\n    }\n  }\n': typeof types.AllEventsDocument
  '\n  query eventByName($eventName: String!) {\n    eventByName(name: $eventName) {\n      ...EventItem\n      gamesByEventId {\n        nodes {\n          id: rowId\n          isActive\n          name\n          type\n        }\n      }\n      teamsByEventId {\n        nodes {\n          ...TeamItem\n        }\n      }\n    }\n  }\n': typeof types.EventByNameDocument
  '\n  query allGameEstimationNumericRounds($gameId: Int!) {\n    allGameEstimationNumericRounds(\n      condition: { gameId: $gameId }\n      orderBy: ROW_ID_DESC\n    ) {\n      nodes {\n        ...GameEstimationNumericRoundItem\n      }\n    }\n  }\n': typeof types.AllGameEstimationNumericRoundsDocument
  '\n  query allGameRandomFactsRounds($gameId: Int!) {\n    allGameRandomFactsRounds(\n      condition: { gameId: $gameId }\n      orderBy: ROW_ID_DESC\n    ) {\n      nodes {\n        ...GameRandomFactsRoundItem\n      }\n    }\n  }\n': typeof types.AllGameRandomFactsRoundsDocument
  '\n  query gameRandomFactsVotes($roundId: Int!) {\n    allGameRandomFactsVotes(condition: { roundId: $roundId }) {\n      nodes {\n        ...GameRandomFactsVoteItem\n      }\n    }\n  }\n': typeof types.GameRandomFactsVotesDocument
  '\n  query allGames($eventId: Int!, $type: GameType) {\n    allGames(\n      condition: { eventId: $eventId, type: $type }\n      orderBy: ROW_ID_ASC\n    ) {\n      nodes {\n        ...GameItem\n      }\n    }\n  }\n': typeof types.AllGamesDocument
  '\n  query gameById($gameId: Int!) {\n    gameByRowId(rowId: $gameId) {\n      ...GameItem\n    }\n  }\n': typeof types.GameByIdDocument
  '\n  query gameEstimationNumericLeaderboard(\n    $invitationCode: UUID!\n    $gameId: Int!\n  ) {\n    gameEstimationNumericLeaderboard(\n      invitationCode: $invitationCode\n      gameId: $gameId\n    ) {\n      nodes {\n        playerName\n        totalPoints\n      }\n    }\n  }\n': typeof types.GameEstimationNumericLeaderboardDocument
  '\n  query gameEstimationNumericVoteByPlayerIdAndRoundId(\n    $playerId: Int!\n    $roundId: Int!\n  ) {\n    gameEstimationNumericVoteByPlayerIdAndRoundId(\n      playerId: $playerId\n      roundId: $roundId\n    ) {\n      ...GameEstimationNumericVoteItem\n    }\n  }\n': typeof types.GameEstimationNumericVoteByPlayerIdAndRoundIdDocument
  '\n  query gameRandomFactsRoundQuestionerName(\n    $invitationCode: UUID!\n    $roundId: Int!\n  ) {\n    gameRandomFactsRoundQuestionerName(\n      invitationCode: $invitationCode\n      roundId: $roundId\n    )\n  }\n': typeof types.GameRandomFactsRoundQuestionerNameDocument
  '\n  query gameRandomFactsVoteByPlayerIdAndRoundId(\n    $playerId: Int!\n    $roundId: Int!\n  ) {\n    gameRandomFactsVoteByPlayerIdAndRoundId(\n      playerId: $playerId\n      roundId: $roundId\n    ) {\n      ...GameRandomFactsVoteItem\n    }\n  }\n': typeof types.GameRandomFactsVoteByPlayerIdAndRoundIdDocument
  '\n  query playerByInvitationCodeFn($invitationCode: UUID!) {\n    eventDiscordInviteCode(invitationCode: $invitationCode)\n    playerByInvitationCodeFn(invitationCode: $invitationCode) {\n      nodes {\n        id: rowId\n        name\n        teamByTeamId {\n          id: rowId\n          name\n          emoji\n          charityOrganizationByCharityOrganizationId {\n            id: rowId\n            name\n            url\n          }\n          donationUrl\n          eventByEventId {\n            id: rowId\n            name\n            start\n            end\n            streamUrl\n            commonDonationUrl\n          }\n        }\n      }\n    }\n  }\n': typeof types.PlayerByInvitationCodeFnDocument
  '\n  query playerNameById($invitationCode: UUID!, $id: Int!) {\n    playerNameById(invitationCode: $invitationCode, id: $id)\n  }\n': typeof types.PlayerNameByIdDocument
  '\n      query stats($eventId: Int!) {\n        teamPlayerCount(eventId: $eventId) {\n          nodes {\n            id\n            playerCount\n          }\n        }\n        allTeams(condition: { eventId: $eventId }, orderBy: ROW_ID_ASC) {\n          nodes {\n            ...TeamItem\n          }\n          totalCount\n        }\n        allGames(condition: { eventId: $eventId }) {\n          nodes {\n            id: rowId\n            name\n            gameTeamScoresByGameId(orderBy: TEAM_ID_ASC) {\n              nodes {\n                id: rowId\n                score\n              }\n            }\n          }\n          totalCount\n        }\n      }\n    ': typeof types.StatsDocument
}
const documents: Documents = {
  '\n  fragment CharityOrganizationItem on CharityOrganization {\n    id: rowId\n    name\n    url\n  }\n':
    types.CharityOrganizationItemFragmentDoc,
  '\n  fragment EventItem on Event {\n    id: rowId\n    name\n    start\n    end\n    streamUrl\n    commonDonationUrl\n    commonDonationIsLive\n    commonDonationAmount\n    gamesByEventId {\n      nodes {\n        ...GameItem\n      }\n    }\n  }\n':
    types.EventItemFragmentDoc,
  '\n  fragment GameEstimationNumericRoundItem on GameEstimationNumericRound {\n    id: rowId\n    answerCorrect\n    elementName\n    gameId\n  }\n':
    types.GameEstimationNumericRoundItemFragmentDoc,
  '\n  fragment GameEstimationNumericVoteItem on GameEstimationNumericVote {\n    id: rowId\n    answer\n    playerId\n    roundId\n  }\n':
    types.GameEstimationNumericVoteItemFragmentDoc,
  '\n  fragment GameItem on Game {\n    id: rowId\n    eventId\n    isActive\n    name\n    type\n  }\n':
    types.GameItemFragmentDoc,
  '\n  fragment GameRandomFactsRoundItem on GameRandomFactsRound {\n    id: rowId\n    answerCorrect\n    gameId\n  }\n':
    types.GameRandomFactsRoundItemFragmentDoc,
  '\n  fragment GameRandomFactsVoteItem on GameRandomFactsVote {\n    id: rowId\n    answer\n    playerId\n    roundId\n  }\n':
    types.GameRandomFactsVoteItemFragmentDoc,
  '\n  fragment PlayerItem on Player {\n    id: rowId\n    invitationCode\n    name\n    teamId\n  }\n':
    types.PlayerItemFragmentDoc,
  '\n  fragment TeamItem on Team {\n    id: rowId\n    eventId\n    name\n    emoji\n    charityOrganizationId\n    donationUrl\n    donationAmount\n    charityOrganizationByCharityOrganizationId {\n      ...CharityOrganizationItem\n    }\n  }\n':
    types.TeamItemFragmentDoc,
  '\n      mutation gameEstimationNumericVoteCreate(\n        $invitationCode: UUID!\n        $roundId: Int!\n        $answer: Float!\n      ) {\n        gameEstimationNumericVoteCreate(\n          input: {\n            invitationCode: $invitationCode\n            roundId: $roundId\n            answer: $answer\n          }\n        ) {\n          result {\n            ...GameEstimationNumericVoteItem\n          }\n        }\n      }\n    ':
    types.GameEstimationNumericVoteCreateDocument,
  '\n      mutation gameRandomFactsRoundAnswer(\n        $invitationCode: UUID!\n        $roundId: Int!\n        $answer: Int!\n      ) {\n        gameRandomFactsRoundAnswer(\n          input: {\n            invitationCode: $invitationCode\n            roundId: $roundId\n            answer: $answer\n          }\n        ) {\n          result {\n            ...GameRandomFactsRoundItem\n          }\n        }\n      }\n    ':
    types.GameRandomFactsRoundAnswerDocument,
  '\n      mutation gameRandomFactsRoundCreate(\n        $invitationCode: UUID!\n        $gameId: Int!\n      ) {\n        gameRandomFactsRoundCreate(\n          input: { invitationCode: $invitationCode, gameId: $gameId }\n        ) {\n          result {\n            ...GameRandomFactsRoundItem\n          }\n        }\n      }\n    ':
    types.GameRandomFactsRoundCreateDocument,
  '\n      mutation gameRandomFactsVoteCreate(\n        $invitationCode: UUID!\n        $roundId: Int!\n        $answer: Int!\n      ) {\n        gameRandomFactsVoteCreate(\n          input: {\n            invitationCode: $invitationCode\n            roundId: $roundId\n            answer: $answer\n          }\n        ) {\n          result {\n            ...GameRandomFactsVoteItem\n          }\n        }\n      }\n    ':
    types.GameRandomFactsVoteCreateDocument,
  '\n  query allEvents {\n    allEvents(orderBy: START_DESC) {\n      nodes {\n        ...EventItem\n      }\n    }\n  }\n':
    types.AllEventsDocument,
  '\n  query eventByName($eventName: String!) {\n    eventByName(name: $eventName) {\n      ...EventItem\n      gamesByEventId {\n        nodes {\n          id: rowId\n          isActive\n          name\n          type\n        }\n      }\n      teamsByEventId {\n        nodes {\n          ...TeamItem\n        }\n      }\n    }\n  }\n':
    types.EventByNameDocument,
  '\n  query allGameEstimationNumericRounds($gameId: Int!) {\n    allGameEstimationNumericRounds(\n      condition: { gameId: $gameId }\n      orderBy: ROW_ID_DESC\n    ) {\n      nodes {\n        ...GameEstimationNumericRoundItem\n      }\n    }\n  }\n':
    types.AllGameEstimationNumericRoundsDocument,
  '\n  query allGameRandomFactsRounds($gameId: Int!) {\n    allGameRandomFactsRounds(\n      condition: { gameId: $gameId }\n      orderBy: ROW_ID_DESC\n    ) {\n      nodes {\n        ...GameRandomFactsRoundItem\n      }\n    }\n  }\n':
    types.AllGameRandomFactsRoundsDocument,
  '\n  query gameRandomFactsVotes($roundId: Int!) {\n    allGameRandomFactsVotes(condition: { roundId: $roundId }) {\n      nodes {\n        ...GameRandomFactsVoteItem\n      }\n    }\n  }\n':
    types.GameRandomFactsVotesDocument,
  '\n  query allGames($eventId: Int!, $type: GameType) {\n    allGames(\n      condition: { eventId: $eventId, type: $type }\n      orderBy: ROW_ID_ASC\n    ) {\n      nodes {\n        ...GameItem\n      }\n    }\n  }\n':
    types.AllGamesDocument,
  '\n  query gameById($gameId: Int!) {\n    gameByRowId(rowId: $gameId) {\n      ...GameItem\n    }\n  }\n':
    types.GameByIdDocument,
  '\n  query gameEstimationNumericLeaderboard(\n    $invitationCode: UUID!\n    $gameId: Int!\n  ) {\n    gameEstimationNumericLeaderboard(\n      invitationCode: $invitationCode\n      gameId: $gameId\n    ) {\n      nodes {\n        playerName\n        totalPoints\n      }\n    }\n  }\n':
    types.GameEstimationNumericLeaderboardDocument,
  '\n  query gameEstimationNumericVoteByPlayerIdAndRoundId(\n    $playerId: Int!\n    $roundId: Int!\n  ) {\n    gameEstimationNumericVoteByPlayerIdAndRoundId(\n      playerId: $playerId\n      roundId: $roundId\n    ) {\n      ...GameEstimationNumericVoteItem\n    }\n  }\n':
    types.GameEstimationNumericVoteByPlayerIdAndRoundIdDocument,
  '\n  query gameRandomFactsRoundQuestionerName(\n    $invitationCode: UUID!\n    $roundId: Int!\n  ) {\n    gameRandomFactsRoundQuestionerName(\n      invitationCode: $invitationCode\n      roundId: $roundId\n    )\n  }\n':
    types.GameRandomFactsRoundQuestionerNameDocument,
  '\n  query gameRandomFactsVoteByPlayerIdAndRoundId(\n    $playerId: Int!\n    $roundId: Int!\n  ) {\n    gameRandomFactsVoteByPlayerIdAndRoundId(\n      playerId: $playerId\n      roundId: $roundId\n    ) {\n      ...GameRandomFactsVoteItem\n    }\n  }\n':
    types.GameRandomFactsVoteByPlayerIdAndRoundIdDocument,
  '\n  query playerByInvitationCodeFn($invitationCode: UUID!) {\n    eventDiscordInviteCode(invitationCode: $invitationCode)\n    playerByInvitationCodeFn(invitationCode: $invitationCode) {\n      nodes {\n        id: rowId\n        name\n        teamByTeamId {\n          id: rowId\n          name\n          emoji\n          charityOrganizationByCharityOrganizationId {\n            id: rowId\n            name\n            url\n          }\n          donationUrl\n          eventByEventId {\n            id: rowId\n            name\n            start\n            end\n            streamUrl\n            commonDonationUrl\n          }\n        }\n      }\n    }\n  }\n':
    types.PlayerByInvitationCodeFnDocument,
  '\n  query playerNameById($invitationCode: UUID!, $id: Int!) {\n    playerNameById(invitationCode: $invitationCode, id: $id)\n  }\n':
    types.PlayerNameByIdDocument,
  '\n      query stats($eventId: Int!) {\n        teamPlayerCount(eventId: $eventId) {\n          nodes {\n            id\n            playerCount\n          }\n        }\n        allTeams(condition: { eventId: $eventId }, orderBy: ROW_ID_ASC) {\n          nodes {\n            ...TeamItem\n          }\n          totalCount\n        }\n        allGames(condition: { eventId: $eventId }) {\n          nodes {\n            id: rowId\n            name\n            gameTeamScoresByGameId(orderBy: TEAM_ID_ASC) {\n              nodes {\n                id: rowId\n                score\n              }\n            }\n          }\n          totalCount\n        }\n      }\n    ':
    types.StatsDocument,
}

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  fragment CharityOrganizationItem on CharityOrganization {\n    id: rowId\n    name\n    url\n  }\n',
): (typeof documents)['\n  fragment CharityOrganizationItem on CharityOrganization {\n    id: rowId\n    name\n    url\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  fragment EventItem on Event {\n    id: rowId\n    name\n    start\n    end\n    streamUrl\n    commonDonationUrl\n    commonDonationIsLive\n    commonDonationAmount\n    gamesByEventId {\n      nodes {\n        ...GameItem\n      }\n    }\n  }\n',
): (typeof documents)['\n  fragment EventItem on Event {\n    id: rowId\n    name\n    start\n    end\n    streamUrl\n    commonDonationUrl\n    commonDonationIsLive\n    commonDonationAmount\n    gamesByEventId {\n      nodes {\n        ...GameItem\n      }\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  fragment GameEstimationNumericRoundItem on GameEstimationNumericRound {\n    id: rowId\n    answerCorrect\n    elementName\n    gameId\n  }\n',
): (typeof documents)['\n  fragment GameEstimationNumericRoundItem on GameEstimationNumericRound {\n    id: rowId\n    answerCorrect\n    elementName\n    gameId\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  fragment GameEstimationNumericVoteItem on GameEstimationNumericVote {\n    id: rowId\n    answer\n    playerId\n    roundId\n  }\n',
): (typeof documents)['\n  fragment GameEstimationNumericVoteItem on GameEstimationNumericVote {\n    id: rowId\n    answer\n    playerId\n    roundId\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  fragment GameItem on Game {\n    id: rowId\n    eventId\n    isActive\n    name\n    type\n  }\n',
): (typeof documents)['\n  fragment GameItem on Game {\n    id: rowId\n    eventId\n    isActive\n    name\n    type\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  fragment GameRandomFactsRoundItem on GameRandomFactsRound {\n    id: rowId\n    answerCorrect\n    gameId\n  }\n',
): (typeof documents)['\n  fragment GameRandomFactsRoundItem on GameRandomFactsRound {\n    id: rowId\n    answerCorrect\n    gameId\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  fragment GameRandomFactsVoteItem on GameRandomFactsVote {\n    id: rowId\n    answer\n    playerId\n    roundId\n  }\n',
): (typeof documents)['\n  fragment GameRandomFactsVoteItem on GameRandomFactsVote {\n    id: rowId\n    answer\n    playerId\n    roundId\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  fragment PlayerItem on Player {\n    id: rowId\n    invitationCode\n    name\n    teamId\n  }\n',
): (typeof documents)['\n  fragment PlayerItem on Player {\n    id: rowId\n    invitationCode\n    name\n    teamId\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  fragment TeamItem on Team {\n    id: rowId\n    eventId\n    name\n    emoji\n    charityOrganizationId\n    donationUrl\n    donationAmount\n    charityOrganizationByCharityOrganizationId {\n      ...CharityOrganizationItem\n    }\n  }\n',
): (typeof documents)['\n  fragment TeamItem on Team {\n    id: rowId\n    eventId\n    name\n    emoji\n    charityOrganizationId\n    donationUrl\n    donationAmount\n    charityOrganizationByCharityOrganizationId {\n      ...CharityOrganizationItem\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n      mutation gameEstimationNumericVoteCreate(\n        $invitationCode: UUID!\n        $roundId: Int!\n        $answer: Float!\n      ) {\n        gameEstimationNumericVoteCreate(\n          input: {\n            invitationCode: $invitationCode\n            roundId: $roundId\n            answer: $answer\n          }\n        ) {\n          result {\n            ...GameEstimationNumericVoteItem\n          }\n        }\n      }\n    ',
): (typeof documents)['\n      mutation gameEstimationNumericVoteCreate(\n        $invitationCode: UUID!\n        $roundId: Int!\n        $answer: Float!\n      ) {\n        gameEstimationNumericVoteCreate(\n          input: {\n            invitationCode: $invitationCode\n            roundId: $roundId\n            answer: $answer\n          }\n        ) {\n          result {\n            ...GameEstimationNumericVoteItem\n          }\n        }\n      }\n    ']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n      mutation gameRandomFactsRoundAnswer(\n        $invitationCode: UUID!\n        $roundId: Int!\n        $answer: Int!\n      ) {\n        gameRandomFactsRoundAnswer(\n          input: {\n            invitationCode: $invitationCode\n            roundId: $roundId\n            answer: $answer\n          }\n        ) {\n          result {\n            ...GameRandomFactsRoundItem\n          }\n        }\n      }\n    ',
): (typeof documents)['\n      mutation gameRandomFactsRoundAnswer(\n        $invitationCode: UUID!\n        $roundId: Int!\n        $answer: Int!\n      ) {\n        gameRandomFactsRoundAnswer(\n          input: {\n            invitationCode: $invitationCode\n            roundId: $roundId\n            answer: $answer\n          }\n        ) {\n          result {\n            ...GameRandomFactsRoundItem\n          }\n        }\n      }\n    ']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n      mutation gameRandomFactsRoundCreate(\n        $invitationCode: UUID!\n        $gameId: Int!\n      ) {\n        gameRandomFactsRoundCreate(\n          input: { invitationCode: $invitationCode, gameId: $gameId }\n        ) {\n          result {\n            ...GameRandomFactsRoundItem\n          }\n        }\n      }\n    ',
): (typeof documents)['\n      mutation gameRandomFactsRoundCreate(\n        $invitationCode: UUID!\n        $gameId: Int!\n      ) {\n        gameRandomFactsRoundCreate(\n          input: { invitationCode: $invitationCode, gameId: $gameId }\n        ) {\n          result {\n            ...GameRandomFactsRoundItem\n          }\n        }\n      }\n    ']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n      mutation gameRandomFactsVoteCreate(\n        $invitationCode: UUID!\n        $roundId: Int!\n        $answer: Int!\n      ) {\n        gameRandomFactsVoteCreate(\n          input: {\n            invitationCode: $invitationCode\n            roundId: $roundId\n            answer: $answer\n          }\n        ) {\n          result {\n            ...GameRandomFactsVoteItem\n          }\n        }\n      }\n    ',
): (typeof documents)['\n      mutation gameRandomFactsVoteCreate(\n        $invitationCode: UUID!\n        $roundId: Int!\n        $answer: Int!\n      ) {\n        gameRandomFactsVoteCreate(\n          input: {\n            invitationCode: $invitationCode\n            roundId: $roundId\n            answer: $answer\n          }\n        ) {\n          result {\n            ...GameRandomFactsVoteItem\n          }\n        }\n      }\n    ']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query allEvents {\n    allEvents(orderBy: START_DESC) {\n      nodes {\n        ...EventItem\n      }\n    }\n  }\n',
): (typeof documents)['\n  query allEvents {\n    allEvents(orderBy: START_DESC) {\n      nodes {\n        ...EventItem\n      }\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query eventByName($eventName: String!) {\n    eventByName(name: $eventName) {\n      ...EventItem\n      gamesByEventId {\n        nodes {\n          id: rowId\n          isActive\n          name\n          type\n        }\n      }\n      teamsByEventId {\n        nodes {\n          ...TeamItem\n        }\n      }\n    }\n  }\n',
): (typeof documents)['\n  query eventByName($eventName: String!) {\n    eventByName(name: $eventName) {\n      ...EventItem\n      gamesByEventId {\n        nodes {\n          id: rowId\n          isActive\n          name\n          type\n        }\n      }\n      teamsByEventId {\n        nodes {\n          ...TeamItem\n        }\n      }\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query allGameEstimationNumericRounds($gameId: Int!) {\n    allGameEstimationNumericRounds(\n      condition: { gameId: $gameId }\n      orderBy: ROW_ID_DESC\n    ) {\n      nodes {\n        ...GameEstimationNumericRoundItem\n      }\n    }\n  }\n',
): (typeof documents)['\n  query allGameEstimationNumericRounds($gameId: Int!) {\n    allGameEstimationNumericRounds(\n      condition: { gameId: $gameId }\n      orderBy: ROW_ID_DESC\n    ) {\n      nodes {\n        ...GameEstimationNumericRoundItem\n      }\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query allGameRandomFactsRounds($gameId: Int!) {\n    allGameRandomFactsRounds(\n      condition: { gameId: $gameId }\n      orderBy: ROW_ID_DESC\n    ) {\n      nodes {\n        ...GameRandomFactsRoundItem\n      }\n    }\n  }\n',
): (typeof documents)['\n  query allGameRandomFactsRounds($gameId: Int!) {\n    allGameRandomFactsRounds(\n      condition: { gameId: $gameId }\n      orderBy: ROW_ID_DESC\n    ) {\n      nodes {\n        ...GameRandomFactsRoundItem\n      }\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query gameRandomFactsVotes($roundId: Int!) {\n    allGameRandomFactsVotes(condition: { roundId: $roundId }) {\n      nodes {\n        ...GameRandomFactsVoteItem\n      }\n    }\n  }\n',
): (typeof documents)['\n  query gameRandomFactsVotes($roundId: Int!) {\n    allGameRandomFactsVotes(condition: { roundId: $roundId }) {\n      nodes {\n        ...GameRandomFactsVoteItem\n      }\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query allGames($eventId: Int!, $type: GameType) {\n    allGames(\n      condition: { eventId: $eventId, type: $type }\n      orderBy: ROW_ID_ASC\n    ) {\n      nodes {\n        ...GameItem\n      }\n    }\n  }\n',
): (typeof documents)['\n  query allGames($eventId: Int!, $type: GameType) {\n    allGames(\n      condition: { eventId: $eventId, type: $type }\n      orderBy: ROW_ID_ASC\n    ) {\n      nodes {\n        ...GameItem\n      }\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query gameById($gameId: Int!) {\n    gameByRowId(rowId: $gameId) {\n      ...GameItem\n    }\n  }\n',
): (typeof documents)['\n  query gameById($gameId: Int!) {\n    gameByRowId(rowId: $gameId) {\n      ...GameItem\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query gameEstimationNumericLeaderboard(\n    $invitationCode: UUID!\n    $gameId: Int!\n  ) {\n    gameEstimationNumericLeaderboard(\n      invitationCode: $invitationCode\n      gameId: $gameId\n    ) {\n      nodes {\n        playerName\n        totalPoints\n      }\n    }\n  }\n',
): (typeof documents)['\n  query gameEstimationNumericLeaderboard(\n    $invitationCode: UUID!\n    $gameId: Int!\n  ) {\n    gameEstimationNumericLeaderboard(\n      invitationCode: $invitationCode\n      gameId: $gameId\n    ) {\n      nodes {\n        playerName\n        totalPoints\n      }\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query gameEstimationNumericVoteByPlayerIdAndRoundId(\n    $playerId: Int!\n    $roundId: Int!\n  ) {\n    gameEstimationNumericVoteByPlayerIdAndRoundId(\n      playerId: $playerId\n      roundId: $roundId\n    ) {\n      ...GameEstimationNumericVoteItem\n    }\n  }\n',
): (typeof documents)['\n  query gameEstimationNumericVoteByPlayerIdAndRoundId(\n    $playerId: Int!\n    $roundId: Int!\n  ) {\n    gameEstimationNumericVoteByPlayerIdAndRoundId(\n      playerId: $playerId\n      roundId: $roundId\n    ) {\n      ...GameEstimationNumericVoteItem\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query gameRandomFactsRoundQuestionerName(\n    $invitationCode: UUID!\n    $roundId: Int!\n  ) {\n    gameRandomFactsRoundQuestionerName(\n      invitationCode: $invitationCode\n      roundId: $roundId\n    )\n  }\n',
): (typeof documents)['\n  query gameRandomFactsRoundQuestionerName(\n    $invitationCode: UUID!\n    $roundId: Int!\n  ) {\n    gameRandomFactsRoundQuestionerName(\n      invitationCode: $invitationCode\n      roundId: $roundId\n    )\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query gameRandomFactsVoteByPlayerIdAndRoundId(\n    $playerId: Int!\n    $roundId: Int!\n  ) {\n    gameRandomFactsVoteByPlayerIdAndRoundId(\n      playerId: $playerId\n      roundId: $roundId\n    ) {\n      ...GameRandomFactsVoteItem\n    }\n  }\n',
): (typeof documents)['\n  query gameRandomFactsVoteByPlayerIdAndRoundId(\n    $playerId: Int!\n    $roundId: Int!\n  ) {\n    gameRandomFactsVoteByPlayerIdAndRoundId(\n      playerId: $playerId\n      roundId: $roundId\n    ) {\n      ...GameRandomFactsVoteItem\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query playerByInvitationCodeFn($invitationCode: UUID!) {\n    eventDiscordInviteCode(invitationCode: $invitationCode)\n    playerByInvitationCodeFn(invitationCode: $invitationCode) {\n      nodes {\n        id: rowId\n        name\n        teamByTeamId {\n          id: rowId\n          name\n          emoji\n          charityOrganizationByCharityOrganizationId {\n            id: rowId\n            name\n            url\n          }\n          donationUrl\n          eventByEventId {\n            id: rowId\n            name\n            start\n            end\n            streamUrl\n            commonDonationUrl\n          }\n        }\n      }\n    }\n  }\n',
): (typeof documents)['\n  query playerByInvitationCodeFn($invitationCode: UUID!) {\n    eventDiscordInviteCode(invitationCode: $invitationCode)\n    playerByInvitationCodeFn(invitationCode: $invitationCode) {\n      nodes {\n        id: rowId\n        name\n        teamByTeamId {\n          id: rowId\n          name\n          emoji\n          charityOrganizationByCharityOrganizationId {\n            id: rowId\n            name\n            url\n          }\n          donationUrl\n          eventByEventId {\n            id: rowId\n            name\n            start\n            end\n            streamUrl\n            commonDonationUrl\n          }\n        }\n      }\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query playerNameById($invitationCode: UUID!, $id: Int!) {\n    playerNameById(invitationCode: $invitationCode, id: $id)\n  }\n',
): (typeof documents)['\n  query playerNameById($invitationCode: UUID!, $id: Int!) {\n    playerNameById(invitationCode: $invitationCode, id: $id)\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n      query stats($eventId: Int!) {\n        teamPlayerCount(eventId: $eventId) {\n          nodes {\n            id\n            playerCount\n          }\n        }\n        allTeams(condition: { eventId: $eventId }, orderBy: ROW_ID_ASC) {\n          nodes {\n            ...TeamItem\n          }\n          totalCount\n        }\n        allGames(condition: { eventId: $eventId }) {\n          nodes {\n            id: rowId\n            name\n            gameTeamScoresByGameId(orderBy: TEAM_ID_ASC) {\n              nodes {\n                id: rowId\n                score\n              }\n            }\n          }\n          totalCount\n        }\n      }\n    ',
): (typeof documents)['\n      query stats($eventId: Int!) {\n        teamPlayerCount(eventId: $eventId) {\n          nodes {\n            id\n            playerCount\n          }\n        }\n        allTeams(condition: { eventId: $eventId }, orderBy: ROW_ID_ASC) {\n          nodes {\n            ...TeamItem\n          }\n          totalCount\n        }\n        allGames(condition: { eventId: $eventId }) {\n          nodes {\n            id: rowId\n            name\n            gameTeamScoresByGameId(orderBy: TEAM_ID_ASC) {\n              nodes {\n                id: rowId\n                score\n              }\n            }\n          }\n          totalCount\n        }\n      }\n    ']

export function graphql(source: string) {
  return (documents as any)[source] ?? {}
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> =
  TDocumentNode extends DocumentNode<infer TType, any> ? TType : never
