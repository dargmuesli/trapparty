/* eslint-disable @typescript-eslint/no-explicit-any */
import type {
  cacheExchange,
  Resolver as GraphCacheResolver,
  UpdateResolver as GraphCacheUpdateResolver,
  OptimisticMutationResolver as GraphCacheOptimisticMutationResolver,
} from '@urql/exchange-graphcache'

export type Maybe<T> = T | null
export type InputMaybe<T> = Maybe<T>
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string }
  String: { input: string; output: string }
  Boolean: { input: boolean; output: boolean }
  Int: { input: number; output: number }
  Float: { input: number; output: number }
  BigInt: { input: number; output: number }
  Cursor: { input: string; output: string }
  Datetime: { input: string; output: string }
  UUID: { input: string; output: string }
}

/** Charity organizations. */
export type CharityOrganization = Node & {
  __typename?: 'CharityOrganization'
  /** The charity organization's department. */
  department?: Maybe<Scalars['String']['output']>
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output']
  /** The charity organization's name. */
  name: Scalars['String']['output']
  /** The charity organization's internal id. */
  rowId: Scalars['Int']['output']
  /** The charity organization's url. */
  url: Scalars['String']['output']
}

/**
 * A condition to be used against `CharityOrganization` object types. All fields
 * are tested for equality and combined with a logical ‘and.’
 */
export type CharityOrganizationCondition = {
  /** Checks for equality with the object’s `name` field. */
  name?: InputMaybe<Scalars['String']['input']>
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['Int']['input']>
  /** Checks for equality with the object’s `url` field. */
  url?: InputMaybe<Scalars['String']['input']>
}

/** A connection to a list of `CharityOrganization` values. */
export type CharityOrganizationConnection = {
  __typename?: 'CharityOrganizationConnection'
  /** A list of edges which contains the `CharityOrganization` and cursor to aid in pagination. */
  edges: Array<CharityOrganizationEdge>
  /** A list of `CharityOrganization` objects. */
  nodes: Array<CharityOrganization>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  /** The count of *all* `CharityOrganization` you could get from the connection. */
  totalCount: Scalars['Int']['output']
}

/** A `CharityOrganization` edge in the connection. */
export type CharityOrganizationEdge = {
  __typename?: 'CharityOrganizationEdge'
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>
  /** The `CharityOrganization` at the end of the edge. */
  node: CharityOrganization
}

/** Methods to use when ordering `CharityOrganization`. */
export enum CharityOrganizationOrderBy {
  NameAsc = 'NAME_ASC',
  NameDesc = 'NAME_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC',
  UrlAsc = 'URL_ASC',
  UrlDesc = 'URL_DESC',
}

/** Events. */
export type Event = Node & {
  __typename?: 'Event'
  /** The event's common donation amount. */
  commonDonationAmount?: Maybe<Scalars['Float']['output']>
  /** Indicates whether the event's common donations are featured in the stream. */
  commonDonationIsLive?: Maybe<Scalars['Boolean']['output']>
  /** The event's common donation url. */
  commonDonationUrl?: Maybe<Scalars['String']['output']>
  /** The event's end timestamp. */
  end?: Maybe<Scalars['Datetime']['output']>
  /** Reads and enables pagination through a set of `Game`. */
  gamesByEventId: GameConnection
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output']
  name: Scalars['String']['output']
  /** The events's internal id. */
  rowId: Scalars['Int']['output']
  /** The event's start timestamp. */
  start: Scalars['Datetime']['output']
  /** The event's stream url. */
  streamUrl?: Maybe<Scalars['String']['output']>
  /** Reads and enables pagination through a set of `Team`. */
  teamsByEventId: TeamConnection
}

/** Events. */
export type EventGamesByEventIdArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<GameCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<GameOrderBy>>
}

/** Events. */
export type EventTeamsByEventIdArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<TeamCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<TeamOrderBy>>
}

/** A condition to be used against `Event` object types. All fields are tested for equality and combined with a logical ‘and.’ */
export type EventCondition = {
  /** Checks for equality with the object’s `name` field. */
  name?: InputMaybe<Scalars['String']['input']>
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['Int']['input']>
  /** Checks for equality with the object’s `start` field. */
  start?: InputMaybe<Scalars['Datetime']['input']>
}

/** A connection to a list of `Event` values. */
export type EventConnection = {
  __typename?: 'EventConnection'
  /** A list of edges which contains the `Event` and cursor to aid in pagination. */
  edges: Array<EventEdge>
  /** A list of `Event` objects. */
  nodes: Array<Event>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  /** The count of *all* `Event` you could get from the connection. */
  totalCount: Scalars['Int']['output']
}

/** A `Event` edge in the connection. */
export type EventEdge = {
  __typename?: 'EventEdge'
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>
  /** The `Event` at the end of the edge. */
  node: Event
}

/** Methods to use when ordering `Event`. */
export enum EventOrderBy {
  NameAsc = 'NAME_ASC',
  NameDesc = 'NAME_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC',
  StartAsc = 'START_ASC',
  StartDesc = 'START_DESC',
}

/** Games. */
export type Game = Node & {
  __typename?: 'Game'
  /** Reads a single `Event` that is related to this `Game`. */
  eventByEventId?: Maybe<Event>
  /** The game's internal event id */
  eventId: Scalars['Int']['output']
  /** Reads and enables pagination through a set of `GameEstimationNumericRound`. */
  gameEstimationNumericRoundsByGameId: GameEstimationNumericRoundConnection
  /** Reads and enables pagination through a set of `GameRandomFactsRound`. */
  gameRandomFactsRoundsByGameId: GameRandomFactsRoundConnection
  /** Reads and enables pagination through a set of `GameTeamScore`. */
  gameTeamScoresByGameId: GameTeamScoreConnection
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output']
  /** The games's activeness. */
  isActive: Scalars['Boolean']['output']
  /** The games's name. */
  name: Scalars['String']['output']
  /** The games's internal id. */
  rowId: Scalars['Int']['output']
  /** The game's type */
  type: GameType
}

/** Games. */
export type GameGameEstimationNumericRoundsByGameIdArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<GameEstimationNumericRoundCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<GameEstimationNumericRoundOrderBy>>
}

/** Games. */
export type GameGameRandomFactsRoundsByGameIdArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<GameRandomFactsRoundCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<GameRandomFactsRoundOrderBy>>
}

/** Games. */
export type GameGameTeamScoresByGameIdArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<GameTeamScoreCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<GameTeamScoreOrderBy>>
}

/** A condition to be used against `Game` object types. All fields are tested for equality and combined with a logical ‘and.’ */
export type GameCondition = {
  /** Checks for equality with the object’s `eventId` field. */
  eventId?: InputMaybe<Scalars['Int']['input']>
  /** Checks for equality with the object’s `name` field. */
  name?: InputMaybe<Scalars['String']['input']>
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['Int']['input']>
  /** Checks for equality with the object’s `type` field. */
  type?: InputMaybe<GameType>
}

/** A connection to a list of `Game` values. */
export type GameConnection = {
  __typename?: 'GameConnection'
  /** A list of edges which contains the `Game` and cursor to aid in pagination. */
  edges: Array<GameEdge>
  /** A list of `Game` objects. */
  nodes: Array<Game>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  /** The count of *all* `Game` you could get from the connection. */
  totalCount: Scalars['Int']['output']
}

/** A `Game` edge in the connection. */
export type GameEdge = {
  __typename?: 'GameEdge'
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>
  /** The `Game` at the end of the edge. */
  node: Game
}

/** A connection to a list of `GameEstimationNumericLeaderboardRecord` values. */
export type GameEstimationNumericLeaderboardConnection = {
  __typename?: 'GameEstimationNumericLeaderboardConnection'
  /** A list of edges which contains the `GameEstimationNumericLeaderboardRecord` and cursor to aid in pagination. */
  edges: Array<GameEstimationNumericLeaderboardEdge>
  /** A list of `GameEstimationNumericLeaderboardRecord` objects. */
  nodes: Array<GameEstimationNumericLeaderboardRecord>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  /** The count of *all* `GameEstimationNumericLeaderboardRecord` you could get from the connection. */
  totalCount: Scalars['Int']['output']
}

/** A `GameEstimationNumericLeaderboardRecord` edge in the connection. */
export type GameEstimationNumericLeaderboardEdge = {
  __typename?: 'GameEstimationNumericLeaderboardEdge'
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>
  /** The `GameEstimationNumericLeaderboardRecord` at the end of the edge. */
  node: GameEstimationNumericLeaderboardRecord
}

export type GameEstimationNumericLeaderboardRecord = {
  __typename?: 'GameEstimationNumericLeaderboardRecord'
  playerName?: Maybe<Scalars['String']['output']>
  totalPoints?: Maybe<Scalars['Int']['output']>
}

/** A round of a numeric estimation game. */
export type GameEstimationNumericRound = Node & {
  __typename?: 'GameEstimationNumericRound'
  /** The round's correct answer. */
  answerCorrect?: Maybe<Scalars['Float']['output']>
  /** The round's element name */
  elementName: Scalars['String']['output']
  /** Reads a single `Game` that is related to this `GameEstimationNumericRound`. */
  gameByGameId?: Maybe<Game>
  /** Reads and enables pagination through a set of `GameEstimationNumericVote`. */
  gameEstimationNumericVotesByRoundId: GameEstimationNumericVoteConnection
  /** The round's internal game id */
  gameId: Scalars['Int']['output']
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output']
  /** The round's internal id. */
  rowId: Scalars['Int']['output']
}

/** A round of a numeric estimation game. */
export type GameEstimationNumericRoundGameEstimationNumericVotesByRoundIdArgs =
  {
    after?: InputMaybe<Scalars['Cursor']['input']>
    before?: InputMaybe<Scalars['Cursor']['input']>
    condition?: InputMaybe<GameEstimationNumericVoteCondition>
    first?: InputMaybe<Scalars['Int']['input']>
    last?: InputMaybe<Scalars['Int']['input']>
    offset?: InputMaybe<Scalars['Int']['input']>
    orderBy?: InputMaybe<Array<GameEstimationNumericVoteOrderBy>>
  }

/**
 * A condition to be used against `GameEstimationNumericRound` object types. All
 * fields are tested for equality and combined with a logical ‘and.’
 */
export type GameEstimationNumericRoundCondition = {
  /** Checks for equality with the object’s `gameId` field. */
  gameId?: InputMaybe<Scalars['Int']['input']>
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['Int']['input']>
}

/** A connection to a list of `GameEstimationNumericRound` values. */
export type GameEstimationNumericRoundConnection = {
  __typename?: 'GameEstimationNumericRoundConnection'
  /** A list of edges which contains the `GameEstimationNumericRound` and cursor to aid in pagination. */
  edges: Array<GameEstimationNumericRoundEdge>
  /** A list of `GameEstimationNumericRound` objects. */
  nodes: Array<GameEstimationNumericRound>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  /** The count of *all* `GameEstimationNumericRound` you could get from the connection. */
  totalCount: Scalars['Int']['output']
}

/** A `GameEstimationNumericRound` edge in the connection. */
export type GameEstimationNumericRoundEdge = {
  __typename?: 'GameEstimationNumericRoundEdge'
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>
  /** The `GameEstimationNumericRound` at the end of the edge. */
  node: GameEstimationNumericRound
}

/** Methods to use when ordering `GameEstimationNumericRound`. */
export enum GameEstimationNumericRoundOrderBy {
  GameIdAsc = 'GAME_ID_ASC',
  GameIdDesc = 'GAME_ID_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC',
}

/** A vote of a numeric estimation game round. */
export type GameEstimationNumericVote = Node & {
  __typename?: 'GameEstimationNumericVote'
  /** The vote's answer. */
  answer: Scalars['Float']['output']
  /** Reads a single `GameEstimationNumericRound` that is related to this `GameEstimationNumericVote`. */
  gameEstimationNumericRoundByRoundId?: Maybe<GameEstimationNumericRound>
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output']
  /** The vote's internal player id */
  playerId: Scalars['Int']['output']
  /** The vote's internal round id. */
  roundId: Scalars['Int']['output']
  /** The vote's internal id. */
  rowId: Scalars['Int']['output']
}

/**
 * A condition to be used against `GameEstimationNumericVote` object types. All
 * fields are tested for equality and combined with a logical ‘and.’
 */
export type GameEstimationNumericVoteCondition = {
  /** Checks for equality with the object’s `playerId` field. */
  playerId?: InputMaybe<Scalars['Int']['input']>
  /** Checks for equality with the object’s `roundId` field. */
  roundId?: InputMaybe<Scalars['Int']['input']>
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['Int']['input']>
}

/** A connection to a list of `GameEstimationNumericVote` values. */
export type GameEstimationNumericVoteConnection = {
  __typename?: 'GameEstimationNumericVoteConnection'
  /** A list of edges which contains the `GameEstimationNumericVote` and cursor to aid in pagination. */
  edges: Array<GameEstimationNumericVoteEdge>
  /** A list of `GameEstimationNumericVote` objects. */
  nodes: Array<GameEstimationNumericVote>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  /** The count of *all* `GameEstimationNumericVote` you could get from the connection. */
  totalCount: Scalars['Int']['output']
}

/** All input for the `gameEstimationNumericVoteCreate` mutation. */
export type GameEstimationNumericVoteCreateInput = {
  answer: Scalars['Float']['input']
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>
  invitationCode: Scalars['UUID']['input']
  roundId: Scalars['Int']['input']
}

/** The output of our `gameEstimationNumericVoteCreate` mutation. */
export type GameEstimationNumericVoteCreatePayload = {
  __typename?: 'GameEstimationNumericVoteCreatePayload'
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>
  /** An edge for our `GameEstimationNumericVote`. May be used by Relay 1. */
  gameEstimationNumericVoteEdge?: Maybe<GameEstimationNumericVoteEdge>
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>
  result?: Maybe<GameEstimationNumericVote>
}

/** The output of our `gameEstimationNumericVoteCreate` mutation. */
export type GameEstimationNumericVoteCreatePayloadGameEstimationNumericVoteEdgeArgs =
  {
    orderBy?: Array<GameEstimationNumericVoteOrderBy>
  }

/** A `GameEstimationNumericVote` edge in the connection. */
export type GameEstimationNumericVoteEdge = {
  __typename?: 'GameEstimationNumericVoteEdge'
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>
  /** The `GameEstimationNumericVote` at the end of the edge. */
  node: GameEstimationNumericVote
}

/** Methods to use when ordering `GameEstimationNumericVote`. */
export enum GameEstimationNumericVoteOrderBy {
  Natural = 'NATURAL',
  PlayerIdAsc = 'PLAYER_ID_ASC',
  PlayerIdDesc = 'PLAYER_ID_DESC',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RoundIdAsc = 'ROUND_ID_ASC',
  RoundIdDesc = 'ROUND_ID_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC',
}

/** Methods to use when ordering `Game`. */
export enum GameOrderBy {
  EventIdAsc = 'EVENT_ID_ASC',
  EventIdDesc = 'EVENT_ID_DESC',
  NameAsc = 'NAME_ASC',
  NameDesc = 'NAME_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC',
}

/** A round of a random facts game. */
export type GameRandomFactsRound = Node & {
  __typename?: 'GameRandomFactsRound'
  /** The round's correct answer. */
  answerCorrect?: Maybe<Scalars['Int']['output']>
  /** Reads a single `Game` that is related to this `GameRandomFactsRound`. */
  gameByGameId?: Maybe<Game>
  /** The round's internal game id */
  gameId: Scalars['Int']['output']
  /** Reads and enables pagination through a set of `GameRandomFactsVote`. */
  gameRandomFactsVotesByRoundId: GameRandomFactsVoteConnection
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output']
  /** The round's internal id. */
  rowId: Scalars['Int']['output']
}

/** A round of a random facts game. */
export type GameRandomFactsRoundGameRandomFactsVotesByRoundIdArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<GameRandomFactsVoteCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<GameRandomFactsVoteOrderBy>>
}

/** All input for the `gameRandomFactsRoundAnswer` mutation. */
export type GameRandomFactsRoundAnswerInput = {
  answer: Scalars['Int']['input']
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>
  invitationCode: Scalars['UUID']['input']
  roundId: Scalars['Int']['input']
}

/** The output of our `gameRandomFactsRoundAnswer` mutation. */
export type GameRandomFactsRoundAnswerPayload = {
  __typename?: 'GameRandomFactsRoundAnswerPayload'
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>
  /** An edge for our `GameRandomFactsRound`. May be used by Relay 1. */
  gameRandomFactsRoundEdge?: Maybe<GameRandomFactsRoundEdge>
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>
  result?: Maybe<GameRandomFactsRound>
}

/** The output of our `gameRandomFactsRoundAnswer` mutation. */
export type GameRandomFactsRoundAnswerPayloadGameRandomFactsRoundEdgeArgs = {
  orderBy?: Array<GameRandomFactsRoundOrderBy>
}

/**
 * A condition to be used against `GameRandomFactsRound` object types. All fields
 * are tested for equality and combined with a logical ‘and.’
 */
export type GameRandomFactsRoundCondition = {
  /** Checks for equality with the object’s `gameId` field. */
  gameId?: InputMaybe<Scalars['Int']['input']>
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['Int']['input']>
}

/** A connection to a list of `GameRandomFactsRound` values. */
export type GameRandomFactsRoundConnection = {
  __typename?: 'GameRandomFactsRoundConnection'
  /** A list of edges which contains the `GameRandomFactsRound` and cursor to aid in pagination. */
  edges: Array<GameRandomFactsRoundEdge>
  /** A list of `GameRandomFactsRound` objects. */
  nodes: Array<GameRandomFactsRound>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  /** The count of *all* `GameRandomFactsRound` you could get from the connection. */
  totalCount: Scalars['Int']['output']
}

/** All input for the `gameRandomFactsRoundCreate` mutation. */
export type GameRandomFactsRoundCreateInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>
  gameId: Scalars['Int']['input']
  invitationCode: Scalars['UUID']['input']
}

/** The output of our `gameRandomFactsRoundCreate` mutation. */
export type GameRandomFactsRoundCreatePayload = {
  __typename?: 'GameRandomFactsRoundCreatePayload'
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>
  /** An edge for our `GameRandomFactsRound`. May be used by Relay 1. */
  gameRandomFactsRoundEdge?: Maybe<GameRandomFactsRoundEdge>
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>
  result?: Maybe<GameRandomFactsRound>
}

/** The output of our `gameRandomFactsRoundCreate` mutation. */
export type GameRandomFactsRoundCreatePayloadGameRandomFactsRoundEdgeArgs = {
  orderBy?: Array<GameRandomFactsRoundOrderBy>
}

/** A `GameRandomFactsRound` edge in the connection. */
export type GameRandomFactsRoundEdge = {
  __typename?: 'GameRandomFactsRoundEdge'
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>
  /** The `GameRandomFactsRound` at the end of the edge. */
  node: GameRandomFactsRound
}

/** Methods to use when ordering `GameRandomFactsRound`. */
export enum GameRandomFactsRoundOrderBy {
  GameIdAsc = 'GAME_ID_ASC',
  GameIdDesc = 'GAME_ID_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC',
}

/** A vote of a random facts game round. */
export type GameRandomFactsVote = Node & {
  __typename?: 'GameRandomFactsVote'
  /** The vote's answer. */
  answer: Scalars['Int']['output']
  /** Reads a single `GameRandomFactsRound` that is related to this `GameRandomFactsVote`. */
  gameRandomFactsRoundByRoundId?: Maybe<GameRandomFactsRound>
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output']
  /** The vote's internal player id */
  playerId: Scalars['Int']['output']
  /** The vote's internal round id. */
  roundId: Scalars['Int']['output']
  /** The vote's internal id. */
  rowId: Scalars['Int']['output']
}

/**
 * A condition to be used against `GameRandomFactsVote` object types. All fields
 * are tested for equality and combined with a logical ‘and.’
 */
export type GameRandomFactsVoteCondition = {
  /** Checks for equality with the object’s `playerId` field. */
  playerId?: InputMaybe<Scalars['Int']['input']>
  /** Checks for equality with the object’s `roundId` field. */
  roundId?: InputMaybe<Scalars['Int']['input']>
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['Int']['input']>
}

/** A connection to a list of `GameRandomFactsVote` values. */
export type GameRandomFactsVoteConnection = {
  __typename?: 'GameRandomFactsVoteConnection'
  /** A list of edges which contains the `GameRandomFactsVote` and cursor to aid in pagination. */
  edges: Array<GameRandomFactsVoteEdge>
  /** A list of `GameRandomFactsVote` objects. */
  nodes: Array<GameRandomFactsVote>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  /** The count of *all* `GameRandomFactsVote` you could get from the connection. */
  totalCount: Scalars['Int']['output']
}

/** All input for the `gameRandomFactsVoteCreate` mutation. */
export type GameRandomFactsVoteCreateInput = {
  answer: Scalars['Int']['input']
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>
  invitationCode: Scalars['UUID']['input']
  roundId: Scalars['Int']['input']
}

/** The output of our `gameRandomFactsVoteCreate` mutation. */
export type GameRandomFactsVoteCreatePayload = {
  __typename?: 'GameRandomFactsVoteCreatePayload'
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>
  /** An edge for our `GameRandomFactsVote`. May be used by Relay 1. */
  gameRandomFactsVoteEdge?: Maybe<GameRandomFactsVoteEdge>
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>
  result?: Maybe<GameRandomFactsVote>
}

/** The output of our `gameRandomFactsVoteCreate` mutation. */
export type GameRandomFactsVoteCreatePayloadGameRandomFactsVoteEdgeArgs = {
  orderBy?: Array<GameRandomFactsVoteOrderBy>
}

/** A `GameRandomFactsVote` edge in the connection. */
export type GameRandomFactsVoteEdge = {
  __typename?: 'GameRandomFactsVoteEdge'
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>
  /** The `GameRandomFactsVote` at the end of the edge. */
  node: GameRandomFactsVote
}

/** Methods to use when ordering `GameRandomFactsVote`. */
export enum GameRandomFactsVoteOrderBy {
  Natural = 'NATURAL',
  PlayerIdAsc = 'PLAYER_ID_ASC',
  PlayerIdDesc = 'PLAYER_ID_DESC',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RoundIdAsc = 'ROUND_ID_ASC',
  RoundIdDesc = 'ROUND_ID_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC',
}

/** Game scores. */
export type GameTeamScore = Node & {
  __typename?: 'GameTeamScore'
  /** Reads a single `Game` that is related to this `GameTeamScore`. */
  gameByGameId?: Maybe<Game>
  /** The score's internal game id */
  gameId: Scalars['Int']['output']
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output']
  /** The game score's internal id. */
  rowId: Scalars['Int']['output']
  /** The score. */
  score: Scalars['Int']['output']
  /** Reads a single `Team` that is related to this `GameTeamScore`. */
  teamByTeamId?: Maybe<Team>
  /** The score's internal team id */
  teamId: Scalars['Int']['output']
}

/**
 * A condition to be used against `GameTeamScore` object types. All fields are
 * tested for equality and combined with a logical ‘and.’
 */
export type GameTeamScoreCondition = {
  /** Checks for equality with the object’s `gameId` field. */
  gameId?: InputMaybe<Scalars['Int']['input']>
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['Int']['input']>
  /** Checks for equality with the object’s `teamId` field. */
  teamId?: InputMaybe<Scalars['Int']['input']>
}

/** A connection to a list of `GameTeamScore` values. */
export type GameTeamScoreConnection = {
  __typename?: 'GameTeamScoreConnection'
  /** A list of edges which contains the `GameTeamScore` and cursor to aid in pagination. */
  edges: Array<GameTeamScoreEdge>
  /** A list of `GameTeamScore` objects. */
  nodes: Array<GameTeamScore>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  /** The count of *all* `GameTeamScore` you could get from the connection. */
  totalCount: Scalars['Int']['output']
}

/** A `GameTeamScore` edge in the connection. */
export type GameTeamScoreEdge = {
  __typename?: 'GameTeamScoreEdge'
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>
  /** The `GameTeamScore` at the end of the edge. */
  node: GameTeamScore
}

/** Methods to use when ordering `GameTeamScore`. */
export enum GameTeamScoreOrderBy {
  GameIdAsc = 'GAME_ID_ASC',
  GameIdDesc = 'GAME_ID_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC',
  TeamIdAsc = 'TEAM_ID_ASC',
  TeamIdDesc = 'TEAM_ID_DESC',
}

/** Available game types: estimation_numeric, random_facts, team_score, twin. */
export enum GameType {
  EstimationNumeric = 'estimation_numeric',
  RandomFacts = 'random_facts',
  TeamScore = 'team_score',
  Twin = 'twin',
}

/** A key value store. */
export type Kv = {
  __typename?: 'Kv'
  /** The key. */
  key?: Maybe<Scalars['String']['output']>
  /** A value. */
  value?: Maybe<Scalars['String']['output']>
}

/** A condition to be used against `Kv` object types. All fields are tested for equality and combined with a logical ‘and.’ */
export type KvCondition = {
  /** Checks for equality with the object’s `key` field. */
  key?: InputMaybe<Scalars['String']['input']>
}

/** A connection to a list of `Kv` values. */
export type KvConnection = {
  __typename?: 'KvConnection'
  /** A list of edges which contains the `Kv` and cursor to aid in pagination. */
  edges: Array<KvEdge>
  /** A list of `Kv` objects. */
  nodes: Array<Kv>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  /** The count of *all* `Kv` you could get from the connection. */
  totalCount: Scalars['Int']['output']
}

/** A `Kv` edge in the connection. */
export type KvEdge = {
  __typename?: 'KvEdge'
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>
  /** The `Kv` at the end of the edge. */
  node: Kv
}

/** Methods to use when ordering `Kv`. */
export enum KvOrderBy {
  KeyAsc = 'KEY_ASC',
  KeyDesc = 'KEY_DESC',
  Natural = 'NATURAL',
}

/** The root mutation type which contains root level fields which mutate data. */
export type Mutation = {
  __typename?: 'Mutation'
  /** Casts the vote of the player with the given invitation code. */
  gameEstimationNumericVoteCreate?: Maybe<GameEstimationNumericVoteCreatePayload>
  /** Sets the correct answer of an open round, if the given invitation code belongs to its questioner. */
  gameRandomFactsRoundAnswer?: Maybe<GameRandomFactsRoundAnswerPayload>
  /** Starts a round whose questioner is the player with the given invitation code. */
  gameRandomFactsRoundCreate?: Maybe<GameRandomFactsRoundCreatePayload>
  /** Casts the vote of the player with the given invitation code. */
  gameRandomFactsVoteCreate?: Maybe<GameRandomFactsVoteCreatePayload>
}

/** The root mutation type which contains root level fields which mutate data. */
export type MutationGameEstimationNumericVoteCreateArgs = {
  input: GameEstimationNumericVoteCreateInput
}

/** The root mutation type which contains root level fields which mutate data. */
export type MutationGameRandomFactsRoundAnswerArgs = {
  input: GameRandomFactsRoundAnswerInput
}

/** The root mutation type which contains root level fields which mutate data. */
export type MutationGameRandomFactsRoundCreateArgs = {
  input: GameRandomFactsRoundCreateInput
}

/** The root mutation type which contains root level fields which mutate data. */
export type MutationGameRandomFactsVoteCreateArgs = {
  input: GameRandomFactsVoteCreateInput
}

/** An object with a globally unique `ID`. */
export type Node = {
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output']
}

/** Information about pagination in a connection. */
export type PageInfo = {
  __typename?: 'PageInfo'
  /** When paginating forwards, the cursor to continue. */
  endCursor?: Maybe<Scalars['Cursor']['output']>
  /** When paginating forwards, are there more items? */
  hasNextPage: Scalars['Boolean']['output']
  /** When paginating backwards, are there more items? */
  hasPreviousPage: Scalars['Boolean']['output']
  /** When paginating backwards, the cursor to continue. */
  startCursor?: Maybe<Scalars['Cursor']['output']>
}

/** Players. */
export type Player = {
  __typename?: 'Player'
  /** Reads and enables pagination through a set of `GameEstimationNumericVote`. */
  gameEstimationNumericVotesByPlayerId: GameEstimationNumericVoteConnection
  /** Reads and enables pagination through a set of `GameRandomFactsVote`. */
  gameRandomFactsVotesByPlayerId: GameRandomFactsVoteConnection
  /** The player's invitation code. */
  invitationCode: Scalars['UUID']['output']
  /** The player's name. */
  name: Scalars['String']['output']
  /** The players's internal id. */
  rowId: Scalars['Int']['output']
  /** Reads a single `Team` that is related to this `Player`. */
  teamByTeamId?: Maybe<Team>
  /** The player's internal team id. */
  teamId?: Maybe<Scalars['Int']['output']>
}

/** Players. */
export type PlayerGameEstimationNumericVotesByPlayerIdArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<GameEstimationNumericVoteCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<GameEstimationNumericVoteOrderBy>>
}

/** Players. */
export type PlayerGameRandomFactsVotesByPlayerIdArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<GameRandomFactsVoteCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<GameRandomFactsVoteOrderBy>>
}

/** A connection to a list of `Player` values. */
export type PlayerConnection = {
  __typename?: 'PlayerConnection'
  /** A list of edges which contains the `Player` and cursor to aid in pagination. */
  edges: Array<PlayerEdge>
  /** A list of `Player` objects. */
  nodes: Array<Player>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  /** The count of *all* `Player` you could get from the connection. */
  totalCount: Scalars['Int']['output']
}

/** A `Player` edge in the connection. */
export type PlayerEdge = {
  __typename?: 'PlayerEdge'
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>
  /** The `Player` at the end of the edge. */
  node: Player
}

/** The root query type which gives access points into the data universe. */
export type Query = Node & {
  __typename?: 'Query'
  /** Reads and enables pagination through a set of `CharityOrganization`. */
  allCharityOrganizations?: Maybe<CharityOrganizationConnection>
  /** Reads and enables pagination through a set of `Event`. */
  allEvents?: Maybe<EventConnection>
  /** Reads and enables pagination through a set of `GameEstimationNumericRound`. */
  allGameEstimationNumericRounds?: Maybe<GameEstimationNumericRoundConnection>
  /** Reads and enables pagination through a set of `GameEstimationNumericVote`. */
  allGameEstimationNumericVotes?: Maybe<GameEstimationNumericVoteConnection>
  /** Reads and enables pagination through a set of `GameRandomFactsRound`. */
  allGameRandomFactsRounds?: Maybe<GameRandomFactsRoundConnection>
  /** Reads and enables pagination through a set of `GameRandomFactsVote`. */
  allGameRandomFactsVotes?: Maybe<GameRandomFactsVoteConnection>
  /** Reads and enables pagination through a set of `GameTeamScore`. */
  allGameTeamScores?: Maybe<GameTeamScoreConnection>
  /** Reads and enables pagination through a set of `Game`. */
  allGames?: Maybe<GameConnection>
  /** Reads and enables pagination through a set of `Kv`. */
  allKvs?: Maybe<KvConnection>
  /** Reads and enables pagination through a set of `Team`. */
  allTeams?: Maybe<TeamConnection>
  /** Reads a single `CharityOrganization` using its globally unique `ID`. */
  charityOrganization?: Maybe<CharityOrganization>
  /** Get a single `CharityOrganization`. */
  charityOrganizationByName?: Maybe<CharityOrganization>
  /** Get a single `CharityOrganization`. */
  charityOrganizationByRowId?: Maybe<CharityOrganization>
  /** Get a single `CharityOrganization`. */
  charityOrganizationByUrl?: Maybe<CharityOrganization>
  /** Reads a single `Event` using its globally unique `ID`. */
  event?: Maybe<Event>
  /** Get a single `Event`. */
  eventByName?: Maybe<Event>
  /** Get a single `Event`. */
  eventByRowId?: Maybe<Event>
  /** Retrieves the discord invite code of the event the player with the given invitation code takes part in. */
  eventDiscordInviteCode?: Maybe<Scalars['String']['output']>
  /** Reads a single `Game` using its globally unique `ID`. */
  game?: Maybe<Game>
  /** Get a single `Game`. */
  gameByEventIdAndName?: Maybe<Game>
  /** Get a single `Game`. */
  gameByRowId?: Maybe<Game>
  /** Retrieves the leaderboard of a numeric estimation game for a caller holding a valid invitation code. */
  gameEstimationNumericLeaderboard?: Maybe<GameEstimationNumericLeaderboardConnection>
  /** Reads a single `GameEstimationNumericRound` using its globally unique `ID`. */
  gameEstimationNumericRound?: Maybe<GameEstimationNumericRound>
  /** Get a single `GameEstimationNumericRound`. */
  gameEstimationNumericRoundByRowId?: Maybe<GameEstimationNumericRound>
  /** Reads a single `GameEstimationNumericVote` using its globally unique `ID`. */
  gameEstimationNumericVote?: Maybe<GameEstimationNumericVote>
  /** Get a single `GameEstimationNumericVote`. */
  gameEstimationNumericVoteByPlayerIdAndRoundId?: Maybe<GameEstimationNumericVote>
  /** Get a single `GameEstimationNumericVote`. */
  gameEstimationNumericVoteByRowId?: Maybe<GameEstimationNumericVote>
  /** Reads a single `GameRandomFactsRound` using its globally unique `ID`. */
  gameRandomFactsRound?: Maybe<GameRandomFactsRound>
  /** Get a single `GameRandomFactsRound`. */
  gameRandomFactsRoundByRowId?: Maybe<GameRandomFactsRound>
  /** Retrieves a round's questioner name for a caller holding a valid invitation code. */
  gameRandomFactsRoundQuestionerName?: Maybe<Scalars['String']['output']>
  /** Reads a single `GameRandomFactsVote` using its globally unique `ID`. */
  gameRandomFactsVote?: Maybe<GameRandomFactsVote>
  /** Get a single `GameRandomFactsVote`. */
  gameRandomFactsVoteByPlayerIdAndRoundId?: Maybe<GameRandomFactsVote>
  /** Get a single `GameRandomFactsVote`. */
  gameRandomFactsVoteByRowId?: Maybe<GameRandomFactsVote>
  /** Reads a single `GameTeamScore` using its globally unique `ID`. */
  gameTeamScore?: Maybe<GameTeamScore>
  /** Get a single `GameTeamScore`. */
  gameTeamScoreByRowId?: Maybe<GameTeamScore>
  /** The root query type must be a `Node` to work well with Relay 1 mutations. This just resolves to `query`. */
  id: Scalars['ID']['output']
  /** Get a single `Kv`. */
  kvByKey?: Maybe<Kv>
  /** Fetches an object given its globally unique `ID`. */
  node?: Maybe<Node>
  /** Retrieves player data by invitation code. */
  playerByInvitationCodeFn?: Maybe<PlayerConnection>
  /** Retrieves a player's name by player id for a caller holding a valid invitation code. */
  playerNameById?: Maybe<Scalars['String']['output']>
  /**
   * Exposes the root query type nested one level down. This is helpful for Relay 1
   * which can only query top level fields if they are in a particular form.
   */
  query: Query
  /** Reads a single `Team` using its globally unique `ID`. */
  team?: Maybe<Team>
  /** Get a single `Team`. */
  teamByRowId?: Maybe<Team>
  /** Retrieves the player count of each team. */
  teamPlayerCount?: Maybe<TeamPlayerCountConnection>
}

/** The root query type which gives access points into the data universe. */
export type QueryAllCharityOrganizationsArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<CharityOrganizationCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<CharityOrganizationOrderBy>>
}

/** The root query type which gives access points into the data universe. */
export type QueryAllEventsArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<EventCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<EventOrderBy>>
}

/** The root query type which gives access points into the data universe. */
export type QueryAllGameEstimationNumericRoundsArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<GameEstimationNumericRoundCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<GameEstimationNumericRoundOrderBy>>
}

/** The root query type which gives access points into the data universe. */
export type QueryAllGameEstimationNumericVotesArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<GameEstimationNumericVoteCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<GameEstimationNumericVoteOrderBy>>
}

/** The root query type which gives access points into the data universe. */
export type QueryAllGameRandomFactsRoundsArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<GameRandomFactsRoundCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<GameRandomFactsRoundOrderBy>>
}

/** The root query type which gives access points into the data universe. */
export type QueryAllGameRandomFactsVotesArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<GameRandomFactsVoteCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<GameRandomFactsVoteOrderBy>>
}

/** The root query type which gives access points into the data universe. */
export type QueryAllGameTeamScoresArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<GameTeamScoreCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<GameTeamScoreOrderBy>>
}

/** The root query type which gives access points into the data universe. */
export type QueryAllGamesArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<GameCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<GameOrderBy>>
}

/** The root query type which gives access points into the data universe. */
export type QueryAllKvsArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<KvCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<KvOrderBy>>
}

/** The root query type which gives access points into the data universe. */
export type QueryAllTeamsArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<TeamCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<TeamOrderBy>>
}

/** The root query type which gives access points into the data universe. */
export type QueryCharityOrganizationArgs = {
  id: Scalars['ID']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryCharityOrganizationByNameArgs = {
  name: Scalars['String']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryCharityOrganizationByRowIdArgs = {
  rowId: Scalars['Int']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryCharityOrganizationByUrlArgs = {
  url: Scalars['String']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryEventArgs = {
  id: Scalars['ID']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryEventByNameArgs = {
  name: Scalars['String']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryEventByRowIdArgs = {
  rowId: Scalars['Int']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryEventDiscordInviteCodeArgs = {
  invitationCode: Scalars['UUID']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameArgs = {
  id: Scalars['ID']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameByEventIdAndNameArgs = {
  eventId: Scalars['Int']['input']
  name: Scalars['String']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameByRowIdArgs = {
  rowId: Scalars['Int']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameEstimationNumericLeaderboardArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  first?: InputMaybe<Scalars['Int']['input']>
  gameId: Scalars['Int']['input']
  invitationCode: Scalars['UUID']['input']
  offset?: InputMaybe<Scalars['Int']['input']>
}

/** The root query type which gives access points into the data universe. */
export type QueryGameEstimationNumericRoundArgs = {
  id: Scalars['ID']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameEstimationNumericRoundByRowIdArgs = {
  rowId: Scalars['Int']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameEstimationNumericVoteArgs = {
  id: Scalars['ID']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameEstimationNumericVoteByPlayerIdAndRoundIdArgs = {
  playerId: Scalars['Int']['input']
  roundId: Scalars['Int']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameEstimationNumericVoteByRowIdArgs = {
  rowId: Scalars['Int']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameRandomFactsRoundArgs = {
  id: Scalars['ID']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameRandomFactsRoundByRowIdArgs = {
  rowId: Scalars['Int']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameRandomFactsRoundQuestionerNameArgs = {
  invitationCode: Scalars['UUID']['input']
  roundId: Scalars['Int']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameRandomFactsVoteArgs = {
  id: Scalars['ID']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameRandomFactsVoteByPlayerIdAndRoundIdArgs = {
  playerId: Scalars['Int']['input']
  roundId: Scalars['Int']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameRandomFactsVoteByRowIdArgs = {
  rowId: Scalars['Int']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameTeamScoreArgs = {
  id: Scalars['ID']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryGameTeamScoreByRowIdArgs = {
  rowId: Scalars['Int']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryKvByKeyArgs = {
  key: Scalars['String']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryNodeArgs = {
  id: Scalars['ID']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryPlayerByInvitationCodeFnArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  first?: InputMaybe<Scalars['Int']['input']>
  invitationCode: Scalars['UUID']['input']
  offset?: InputMaybe<Scalars['Int']['input']>
}

/** The root query type which gives access points into the data universe. */
export type QueryPlayerNameByIdArgs = {
  id: Scalars['Int']['input']
  invitationCode: Scalars['UUID']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryTeamArgs = {
  id: Scalars['ID']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryTeamByRowIdArgs = {
  rowId: Scalars['Int']['input']
}

/** The root query type which gives access points into the data universe. */
export type QueryTeamPlayerCountArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  eventId: Scalars['Int']['input']
  first?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
}

/** Teams. */
export type Team = Node & {
  __typename?: 'Team'
  /** Reads a single `CharityOrganization` that is related to this `Team`. */
  charityOrganizationByCharityOrganizationId?: Maybe<CharityOrganization>
  /** The team's internal charity organization id. */
  charityOrganizationId?: Maybe<Scalars['Int']['output']>
  /** The team's donation amount. */
  donationAmount?: Maybe<Scalars['Float']['output']>
  /** The team's donation url. */
  donationUrl?: Maybe<Scalars['String']['output']>
  /** The team's emoji. */
  emoji: Scalars['String']['output']
  /** Reads a single `Event` that is related to this `Team`. */
  eventByEventId?: Maybe<Event>
  /** The team's internal event reference. */
  eventId: Scalars['Int']['output']
  /** Reads and enables pagination through a set of `GameTeamScore`. */
  gameTeamScoresByTeamId: GameTeamScoreConnection
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output']
  /** The team's name. */
  name: Scalars['String']['output']
  /** The team's internal id. */
  rowId: Scalars['Int']['output']
}

/** Teams. */
export type TeamGameTeamScoresByTeamIdArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>
  before?: InputMaybe<Scalars['Cursor']['input']>
  condition?: InputMaybe<GameTeamScoreCondition>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  offset?: InputMaybe<Scalars['Int']['input']>
  orderBy?: InputMaybe<Array<GameTeamScoreOrderBy>>
}

/** A condition to be used against `Team` object types. All fields are tested for equality and combined with a logical ‘and.’ */
export type TeamCondition = {
  /** Checks for equality with the object’s `eventId` field. */
  eventId?: InputMaybe<Scalars['Int']['input']>
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['Int']['input']>
}

/** A connection to a list of `Team` values. */
export type TeamConnection = {
  __typename?: 'TeamConnection'
  /** A list of edges which contains the `Team` and cursor to aid in pagination. */
  edges: Array<TeamEdge>
  /** A list of `Team` objects. */
  nodes: Array<Team>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  /** The count of *all* `Team` you could get from the connection. */
  totalCount: Scalars['Int']['output']
}

/** A `Team` edge in the connection. */
export type TeamEdge = {
  __typename?: 'TeamEdge'
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>
  /** The `Team` at the end of the edge. */
  node: Team
}

/** Methods to use when ordering `Team`. */
export enum TeamOrderBy {
  EventIdAsc = 'EVENT_ID_ASC',
  EventIdDesc = 'EVENT_ID_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC',
}

/** A connection to a list of `TeamPlayerCountRecord` values. */
export type TeamPlayerCountConnection = {
  __typename?: 'TeamPlayerCountConnection'
  /** A list of edges which contains the `TeamPlayerCountRecord` and cursor to aid in pagination. */
  edges: Array<TeamPlayerCountEdge>
  /** A list of `TeamPlayerCountRecord` objects. */
  nodes: Array<TeamPlayerCountRecord>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  /** The count of *all* `TeamPlayerCountRecord` you could get from the connection. */
  totalCount: Scalars['Int']['output']
}

/** A `TeamPlayerCountRecord` edge in the connection. */
export type TeamPlayerCountEdge = {
  __typename?: 'TeamPlayerCountEdge'
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>
  /** The `TeamPlayerCountRecord` at the end of the edge. */
  node: TeamPlayerCountRecord
}

export type TeamPlayerCountRecord = {
  __typename?: 'TeamPlayerCountRecord'
  id?: Maybe<Scalars['Int']['output']>
  playerCount?: Maybe<Scalars['BigInt']['output']>
}

export type WithTypename<T extends { __typename?: any }> = Partial<T> & {
  __typename: NonNullable<T['__typename']>
}

export type GraphCacheKeysConfig = {
  CharityOrganization?: (
    data: WithTypename<CharityOrganization>,
  ) => null | string
  CharityOrganizationConnection?: (
    data: WithTypename<CharityOrganizationConnection>,
  ) => null | string
  CharityOrganizationEdge?: (
    data: WithTypename<CharityOrganizationEdge>,
  ) => null | string
  Event?: (data: WithTypename<Event>) => null | string
  EventConnection?: (data: WithTypename<EventConnection>) => null | string
  EventEdge?: (data: WithTypename<EventEdge>) => null | string
  Game?: (data: WithTypename<Game>) => null | string
  GameConnection?: (data: WithTypename<GameConnection>) => null | string
  GameEdge?: (data: WithTypename<GameEdge>) => null | string
  GameEstimationNumericLeaderboardConnection?: (
    data: WithTypename<GameEstimationNumericLeaderboardConnection>,
  ) => null | string
  GameEstimationNumericLeaderboardEdge?: (
    data: WithTypename<GameEstimationNumericLeaderboardEdge>,
  ) => null | string
  GameEstimationNumericLeaderboardRecord?: (
    data: WithTypename<GameEstimationNumericLeaderboardRecord>,
  ) => null | string
  GameEstimationNumericRound?: (
    data: WithTypename<GameEstimationNumericRound>,
  ) => null | string
  GameEstimationNumericRoundConnection?: (
    data: WithTypename<GameEstimationNumericRoundConnection>,
  ) => null | string
  GameEstimationNumericRoundEdge?: (
    data: WithTypename<GameEstimationNumericRoundEdge>,
  ) => null | string
  GameEstimationNumericVote?: (
    data: WithTypename<GameEstimationNumericVote>,
  ) => null | string
  GameEstimationNumericVoteConnection?: (
    data: WithTypename<GameEstimationNumericVoteConnection>,
  ) => null | string
  GameEstimationNumericVoteCreatePayload?: (
    data: WithTypename<GameEstimationNumericVoteCreatePayload>,
  ) => null | string
  GameEstimationNumericVoteEdge?: (
    data: WithTypename<GameEstimationNumericVoteEdge>,
  ) => null | string
  GameRandomFactsRound?: (
    data: WithTypename<GameRandomFactsRound>,
  ) => null | string
  GameRandomFactsRoundAnswerPayload?: (
    data: WithTypename<GameRandomFactsRoundAnswerPayload>,
  ) => null | string
  GameRandomFactsRoundConnection?: (
    data: WithTypename<GameRandomFactsRoundConnection>,
  ) => null | string
  GameRandomFactsRoundCreatePayload?: (
    data: WithTypename<GameRandomFactsRoundCreatePayload>,
  ) => null | string
  GameRandomFactsRoundEdge?: (
    data: WithTypename<GameRandomFactsRoundEdge>,
  ) => null | string
  GameRandomFactsVote?: (
    data: WithTypename<GameRandomFactsVote>,
  ) => null | string
  GameRandomFactsVoteConnection?: (
    data: WithTypename<GameRandomFactsVoteConnection>,
  ) => null | string
  GameRandomFactsVoteCreatePayload?: (
    data: WithTypename<GameRandomFactsVoteCreatePayload>,
  ) => null | string
  GameRandomFactsVoteEdge?: (
    data: WithTypename<GameRandomFactsVoteEdge>,
  ) => null | string
  GameTeamScore?: (data: WithTypename<GameTeamScore>) => null | string
  GameTeamScoreConnection?: (
    data: WithTypename<GameTeamScoreConnection>,
  ) => null | string
  GameTeamScoreEdge?: (data: WithTypename<GameTeamScoreEdge>) => null | string
  Kv?: (data: WithTypename<Kv>) => null | string
  KvConnection?: (data: WithTypename<KvConnection>) => null | string
  KvEdge?: (data: WithTypename<KvEdge>) => null | string
  PageInfo?: (data: WithTypename<PageInfo>) => null | string
  Player?: (data: WithTypename<Player>) => null | string
  PlayerConnection?: (data: WithTypename<PlayerConnection>) => null | string
  PlayerEdge?: (data: WithTypename<PlayerEdge>) => null | string
  Team?: (data: WithTypename<Team>) => null | string
  TeamConnection?: (data: WithTypename<TeamConnection>) => null | string
  TeamEdge?: (data: WithTypename<TeamEdge>) => null | string
  TeamPlayerCountConnection?: (
    data: WithTypename<TeamPlayerCountConnection>,
  ) => null | string
  TeamPlayerCountEdge?: (
    data: WithTypename<TeamPlayerCountEdge>,
  ) => null | string
  TeamPlayerCountRecord?: (
    data: WithTypename<TeamPlayerCountRecord>,
  ) => null | string
}

export type GraphCacheResolvers = {
  Query?: {
    allCharityOrganizations?: GraphCacheResolver<
      WithTypename<Query>,
      QueryAllCharityOrganizationsArgs,
      WithTypename<CharityOrganizationConnection> | string
    >
    allEvents?: GraphCacheResolver<
      WithTypename<Query>,
      QueryAllEventsArgs,
      WithTypename<EventConnection> | string
    >
    allGameEstimationNumericRounds?: GraphCacheResolver<
      WithTypename<Query>,
      QueryAllGameEstimationNumericRoundsArgs,
      WithTypename<GameEstimationNumericRoundConnection> | string
    >
    allGameEstimationNumericVotes?: GraphCacheResolver<
      WithTypename<Query>,
      QueryAllGameEstimationNumericVotesArgs,
      WithTypename<GameEstimationNumericVoteConnection> | string
    >
    allGameRandomFactsRounds?: GraphCacheResolver<
      WithTypename<Query>,
      QueryAllGameRandomFactsRoundsArgs,
      WithTypename<GameRandomFactsRoundConnection> | string
    >
    allGameRandomFactsVotes?: GraphCacheResolver<
      WithTypename<Query>,
      QueryAllGameRandomFactsVotesArgs,
      WithTypename<GameRandomFactsVoteConnection> | string
    >
    allGameTeamScores?: GraphCacheResolver<
      WithTypename<Query>,
      QueryAllGameTeamScoresArgs,
      WithTypename<GameTeamScoreConnection> | string
    >
    allGames?: GraphCacheResolver<
      WithTypename<Query>,
      QueryAllGamesArgs,
      WithTypename<GameConnection> | string
    >
    allKvs?: GraphCacheResolver<
      WithTypename<Query>,
      QueryAllKvsArgs,
      WithTypename<KvConnection> | string
    >
    allTeams?: GraphCacheResolver<
      WithTypename<Query>,
      QueryAllTeamsArgs,
      WithTypename<TeamConnection> | string
    >
    charityOrganization?: GraphCacheResolver<
      WithTypename<Query>,
      QueryCharityOrganizationArgs,
      WithTypename<CharityOrganization> | string
    >
    charityOrganizationByName?: GraphCacheResolver<
      WithTypename<Query>,
      QueryCharityOrganizationByNameArgs,
      WithTypename<CharityOrganization> | string
    >
    charityOrganizationByRowId?: GraphCacheResolver<
      WithTypename<Query>,
      QueryCharityOrganizationByRowIdArgs,
      WithTypename<CharityOrganization> | string
    >
    charityOrganizationByUrl?: GraphCacheResolver<
      WithTypename<Query>,
      QueryCharityOrganizationByUrlArgs,
      WithTypename<CharityOrganization> | string
    >
    event?: GraphCacheResolver<
      WithTypename<Query>,
      QueryEventArgs,
      WithTypename<Event> | string
    >
    eventByName?: GraphCacheResolver<
      WithTypename<Query>,
      QueryEventByNameArgs,
      WithTypename<Event> | string
    >
    eventByRowId?: GraphCacheResolver<
      WithTypename<Query>,
      QueryEventByRowIdArgs,
      WithTypename<Event> | string
    >
    eventDiscordInviteCode?: GraphCacheResolver<
      WithTypename<Query>,
      QueryEventDiscordInviteCodeArgs,
      Scalars['String']['output'] | string
    >
    game?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameArgs,
      WithTypename<Game> | string
    >
    gameByEventIdAndName?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameByEventIdAndNameArgs,
      WithTypename<Game> | string
    >
    gameByRowId?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameByRowIdArgs,
      WithTypename<Game> | string
    >
    gameEstimationNumericLeaderboard?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameEstimationNumericLeaderboardArgs,
      WithTypename<GameEstimationNumericLeaderboardConnection> | string
    >
    gameEstimationNumericRound?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameEstimationNumericRoundArgs,
      WithTypename<GameEstimationNumericRound> | string
    >
    gameEstimationNumericRoundByRowId?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameEstimationNumericRoundByRowIdArgs,
      WithTypename<GameEstimationNumericRound> | string
    >
    gameEstimationNumericVote?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameEstimationNumericVoteArgs,
      WithTypename<GameEstimationNumericVote> | string
    >
    gameEstimationNumericVoteByPlayerIdAndRoundId?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameEstimationNumericVoteByPlayerIdAndRoundIdArgs,
      WithTypename<GameEstimationNumericVote> | string
    >
    gameEstimationNumericVoteByRowId?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameEstimationNumericVoteByRowIdArgs,
      WithTypename<GameEstimationNumericVote> | string
    >
    gameRandomFactsRound?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameRandomFactsRoundArgs,
      WithTypename<GameRandomFactsRound> | string
    >
    gameRandomFactsRoundByRowId?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameRandomFactsRoundByRowIdArgs,
      WithTypename<GameRandomFactsRound> | string
    >
    gameRandomFactsRoundQuestionerName?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameRandomFactsRoundQuestionerNameArgs,
      Scalars['String']['output'] | string
    >
    gameRandomFactsVote?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameRandomFactsVoteArgs,
      WithTypename<GameRandomFactsVote> | string
    >
    gameRandomFactsVoteByPlayerIdAndRoundId?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameRandomFactsVoteByPlayerIdAndRoundIdArgs,
      WithTypename<GameRandomFactsVote> | string
    >
    gameRandomFactsVoteByRowId?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameRandomFactsVoteByRowIdArgs,
      WithTypename<GameRandomFactsVote> | string
    >
    gameTeamScore?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameTeamScoreArgs,
      WithTypename<GameTeamScore> | string
    >
    gameTeamScoreByRowId?: GraphCacheResolver<
      WithTypename<Query>,
      QueryGameTeamScoreByRowIdArgs,
      WithTypename<GameTeamScore> | string
    >
    id?: GraphCacheResolver<
      WithTypename<Query>,
      Record<string, never>,
      Scalars['ID']['output'] | string
    >
    kvByKey?: GraphCacheResolver<
      WithTypename<Query>,
      QueryKvByKeyArgs,
      WithTypename<Kv> | string
    >
    node?: GraphCacheResolver<
      WithTypename<Query>,
      QueryNodeArgs,
      | WithTypename<CharityOrganization>
      | WithTypename<Event>
      | WithTypename<Game>
      | WithTypename<GameEstimationNumericRound>
      | WithTypename<GameEstimationNumericVote>
      | WithTypename<GameRandomFactsRound>
      | WithTypename<GameRandomFactsVote>
      | WithTypename<GameTeamScore>
      | WithTypename<Query>
      | WithTypename<Team>
      | string
    >
    playerByInvitationCodeFn?: GraphCacheResolver<
      WithTypename<Query>,
      QueryPlayerByInvitationCodeFnArgs,
      WithTypename<PlayerConnection> | string
    >
    playerNameById?: GraphCacheResolver<
      WithTypename<Query>,
      QueryPlayerNameByIdArgs,
      Scalars['String']['output'] | string
    >
    query?: GraphCacheResolver<
      WithTypename<Query>,
      Record<string, never>,
      WithTypename<Query> | string
    >
    team?: GraphCacheResolver<
      WithTypename<Query>,
      QueryTeamArgs,
      WithTypename<Team> | string
    >
    teamByRowId?: GraphCacheResolver<
      WithTypename<Query>,
      QueryTeamByRowIdArgs,
      WithTypename<Team> | string
    >
    teamPlayerCount?: GraphCacheResolver<
      WithTypename<Query>,
      QueryTeamPlayerCountArgs,
      WithTypename<TeamPlayerCountConnection> | string
    >
  }
  CharityOrganization?: {
    department?: GraphCacheResolver<
      WithTypename<CharityOrganization>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    id?: GraphCacheResolver<
      WithTypename<CharityOrganization>,
      Record<string, never>,
      Scalars['ID']['output'] | string
    >
    name?: GraphCacheResolver<
      WithTypename<CharityOrganization>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    rowId?: GraphCacheResolver<
      WithTypename<CharityOrganization>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    url?: GraphCacheResolver<
      WithTypename<CharityOrganization>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
  }
  CharityOrganizationConnection?: {
    edges?: GraphCacheResolver<
      WithTypename<CharityOrganizationConnection>,
      Record<string, never>,
      Array<WithTypename<CharityOrganizationEdge> | string>
    >
    nodes?: GraphCacheResolver<
      WithTypename<CharityOrganizationConnection>,
      Record<string, never>,
      Array<WithTypename<CharityOrganization> | string>
    >
    pageInfo?: GraphCacheResolver<
      WithTypename<CharityOrganizationConnection>,
      Record<string, never>,
      WithTypename<PageInfo> | string
    >
    totalCount?: GraphCacheResolver<
      WithTypename<CharityOrganizationConnection>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  CharityOrganizationEdge?: {
    cursor?: GraphCacheResolver<
      WithTypename<CharityOrganizationEdge>,
      Record<string, never>,
      Scalars['Cursor']['output'] | string
    >
    node?: GraphCacheResolver<
      WithTypename<CharityOrganizationEdge>,
      Record<string, never>,
      WithTypename<CharityOrganization> | string
    >
  }
  Event?: {
    commonDonationAmount?: GraphCacheResolver<
      WithTypename<Event>,
      Record<string, never>,
      Scalars['Float']['output'] | string
    >
    commonDonationIsLive?: GraphCacheResolver<
      WithTypename<Event>,
      Record<string, never>,
      Scalars['Boolean']['output'] | string
    >
    commonDonationUrl?: GraphCacheResolver<
      WithTypename<Event>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    end?: GraphCacheResolver<
      WithTypename<Event>,
      Record<string, never>,
      Scalars['Datetime']['output'] | string
    >
    gamesByEventId?: GraphCacheResolver<
      WithTypename<Event>,
      EventGamesByEventIdArgs,
      WithTypename<GameConnection> | string
    >
    id?: GraphCacheResolver<
      WithTypename<Event>,
      Record<string, never>,
      Scalars['ID']['output'] | string
    >
    name?: GraphCacheResolver<
      WithTypename<Event>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    rowId?: GraphCacheResolver<
      WithTypename<Event>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    start?: GraphCacheResolver<
      WithTypename<Event>,
      Record<string, never>,
      Scalars['Datetime']['output'] | string
    >
    streamUrl?: GraphCacheResolver<
      WithTypename<Event>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    teamsByEventId?: GraphCacheResolver<
      WithTypename<Event>,
      EventTeamsByEventIdArgs,
      WithTypename<TeamConnection> | string
    >
  }
  EventConnection?: {
    edges?: GraphCacheResolver<
      WithTypename<EventConnection>,
      Record<string, never>,
      Array<WithTypename<EventEdge> | string>
    >
    nodes?: GraphCacheResolver<
      WithTypename<EventConnection>,
      Record<string, never>,
      Array<WithTypename<Event> | string>
    >
    pageInfo?: GraphCacheResolver<
      WithTypename<EventConnection>,
      Record<string, never>,
      WithTypename<PageInfo> | string
    >
    totalCount?: GraphCacheResolver<
      WithTypename<EventConnection>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  EventEdge?: {
    cursor?: GraphCacheResolver<
      WithTypename<EventEdge>,
      Record<string, never>,
      Scalars['Cursor']['output'] | string
    >
    node?: GraphCacheResolver<
      WithTypename<EventEdge>,
      Record<string, never>,
      WithTypename<Event> | string
    >
  }
  Game?: {
    eventByEventId?: GraphCacheResolver<
      WithTypename<Game>,
      Record<string, never>,
      WithTypename<Event> | string
    >
    eventId?: GraphCacheResolver<
      WithTypename<Game>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    gameEstimationNumericRoundsByGameId?: GraphCacheResolver<
      WithTypename<Game>,
      GameGameEstimationNumericRoundsByGameIdArgs,
      WithTypename<GameEstimationNumericRoundConnection> | string
    >
    gameRandomFactsRoundsByGameId?: GraphCacheResolver<
      WithTypename<Game>,
      GameGameRandomFactsRoundsByGameIdArgs,
      WithTypename<GameRandomFactsRoundConnection> | string
    >
    gameTeamScoresByGameId?: GraphCacheResolver<
      WithTypename<Game>,
      GameGameTeamScoresByGameIdArgs,
      WithTypename<GameTeamScoreConnection> | string
    >
    id?: GraphCacheResolver<
      WithTypename<Game>,
      Record<string, never>,
      Scalars['ID']['output'] | string
    >
    isActive?: GraphCacheResolver<
      WithTypename<Game>,
      Record<string, never>,
      Scalars['Boolean']['output'] | string
    >
    name?: GraphCacheResolver<
      WithTypename<Game>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    rowId?: GraphCacheResolver<
      WithTypename<Game>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    type?: GraphCacheResolver<
      WithTypename<Game>,
      Record<string, never>,
      GameType | string
    >
  }
  GameConnection?: {
    edges?: GraphCacheResolver<
      WithTypename<GameConnection>,
      Record<string, never>,
      Array<WithTypename<GameEdge> | string>
    >
    nodes?: GraphCacheResolver<
      WithTypename<GameConnection>,
      Record<string, never>,
      Array<WithTypename<Game> | string>
    >
    pageInfo?: GraphCacheResolver<
      WithTypename<GameConnection>,
      Record<string, never>,
      WithTypename<PageInfo> | string
    >
    totalCount?: GraphCacheResolver<
      WithTypename<GameConnection>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  GameEdge?: {
    cursor?: GraphCacheResolver<
      WithTypename<GameEdge>,
      Record<string, never>,
      Scalars['Cursor']['output'] | string
    >
    node?: GraphCacheResolver<
      WithTypename<GameEdge>,
      Record<string, never>,
      WithTypename<Game> | string
    >
  }
  GameEstimationNumericLeaderboardConnection?: {
    edges?: GraphCacheResolver<
      WithTypename<GameEstimationNumericLeaderboardConnection>,
      Record<string, never>,
      Array<WithTypename<GameEstimationNumericLeaderboardEdge> | string>
    >
    nodes?: GraphCacheResolver<
      WithTypename<GameEstimationNumericLeaderboardConnection>,
      Record<string, never>,
      Array<WithTypename<GameEstimationNumericLeaderboardRecord> | string>
    >
    pageInfo?: GraphCacheResolver<
      WithTypename<GameEstimationNumericLeaderboardConnection>,
      Record<string, never>,
      WithTypename<PageInfo> | string
    >
    totalCount?: GraphCacheResolver<
      WithTypename<GameEstimationNumericLeaderboardConnection>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  GameEstimationNumericLeaderboardEdge?: {
    cursor?: GraphCacheResolver<
      WithTypename<GameEstimationNumericLeaderboardEdge>,
      Record<string, never>,
      Scalars['Cursor']['output'] | string
    >
    node?: GraphCacheResolver<
      WithTypename<GameEstimationNumericLeaderboardEdge>,
      Record<string, never>,
      WithTypename<GameEstimationNumericLeaderboardRecord> | string
    >
  }
  GameEstimationNumericLeaderboardRecord?: {
    playerName?: GraphCacheResolver<
      WithTypename<GameEstimationNumericLeaderboardRecord>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    totalPoints?: GraphCacheResolver<
      WithTypename<GameEstimationNumericLeaderboardRecord>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  GameEstimationNumericRound?: {
    answerCorrect?: GraphCacheResolver<
      WithTypename<GameEstimationNumericRound>,
      Record<string, never>,
      Scalars['Float']['output'] | string
    >
    elementName?: GraphCacheResolver<
      WithTypename<GameEstimationNumericRound>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    gameByGameId?: GraphCacheResolver<
      WithTypename<GameEstimationNumericRound>,
      Record<string, never>,
      WithTypename<Game> | string
    >
    gameEstimationNumericVotesByRoundId?: GraphCacheResolver<
      WithTypename<GameEstimationNumericRound>,
      GameEstimationNumericRoundGameEstimationNumericVotesByRoundIdArgs,
      WithTypename<GameEstimationNumericVoteConnection> | string
    >
    gameId?: GraphCacheResolver<
      WithTypename<GameEstimationNumericRound>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    id?: GraphCacheResolver<
      WithTypename<GameEstimationNumericRound>,
      Record<string, never>,
      Scalars['ID']['output'] | string
    >
    rowId?: GraphCacheResolver<
      WithTypename<GameEstimationNumericRound>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  GameEstimationNumericRoundConnection?: {
    edges?: GraphCacheResolver<
      WithTypename<GameEstimationNumericRoundConnection>,
      Record<string, never>,
      Array<WithTypename<GameEstimationNumericRoundEdge> | string>
    >
    nodes?: GraphCacheResolver<
      WithTypename<GameEstimationNumericRoundConnection>,
      Record<string, never>,
      Array<WithTypename<GameEstimationNumericRound> | string>
    >
    pageInfo?: GraphCacheResolver<
      WithTypename<GameEstimationNumericRoundConnection>,
      Record<string, never>,
      WithTypename<PageInfo> | string
    >
    totalCount?: GraphCacheResolver<
      WithTypename<GameEstimationNumericRoundConnection>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  GameEstimationNumericRoundEdge?: {
    cursor?: GraphCacheResolver<
      WithTypename<GameEstimationNumericRoundEdge>,
      Record<string, never>,
      Scalars['Cursor']['output'] | string
    >
    node?: GraphCacheResolver<
      WithTypename<GameEstimationNumericRoundEdge>,
      Record<string, never>,
      WithTypename<GameEstimationNumericRound> | string
    >
  }
  GameEstimationNumericVote?: {
    answer?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVote>,
      Record<string, never>,
      Scalars['Float']['output'] | string
    >
    gameEstimationNumericRoundByRoundId?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVote>,
      Record<string, never>,
      WithTypename<GameEstimationNumericRound> | string
    >
    id?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVote>,
      Record<string, never>,
      Scalars['ID']['output'] | string
    >
    playerId?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVote>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    roundId?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVote>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    rowId?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVote>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  GameEstimationNumericVoteConnection?: {
    edges?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVoteConnection>,
      Record<string, never>,
      Array<WithTypename<GameEstimationNumericVoteEdge> | string>
    >
    nodes?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVoteConnection>,
      Record<string, never>,
      Array<WithTypename<GameEstimationNumericVote> | string>
    >
    pageInfo?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVoteConnection>,
      Record<string, never>,
      WithTypename<PageInfo> | string
    >
    totalCount?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVoteConnection>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  GameEstimationNumericVoteCreatePayload?: {
    clientMutationId?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVoteCreatePayload>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    gameEstimationNumericVoteEdge?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVoteCreatePayload>,
      GameEstimationNumericVoteCreatePayloadGameEstimationNumericVoteEdgeArgs,
      WithTypename<GameEstimationNumericVoteEdge> | string
    >
    query?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVoteCreatePayload>,
      Record<string, never>,
      WithTypename<Query> | string
    >
    result?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVoteCreatePayload>,
      Record<string, never>,
      WithTypename<GameEstimationNumericVote> | string
    >
  }
  GameEstimationNumericVoteEdge?: {
    cursor?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVoteEdge>,
      Record<string, never>,
      Scalars['Cursor']['output'] | string
    >
    node?: GraphCacheResolver<
      WithTypename<GameEstimationNumericVoteEdge>,
      Record<string, never>,
      WithTypename<GameEstimationNumericVote> | string
    >
  }
  GameRandomFactsRound?: {
    answerCorrect?: GraphCacheResolver<
      WithTypename<GameRandomFactsRound>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    gameByGameId?: GraphCacheResolver<
      WithTypename<GameRandomFactsRound>,
      Record<string, never>,
      WithTypename<Game> | string
    >
    gameId?: GraphCacheResolver<
      WithTypename<GameRandomFactsRound>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    gameRandomFactsVotesByRoundId?: GraphCacheResolver<
      WithTypename<GameRandomFactsRound>,
      GameRandomFactsRoundGameRandomFactsVotesByRoundIdArgs,
      WithTypename<GameRandomFactsVoteConnection> | string
    >
    id?: GraphCacheResolver<
      WithTypename<GameRandomFactsRound>,
      Record<string, never>,
      Scalars['ID']['output'] | string
    >
    rowId?: GraphCacheResolver<
      WithTypename<GameRandomFactsRound>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  GameRandomFactsRoundAnswerPayload?: {
    clientMutationId?: GraphCacheResolver<
      WithTypename<GameRandomFactsRoundAnswerPayload>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    gameRandomFactsRoundEdge?: GraphCacheResolver<
      WithTypename<GameRandomFactsRoundAnswerPayload>,
      GameRandomFactsRoundAnswerPayloadGameRandomFactsRoundEdgeArgs,
      WithTypename<GameRandomFactsRoundEdge> | string
    >
    query?: GraphCacheResolver<
      WithTypename<GameRandomFactsRoundAnswerPayload>,
      Record<string, never>,
      WithTypename<Query> | string
    >
    result?: GraphCacheResolver<
      WithTypename<GameRandomFactsRoundAnswerPayload>,
      Record<string, never>,
      WithTypename<GameRandomFactsRound> | string
    >
  }
  GameRandomFactsRoundConnection?: {
    edges?: GraphCacheResolver<
      WithTypename<GameRandomFactsRoundConnection>,
      Record<string, never>,
      Array<WithTypename<GameRandomFactsRoundEdge> | string>
    >
    nodes?: GraphCacheResolver<
      WithTypename<GameRandomFactsRoundConnection>,
      Record<string, never>,
      Array<WithTypename<GameRandomFactsRound> | string>
    >
    pageInfo?: GraphCacheResolver<
      WithTypename<GameRandomFactsRoundConnection>,
      Record<string, never>,
      WithTypename<PageInfo> | string
    >
    totalCount?: GraphCacheResolver<
      WithTypename<GameRandomFactsRoundConnection>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  GameRandomFactsRoundCreatePayload?: {
    clientMutationId?: GraphCacheResolver<
      WithTypename<GameRandomFactsRoundCreatePayload>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    gameRandomFactsRoundEdge?: GraphCacheResolver<
      WithTypename<GameRandomFactsRoundCreatePayload>,
      GameRandomFactsRoundCreatePayloadGameRandomFactsRoundEdgeArgs,
      WithTypename<GameRandomFactsRoundEdge> | string
    >
    query?: GraphCacheResolver<
      WithTypename<GameRandomFactsRoundCreatePayload>,
      Record<string, never>,
      WithTypename<Query> | string
    >
    result?: GraphCacheResolver<
      WithTypename<GameRandomFactsRoundCreatePayload>,
      Record<string, never>,
      WithTypename<GameRandomFactsRound> | string
    >
  }
  GameRandomFactsRoundEdge?: {
    cursor?: GraphCacheResolver<
      WithTypename<GameRandomFactsRoundEdge>,
      Record<string, never>,
      Scalars['Cursor']['output'] | string
    >
    node?: GraphCacheResolver<
      WithTypename<GameRandomFactsRoundEdge>,
      Record<string, never>,
      WithTypename<GameRandomFactsRound> | string
    >
  }
  GameRandomFactsVote?: {
    answer?: GraphCacheResolver<
      WithTypename<GameRandomFactsVote>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    gameRandomFactsRoundByRoundId?: GraphCacheResolver<
      WithTypename<GameRandomFactsVote>,
      Record<string, never>,
      WithTypename<GameRandomFactsRound> | string
    >
    id?: GraphCacheResolver<
      WithTypename<GameRandomFactsVote>,
      Record<string, never>,
      Scalars['ID']['output'] | string
    >
    playerId?: GraphCacheResolver<
      WithTypename<GameRandomFactsVote>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    roundId?: GraphCacheResolver<
      WithTypename<GameRandomFactsVote>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    rowId?: GraphCacheResolver<
      WithTypename<GameRandomFactsVote>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  GameRandomFactsVoteConnection?: {
    edges?: GraphCacheResolver<
      WithTypename<GameRandomFactsVoteConnection>,
      Record<string, never>,
      Array<WithTypename<GameRandomFactsVoteEdge> | string>
    >
    nodes?: GraphCacheResolver<
      WithTypename<GameRandomFactsVoteConnection>,
      Record<string, never>,
      Array<WithTypename<GameRandomFactsVote> | string>
    >
    pageInfo?: GraphCacheResolver<
      WithTypename<GameRandomFactsVoteConnection>,
      Record<string, never>,
      WithTypename<PageInfo> | string
    >
    totalCount?: GraphCacheResolver<
      WithTypename<GameRandomFactsVoteConnection>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  GameRandomFactsVoteCreatePayload?: {
    clientMutationId?: GraphCacheResolver<
      WithTypename<GameRandomFactsVoteCreatePayload>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    gameRandomFactsVoteEdge?: GraphCacheResolver<
      WithTypename<GameRandomFactsVoteCreatePayload>,
      GameRandomFactsVoteCreatePayloadGameRandomFactsVoteEdgeArgs,
      WithTypename<GameRandomFactsVoteEdge> | string
    >
    query?: GraphCacheResolver<
      WithTypename<GameRandomFactsVoteCreatePayload>,
      Record<string, never>,
      WithTypename<Query> | string
    >
    result?: GraphCacheResolver<
      WithTypename<GameRandomFactsVoteCreatePayload>,
      Record<string, never>,
      WithTypename<GameRandomFactsVote> | string
    >
  }
  GameRandomFactsVoteEdge?: {
    cursor?: GraphCacheResolver<
      WithTypename<GameRandomFactsVoteEdge>,
      Record<string, never>,
      Scalars['Cursor']['output'] | string
    >
    node?: GraphCacheResolver<
      WithTypename<GameRandomFactsVoteEdge>,
      Record<string, never>,
      WithTypename<GameRandomFactsVote> | string
    >
  }
  GameTeamScore?: {
    gameByGameId?: GraphCacheResolver<
      WithTypename<GameTeamScore>,
      Record<string, never>,
      WithTypename<Game> | string
    >
    gameId?: GraphCacheResolver<
      WithTypename<GameTeamScore>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    id?: GraphCacheResolver<
      WithTypename<GameTeamScore>,
      Record<string, never>,
      Scalars['ID']['output'] | string
    >
    rowId?: GraphCacheResolver<
      WithTypename<GameTeamScore>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    score?: GraphCacheResolver<
      WithTypename<GameTeamScore>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    teamByTeamId?: GraphCacheResolver<
      WithTypename<GameTeamScore>,
      Record<string, never>,
      WithTypename<Team> | string
    >
    teamId?: GraphCacheResolver<
      WithTypename<GameTeamScore>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  GameTeamScoreConnection?: {
    edges?: GraphCacheResolver<
      WithTypename<GameTeamScoreConnection>,
      Record<string, never>,
      Array<WithTypename<GameTeamScoreEdge> | string>
    >
    nodes?: GraphCacheResolver<
      WithTypename<GameTeamScoreConnection>,
      Record<string, never>,
      Array<WithTypename<GameTeamScore> | string>
    >
    pageInfo?: GraphCacheResolver<
      WithTypename<GameTeamScoreConnection>,
      Record<string, never>,
      WithTypename<PageInfo> | string
    >
    totalCount?: GraphCacheResolver<
      WithTypename<GameTeamScoreConnection>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  GameTeamScoreEdge?: {
    cursor?: GraphCacheResolver<
      WithTypename<GameTeamScoreEdge>,
      Record<string, never>,
      Scalars['Cursor']['output'] | string
    >
    node?: GraphCacheResolver<
      WithTypename<GameTeamScoreEdge>,
      Record<string, never>,
      WithTypename<GameTeamScore> | string
    >
  }
  Kv?: {
    key?: GraphCacheResolver<
      WithTypename<Kv>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    value?: GraphCacheResolver<
      WithTypename<Kv>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
  }
  KvConnection?: {
    edges?: GraphCacheResolver<
      WithTypename<KvConnection>,
      Record<string, never>,
      Array<WithTypename<KvEdge> | string>
    >
    nodes?: GraphCacheResolver<
      WithTypename<KvConnection>,
      Record<string, never>,
      Array<WithTypename<Kv> | string>
    >
    pageInfo?: GraphCacheResolver<
      WithTypename<KvConnection>,
      Record<string, never>,
      WithTypename<PageInfo> | string
    >
    totalCount?: GraphCacheResolver<
      WithTypename<KvConnection>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  KvEdge?: {
    cursor?: GraphCacheResolver<
      WithTypename<KvEdge>,
      Record<string, never>,
      Scalars['Cursor']['output'] | string
    >
    node?: GraphCacheResolver<
      WithTypename<KvEdge>,
      Record<string, never>,
      WithTypename<Kv> | string
    >
  }
  PageInfo?: {
    endCursor?: GraphCacheResolver<
      WithTypename<PageInfo>,
      Record<string, never>,
      Scalars['Cursor']['output'] | string
    >
    hasNextPage?: GraphCacheResolver<
      WithTypename<PageInfo>,
      Record<string, never>,
      Scalars['Boolean']['output'] | string
    >
    hasPreviousPage?: GraphCacheResolver<
      WithTypename<PageInfo>,
      Record<string, never>,
      Scalars['Boolean']['output'] | string
    >
    startCursor?: GraphCacheResolver<
      WithTypename<PageInfo>,
      Record<string, never>,
      Scalars['Cursor']['output'] | string
    >
  }
  Player?: {
    gameEstimationNumericVotesByPlayerId?: GraphCacheResolver<
      WithTypename<Player>,
      PlayerGameEstimationNumericVotesByPlayerIdArgs,
      WithTypename<GameEstimationNumericVoteConnection> | string
    >
    gameRandomFactsVotesByPlayerId?: GraphCacheResolver<
      WithTypename<Player>,
      PlayerGameRandomFactsVotesByPlayerIdArgs,
      WithTypename<GameRandomFactsVoteConnection> | string
    >
    invitationCode?: GraphCacheResolver<
      WithTypename<Player>,
      Record<string, never>,
      Scalars['UUID']['output'] | string
    >
    name?: GraphCacheResolver<
      WithTypename<Player>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    rowId?: GraphCacheResolver<
      WithTypename<Player>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    teamByTeamId?: GraphCacheResolver<
      WithTypename<Player>,
      Record<string, never>,
      WithTypename<Team> | string
    >
    teamId?: GraphCacheResolver<
      WithTypename<Player>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  PlayerConnection?: {
    edges?: GraphCacheResolver<
      WithTypename<PlayerConnection>,
      Record<string, never>,
      Array<WithTypename<PlayerEdge> | string>
    >
    nodes?: GraphCacheResolver<
      WithTypename<PlayerConnection>,
      Record<string, never>,
      Array<WithTypename<Player> | string>
    >
    pageInfo?: GraphCacheResolver<
      WithTypename<PlayerConnection>,
      Record<string, never>,
      WithTypename<PageInfo> | string
    >
    totalCount?: GraphCacheResolver<
      WithTypename<PlayerConnection>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  PlayerEdge?: {
    cursor?: GraphCacheResolver<
      WithTypename<PlayerEdge>,
      Record<string, never>,
      Scalars['Cursor']['output'] | string
    >
    node?: GraphCacheResolver<
      WithTypename<PlayerEdge>,
      Record<string, never>,
      WithTypename<Player> | string
    >
  }
  Team?: {
    charityOrganizationByCharityOrganizationId?: GraphCacheResolver<
      WithTypename<Team>,
      Record<string, never>,
      WithTypename<CharityOrganization> | string
    >
    charityOrganizationId?: GraphCacheResolver<
      WithTypename<Team>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    donationAmount?: GraphCacheResolver<
      WithTypename<Team>,
      Record<string, never>,
      Scalars['Float']['output'] | string
    >
    donationUrl?: GraphCacheResolver<
      WithTypename<Team>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    emoji?: GraphCacheResolver<
      WithTypename<Team>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    eventByEventId?: GraphCacheResolver<
      WithTypename<Team>,
      Record<string, never>,
      WithTypename<Event> | string
    >
    eventId?: GraphCacheResolver<
      WithTypename<Team>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    gameTeamScoresByTeamId?: GraphCacheResolver<
      WithTypename<Team>,
      TeamGameTeamScoresByTeamIdArgs,
      WithTypename<GameTeamScoreConnection> | string
    >
    id?: GraphCacheResolver<
      WithTypename<Team>,
      Record<string, never>,
      Scalars['ID']['output'] | string
    >
    name?: GraphCacheResolver<
      WithTypename<Team>,
      Record<string, never>,
      Scalars['String']['output'] | string
    >
    rowId?: GraphCacheResolver<
      WithTypename<Team>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  TeamConnection?: {
    edges?: GraphCacheResolver<
      WithTypename<TeamConnection>,
      Record<string, never>,
      Array<WithTypename<TeamEdge> | string>
    >
    nodes?: GraphCacheResolver<
      WithTypename<TeamConnection>,
      Record<string, never>,
      Array<WithTypename<Team> | string>
    >
    pageInfo?: GraphCacheResolver<
      WithTypename<TeamConnection>,
      Record<string, never>,
      WithTypename<PageInfo> | string
    >
    totalCount?: GraphCacheResolver<
      WithTypename<TeamConnection>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  TeamEdge?: {
    cursor?: GraphCacheResolver<
      WithTypename<TeamEdge>,
      Record<string, never>,
      Scalars['Cursor']['output'] | string
    >
    node?: GraphCacheResolver<
      WithTypename<TeamEdge>,
      Record<string, never>,
      WithTypename<Team> | string
    >
  }
  TeamPlayerCountConnection?: {
    edges?: GraphCacheResolver<
      WithTypename<TeamPlayerCountConnection>,
      Record<string, never>,
      Array<WithTypename<TeamPlayerCountEdge> | string>
    >
    nodes?: GraphCacheResolver<
      WithTypename<TeamPlayerCountConnection>,
      Record<string, never>,
      Array<WithTypename<TeamPlayerCountRecord> | string>
    >
    pageInfo?: GraphCacheResolver<
      WithTypename<TeamPlayerCountConnection>,
      Record<string, never>,
      WithTypename<PageInfo> | string
    >
    totalCount?: GraphCacheResolver<
      WithTypename<TeamPlayerCountConnection>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
  }
  TeamPlayerCountEdge?: {
    cursor?: GraphCacheResolver<
      WithTypename<TeamPlayerCountEdge>,
      Record<string, never>,
      Scalars['Cursor']['output'] | string
    >
    node?: GraphCacheResolver<
      WithTypename<TeamPlayerCountEdge>,
      Record<string, never>,
      WithTypename<TeamPlayerCountRecord> | string
    >
  }
  TeamPlayerCountRecord?: {
    id?: GraphCacheResolver<
      WithTypename<TeamPlayerCountRecord>,
      Record<string, never>,
      Scalars['Int']['output'] | string
    >
    playerCount?: GraphCacheResolver<
      WithTypename<TeamPlayerCountRecord>,
      Record<string, never>,
      Scalars['BigInt']['output'] | string
    >
  }
}

export type GraphCacheOptimisticUpdaters = {
  gameEstimationNumericVoteCreate?: GraphCacheOptimisticMutationResolver<
    MutationGameEstimationNumericVoteCreateArgs,
    Maybe<WithTypename<GameEstimationNumericVoteCreatePayload>>
  >
  gameRandomFactsRoundAnswer?: GraphCacheOptimisticMutationResolver<
    MutationGameRandomFactsRoundAnswerArgs,
    Maybe<WithTypename<GameRandomFactsRoundAnswerPayload>>
  >
  gameRandomFactsRoundCreate?: GraphCacheOptimisticMutationResolver<
    MutationGameRandomFactsRoundCreateArgs,
    Maybe<WithTypename<GameRandomFactsRoundCreatePayload>>
  >
  gameRandomFactsVoteCreate?: GraphCacheOptimisticMutationResolver<
    MutationGameRandomFactsVoteCreateArgs,
    Maybe<WithTypename<GameRandomFactsVoteCreatePayload>>
  >
}

export type GraphCacheUpdaters = {
  Query?: {
    allCharityOrganizations?: GraphCacheUpdateResolver<
      {
        allCharityOrganizations: Maybe<
          WithTypename<CharityOrganizationConnection>
        >
      },
      QueryAllCharityOrganizationsArgs
    >
    allEvents?: GraphCacheUpdateResolver<
      { allEvents: Maybe<WithTypename<EventConnection>> },
      QueryAllEventsArgs
    >
    allGameEstimationNumericRounds?: GraphCacheUpdateResolver<
      {
        allGameEstimationNumericRounds: Maybe<
          WithTypename<GameEstimationNumericRoundConnection>
        >
      },
      QueryAllGameEstimationNumericRoundsArgs
    >
    allGameEstimationNumericVotes?: GraphCacheUpdateResolver<
      {
        allGameEstimationNumericVotes: Maybe<
          WithTypename<GameEstimationNumericVoteConnection>
        >
      },
      QueryAllGameEstimationNumericVotesArgs
    >
    allGameRandomFactsRounds?: GraphCacheUpdateResolver<
      {
        allGameRandomFactsRounds: Maybe<
          WithTypename<GameRandomFactsRoundConnection>
        >
      },
      QueryAllGameRandomFactsRoundsArgs
    >
    allGameRandomFactsVotes?: GraphCacheUpdateResolver<
      {
        allGameRandomFactsVotes: Maybe<
          WithTypename<GameRandomFactsVoteConnection>
        >
      },
      QueryAllGameRandomFactsVotesArgs
    >
    allGameTeamScores?: GraphCacheUpdateResolver<
      { allGameTeamScores: Maybe<WithTypename<GameTeamScoreConnection>> },
      QueryAllGameTeamScoresArgs
    >
    allGames?: GraphCacheUpdateResolver<
      { allGames: Maybe<WithTypename<GameConnection>> },
      QueryAllGamesArgs
    >
    allKvs?: GraphCacheUpdateResolver<
      { allKvs: Maybe<WithTypename<KvConnection>> },
      QueryAllKvsArgs
    >
    allTeams?: GraphCacheUpdateResolver<
      { allTeams: Maybe<WithTypename<TeamConnection>> },
      QueryAllTeamsArgs
    >
    charityOrganization?: GraphCacheUpdateResolver<
      { charityOrganization: Maybe<WithTypename<CharityOrganization>> },
      QueryCharityOrganizationArgs
    >
    charityOrganizationByName?: GraphCacheUpdateResolver<
      { charityOrganizationByName: Maybe<WithTypename<CharityOrganization>> },
      QueryCharityOrganizationByNameArgs
    >
    charityOrganizationByRowId?: GraphCacheUpdateResolver<
      { charityOrganizationByRowId: Maybe<WithTypename<CharityOrganization>> },
      QueryCharityOrganizationByRowIdArgs
    >
    charityOrganizationByUrl?: GraphCacheUpdateResolver<
      { charityOrganizationByUrl: Maybe<WithTypename<CharityOrganization>> },
      QueryCharityOrganizationByUrlArgs
    >
    event?: GraphCacheUpdateResolver<
      { event: Maybe<WithTypename<Event>> },
      QueryEventArgs
    >
    eventByName?: GraphCacheUpdateResolver<
      { eventByName: Maybe<WithTypename<Event>> },
      QueryEventByNameArgs
    >
    eventByRowId?: GraphCacheUpdateResolver<
      { eventByRowId: Maybe<WithTypename<Event>> },
      QueryEventByRowIdArgs
    >
    eventDiscordInviteCode?: GraphCacheUpdateResolver<
      { eventDiscordInviteCode: Maybe<Scalars['String']['output']> },
      QueryEventDiscordInviteCodeArgs
    >
    game?: GraphCacheUpdateResolver<
      { game: Maybe<WithTypename<Game>> },
      QueryGameArgs
    >
    gameByEventIdAndName?: GraphCacheUpdateResolver<
      { gameByEventIdAndName: Maybe<WithTypename<Game>> },
      QueryGameByEventIdAndNameArgs
    >
    gameByRowId?: GraphCacheUpdateResolver<
      { gameByRowId: Maybe<WithTypename<Game>> },
      QueryGameByRowIdArgs
    >
    gameEstimationNumericLeaderboard?: GraphCacheUpdateResolver<
      {
        gameEstimationNumericLeaderboard: Maybe<
          WithTypename<GameEstimationNumericLeaderboardConnection>
        >
      },
      QueryGameEstimationNumericLeaderboardArgs
    >
    gameEstimationNumericRound?: GraphCacheUpdateResolver<
      {
        gameEstimationNumericRound: Maybe<
          WithTypename<GameEstimationNumericRound>
        >
      },
      QueryGameEstimationNumericRoundArgs
    >
    gameEstimationNumericRoundByRowId?: GraphCacheUpdateResolver<
      {
        gameEstimationNumericRoundByRowId: Maybe<
          WithTypename<GameEstimationNumericRound>
        >
      },
      QueryGameEstimationNumericRoundByRowIdArgs
    >
    gameEstimationNumericVote?: GraphCacheUpdateResolver<
      {
        gameEstimationNumericVote: Maybe<
          WithTypename<GameEstimationNumericVote>
        >
      },
      QueryGameEstimationNumericVoteArgs
    >
    gameEstimationNumericVoteByPlayerIdAndRoundId?: GraphCacheUpdateResolver<
      {
        gameEstimationNumericVoteByPlayerIdAndRoundId: Maybe<
          WithTypename<GameEstimationNumericVote>
        >
      },
      QueryGameEstimationNumericVoteByPlayerIdAndRoundIdArgs
    >
    gameEstimationNumericVoteByRowId?: GraphCacheUpdateResolver<
      {
        gameEstimationNumericVoteByRowId: Maybe<
          WithTypename<GameEstimationNumericVote>
        >
      },
      QueryGameEstimationNumericVoteByRowIdArgs
    >
    gameRandomFactsRound?: GraphCacheUpdateResolver<
      { gameRandomFactsRound: Maybe<WithTypename<GameRandomFactsRound>> },
      QueryGameRandomFactsRoundArgs
    >
    gameRandomFactsRoundByRowId?: GraphCacheUpdateResolver<
      {
        gameRandomFactsRoundByRowId: Maybe<WithTypename<GameRandomFactsRound>>
      },
      QueryGameRandomFactsRoundByRowIdArgs
    >
    gameRandomFactsRoundQuestionerName?: GraphCacheUpdateResolver<
      {
        gameRandomFactsRoundQuestionerName: Maybe<Scalars['String']['output']>
      },
      QueryGameRandomFactsRoundQuestionerNameArgs
    >
    gameRandomFactsVote?: GraphCacheUpdateResolver<
      { gameRandomFactsVote: Maybe<WithTypename<GameRandomFactsVote>> },
      QueryGameRandomFactsVoteArgs
    >
    gameRandomFactsVoteByPlayerIdAndRoundId?: GraphCacheUpdateResolver<
      {
        gameRandomFactsVoteByPlayerIdAndRoundId: Maybe<
          WithTypename<GameRandomFactsVote>
        >
      },
      QueryGameRandomFactsVoteByPlayerIdAndRoundIdArgs
    >
    gameRandomFactsVoteByRowId?: GraphCacheUpdateResolver<
      { gameRandomFactsVoteByRowId: Maybe<WithTypename<GameRandomFactsVote>> },
      QueryGameRandomFactsVoteByRowIdArgs
    >
    gameTeamScore?: GraphCacheUpdateResolver<
      { gameTeamScore: Maybe<WithTypename<GameTeamScore>> },
      QueryGameTeamScoreArgs
    >
    gameTeamScoreByRowId?: GraphCacheUpdateResolver<
      { gameTeamScoreByRowId: Maybe<WithTypename<GameTeamScore>> },
      QueryGameTeamScoreByRowIdArgs
    >
    id?: GraphCacheUpdateResolver<
      { id: Scalars['ID']['output'] },
      Record<string, never>
    >
    kvByKey?: GraphCacheUpdateResolver<
      { kvByKey: Maybe<WithTypename<Kv>> },
      QueryKvByKeyArgs
    >
    node?: GraphCacheUpdateResolver<
      {
        node: Maybe<
          | WithTypename<CharityOrganization>
          | WithTypename<Event>
          | WithTypename<Game>
          | WithTypename<GameEstimationNumericRound>
          | WithTypename<GameEstimationNumericVote>
          | WithTypename<GameRandomFactsRound>
          | WithTypename<GameRandomFactsVote>
          | WithTypename<GameTeamScore>
          | WithTypename<Query>
          | WithTypename<Team>
        >
      },
      QueryNodeArgs
    >
    playerByInvitationCodeFn?: GraphCacheUpdateResolver<
      { playerByInvitationCodeFn: Maybe<WithTypename<PlayerConnection>> },
      QueryPlayerByInvitationCodeFnArgs
    >
    playerNameById?: GraphCacheUpdateResolver<
      { playerNameById: Maybe<Scalars['String']['output']> },
      QueryPlayerNameByIdArgs
    >
    query?: GraphCacheUpdateResolver<
      { query: WithTypename<Query> },
      Record<string, never>
    >
    team?: GraphCacheUpdateResolver<
      { team: Maybe<WithTypename<Team>> },
      QueryTeamArgs
    >
    teamByRowId?: GraphCacheUpdateResolver<
      { teamByRowId: Maybe<WithTypename<Team>> },
      QueryTeamByRowIdArgs
    >
    teamPlayerCount?: GraphCacheUpdateResolver<
      { teamPlayerCount: Maybe<WithTypename<TeamPlayerCountConnection>> },
      QueryTeamPlayerCountArgs
    >
  }
  Mutation?: {
    gameEstimationNumericVoteCreate?: GraphCacheUpdateResolver<
      {
        gameEstimationNumericVoteCreate: Maybe<
          WithTypename<GameEstimationNumericVoteCreatePayload>
        >
      },
      MutationGameEstimationNumericVoteCreateArgs
    >
    gameRandomFactsRoundAnswer?: GraphCacheUpdateResolver<
      {
        gameRandomFactsRoundAnswer: Maybe<
          WithTypename<GameRandomFactsRoundAnswerPayload>
        >
      },
      MutationGameRandomFactsRoundAnswerArgs
    >
    gameRandomFactsRoundCreate?: GraphCacheUpdateResolver<
      {
        gameRandomFactsRoundCreate: Maybe<
          WithTypename<GameRandomFactsRoundCreatePayload>
        >
      },
      MutationGameRandomFactsRoundCreateArgs
    >
    gameRandomFactsVoteCreate?: GraphCacheUpdateResolver<
      {
        gameRandomFactsVoteCreate: Maybe<
          WithTypename<GameRandomFactsVoteCreatePayload>
        >
      },
      MutationGameRandomFactsVoteCreateArgs
    >
  }
  Subscription?: object
  CharityOrganization?: {
    department?: GraphCacheUpdateResolver<
      Maybe<WithTypename<CharityOrganization>>,
      Record<string, never>
    >
    id?: GraphCacheUpdateResolver<
      Maybe<WithTypename<CharityOrganization>>,
      Record<string, never>
    >
    name?: GraphCacheUpdateResolver<
      Maybe<WithTypename<CharityOrganization>>,
      Record<string, never>
    >
    rowId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<CharityOrganization>>,
      Record<string, never>
    >
    url?: GraphCacheUpdateResolver<
      Maybe<WithTypename<CharityOrganization>>,
      Record<string, never>
    >
  }
  CharityOrganizationConnection?: {
    edges?: GraphCacheUpdateResolver<
      Maybe<WithTypename<CharityOrganizationConnection>>,
      Record<string, never>
    >
    nodes?: GraphCacheUpdateResolver<
      Maybe<WithTypename<CharityOrganizationConnection>>,
      Record<string, never>
    >
    pageInfo?: GraphCacheUpdateResolver<
      Maybe<WithTypename<CharityOrganizationConnection>>,
      Record<string, never>
    >
    totalCount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<CharityOrganizationConnection>>,
      Record<string, never>
    >
  }
  CharityOrganizationEdge?: {
    cursor?: GraphCacheUpdateResolver<
      Maybe<WithTypename<CharityOrganizationEdge>>,
      Record<string, never>
    >
    node?: GraphCacheUpdateResolver<
      Maybe<WithTypename<CharityOrganizationEdge>>,
      Record<string, never>
    >
  }
  Event?: {
    commonDonationAmount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Event>>,
      Record<string, never>
    >
    commonDonationIsLive?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Event>>,
      Record<string, never>
    >
    commonDonationUrl?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Event>>,
      Record<string, never>
    >
    end?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Event>>,
      Record<string, never>
    >
    gamesByEventId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Event>>,
      EventGamesByEventIdArgs
    >
    id?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Event>>,
      Record<string, never>
    >
    name?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Event>>,
      Record<string, never>
    >
    rowId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Event>>,
      Record<string, never>
    >
    start?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Event>>,
      Record<string, never>
    >
    streamUrl?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Event>>,
      Record<string, never>
    >
    teamsByEventId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Event>>,
      EventTeamsByEventIdArgs
    >
  }
  EventConnection?: {
    edges?: GraphCacheUpdateResolver<
      Maybe<WithTypename<EventConnection>>,
      Record<string, never>
    >
    nodes?: GraphCacheUpdateResolver<
      Maybe<WithTypename<EventConnection>>,
      Record<string, never>
    >
    pageInfo?: GraphCacheUpdateResolver<
      Maybe<WithTypename<EventConnection>>,
      Record<string, never>
    >
    totalCount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<EventConnection>>,
      Record<string, never>
    >
  }
  EventEdge?: {
    cursor?: GraphCacheUpdateResolver<
      Maybe<WithTypename<EventEdge>>,
      Record<string, never>
    >
    node?: GraphCacheUpdateResolver<
      Maybe<WithTypename<EventEdge>>,
      Record<string, never>
    >
  }
  Game?: {
    eventByEventId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Game>>,
      Record<string, never>
    >
    eventId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Game>>,
      Record<string, never>
    >
    gameEstimationNumericRoundsByGameId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Game>>,
      GameGameEstimationNumericRoundsByGameIdArgs
    >
    gameRandomFactsRoundsByGameId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Game>>,
      GameGameRandomFactsRoundsByGameIdArgs
    >
    gameTeamScoresByGameId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Game>>,
      GameGameTeamScoresByGameIdArgs
    >
    id?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Game>>,
      Record<string, never>
    >
    isActive?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Game>>,
      Record<string, never>
    >
    name?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Game>>,
      Record<string, never>
    >
    rowId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Game>>,
      Record<string, never>
    >
    type?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Game>>,
      Record<string, never>
    >
  }
  GameConnection?: {
    edges?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameConnection>>,
      Record<string, never>
    >
    nodes?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameConnection>>,
      Record<string, never>
    >
    pageInfo?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameConnection>>,
      Record<string, never>
    >
    totalCount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameConnection>>,
      Record<string, never>
    >
  }
  GameEdge?: {
    cursor?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEdge>>,
      Record<string, never>
    >
    node?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEdge>>,
      Record<string, never>
    >
  }
  GameEstimationNumericLeaderboardConnection?: {
    edges?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericLeaderboardConnection>>,
      Record<string, never>
    >
    nodes?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericLeaderboardConnection>>,
      Record<string, never>
    >
    pageInfo?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericLeaderboardConnection>>,
      Record<string, never>
    >
    totalCount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericLeaderboardConnection>>,
      Record<string, never>
    >
  }
  GameEstimationNumericLeaderboardEdge?: {
    cursor?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericLeaderboardEdge>>,
      Record<string, never>
    >
    node?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericLeaderboardEdge>>,
      Record<string, never>
    >
  }
  GameEstimationNumericLeaderboardRecord?: {
    playerName?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericLeaderboardRecord>>,
      Record<string, never>
    >
    totalPoints?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericLeaderboardRecord>>,
      Record<string, never>
    >
  }
  GameEstimationNumericRound?: {
    answerCorrect?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericRound>>,
      Record<string, never>
    >
    elementName?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericRound>>,
      Record<string, never>
    >
    gameByGameId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericRound>>,
      Record<string, never>
    >
    gameEstimationNumericVotesByRoundId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericRound>>,
      GameEstimationNumericRoundGameEstimationNumericVotesByRoundIdArgs
    >
    gameId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericRound>>,
      Record<string, never>
    >
    id?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericRound>>,
      Record<string, never>
    >
    rowId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericRound>>,
      Record<string, never>
    >
  }
  GameEstimationNumericRoundConnection?: {
    edges?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericRoundConnection>>,
      Record<string, never>
    >
    nodes?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericRoundConnection>>,
      Record<string, never>
    >
    pageInfo?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericRoundConnection>>,
      Record<string, never>
    >
    totalCount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericRoundConnection>>,
      Record<string, never>
    >
  }
  GameEstimationNumericRoundEdge?: {
    cursor?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericRoundEdge>>,
      Record<string, never>
    >
    node?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericRoundEdge>>,
      Record<string, never>
    >
  }
  GameEstimationNumericVote?: {
    answer?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVote>>,
      Record<string, never>
    >
    gameEstimationNumericRoundByRoundId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVote>>,
      Record<string, never>
    >
    id?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVote>>,
      Record<string, never>
    >
    playerId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVote>>,
      Record<string, never>
    >
    roundId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVote>>,
      Record<string, never>
    >
    rowId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVote>>,
      Record<string, never>
    >
  }
  GameEstimationNumericVoteConnection?: {
    edges?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVoteConnection>>,
      Record<string, never>
    >
    nodes?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVoteConnection>>,
      Record<string, never>
    >
    pageInfo?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVoteConnection>>,
      Record<string, never>
    >
    totalCount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVoteConnection>>,
      Record<string, never>
    >
  }
  GameEstimationNumericVoteCreatePayload?: {
    clientMutationId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVoteCreatePayload>>,
      Record<string, never>
    >
    gameEstimationNumericVoteEdge?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVoteCreatePayload>>,
      GameEstimationNumericVoteCreatePayloadGameEstimationNumericVoteEdgeArgs
    >
    query?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVoteCreatePayload>>,
      Record<string, never>
    >
    result?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVoteCreatePayload>>,
      Record<string, never>
    >
  }
  GameEstimationNumericVoteEdge?: {
    cursor?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVoteEdge>>,
      Record<string, never>
    >
    node?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameEstimationNumericVoteEdge>>,
      Record<string, never>
    >
  }
  GameRandomFactsRound?: {
    answerCorrect?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRound>>,
      Record<string, never>
    >
    gameByGameId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRound>>,
      Record<string, never>
    >
    gameId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRound>>,
      Record<string, never>
    >
    gameRandomFactsVotesByRoundId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRound>>,
      GameRandomFactsRoundGameRandomFactsVotesByRoundIdArgs
    >
    id?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRound>>,
      Record<string, never>
    >
    rowId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRound>>,
      Record<string, never>
    >
  }
  GameRandomFactsRoundAnswerPayload?: {
    clientMutationId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRoundAnswerPayload>>,
      Record<string, never>
    >
    gameRandomFactsRoundEdge?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRoundAnswerPayload>>,
      GameRandomFactsRoundAnswerPayloadGameRandomFactsRoundEdgeArgs
    >
    query?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRoundAnswerPayload>>,
      Record<string, never>
    >
    result?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRoundAnswerPayload>>,
      Record<string, never>
    >
  }
  GameRandomFactsRoundConnection?: {
    edges?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRoundConnection>>,
      Record<string, never>
    >
    nodes?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRoundConnection>>,
      Record<string, never>
    >
    pageInfo?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRoundConnection>>,
      Record<string, never>
    >
    totalCount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRoundConnection>>,
      Record<string, never>
    >
  }
  GameRandomFactsRoundCreatePayload?: {
    clientMutationId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRoundCreatePayload>>,
      Record<string, never>
    >
    gameRandomFactsRoundEdge?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRoundCreatePayload>>,
      GameRandomFactsRoundCreatePayloadGameRandomFactsRoundEdgeArgs
    >
    query?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRoundCreatePayload>>,
      Record<string, never>
    >
    result?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRoundCreatePayload>>,
      Record<string, never>
    >
  }
  GameRandomFactsRoundEdge?: {
    cursor?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRoundEdge>>,
      Record<string, never>
    >
    node?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsRoundEdge>>,
      Record<string, never>
    >
  }
  GameRandomFactsVote?: {
    answer?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVote>>,
      Record<string, never>
    >
    gameRandomFactsRoundByRoundId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVote>>,
      Record<string, never>
    >
    id?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVote>>,
      Record<string, never>
    >
    playerId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVote>>,
      Record<string, never>
    >
    roundId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVote>>,
      Record<string, never>
    >
    rowId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVote>>,
      Record<string, never>
    >
  }
  GameRandomFactsVoteConnection?: {
    edges?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVoteConnection>>,
      Record<string, never>
    >
    nodes?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVoteConnection>>,
      Record<string, never>
    >
    pageInfo?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVoteConnection>>,
      Record<string, never>
    >
    totalCount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVoteConnection>>,
      Record<string, never>
    >
  }
  GameRandomFactsVoteCreatePayload?: {
    clientMutationId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVoteCreatePayload>>,
      Record<string, never>
    >
    gameRandomFactsVoteEdge?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVoteCreatePayload>>,
      GameRandomFactsVoteCreatePayloadGameRandomFactsVoteEdgeArgs
    >
    query?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVoteCreatePayload>>,
      Record<string, never>
    >
    result?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVoteCreatePayload>>,
      Record<string, never>
    >
  }
  GameRandomFactsVoteEdge?: {
    cursor?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVoteEdge>>,
      Record<string, never>
    >
    node?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameRandomFactsVoteEdge>>,
      Record<string, never>
    >
  }
  GameTeamScore?: {
    gameByGameId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameTeamScore>>,
      Record<string, never>
    >
    gameId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameTeamScore>>,
      Record<string, never>
    >
    id?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameTeamScore>>,
      Record<string, never>
    >
    rowId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameTeamScore>>,
      Record<string, never>
    >
    score?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameTeamScore>>,
      Record<string, never>
    >
    teamByTeamId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameTeamScore>>,
      Record<string, never>
    >
    teamId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameTeamScore>>,
      Record<string, never>
    >
  }
  GameTeamScoreConnection?: {
    edges?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameTeamScoreConnection>>,
      Record<string, never>
    >
    nodes?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameTeamScoreConnection>>,
      Record<string, never>
    >
    pageInfo?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameTeamScoreConnection>>,
      Record<string, never>
    >
    totalCount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameTeamScoreConnection>>,
      Record<string, never>
    >
  }
  GameTeamScoreEdge?: {
    cursor?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameTeamScoreEdge>>,
      Record<string, never>
    >
    node?: GraphCacheUpdateResolver<
      Maybe<WithTypename<GameTeamScoreEdge>>,
      Record<string, never>
    >
  }
  Kv?: {
    key?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Kv>>,
      Record<string, never>
    >
    value?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Kv>>,
      Record<string, never>
    >
  }
  KvConnection?: {
    edges?: GraphCacheUpdateResolver<
      Maybe<WithTypename<KvConnection>>,
      Record<string, never>
    >
    nodes?: GraphCacheUpdateResolver<
      Maybe<WithTypename<KvConnection>>,
      Record<string, never>
    >
    pageInfo?: GraphCacheUpdateResolver<
      Maybe<WithTypename<KvConnection>>,
      Record<string, never>
    >
    totalCount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<KvConnection>>,
      Record<string, never>
    >
  }
  KvEdge?: {
    cursor?: GraphCacheUpdateResolver<
      Maybe<WithTypename<KvEdge>>,
      Record<string, never>
    >
    node?: GraphCacheUpdateResolver<
      Maybe<WithTypename<KvEdge>>,
      Record<string, never>
    >
  }
  PageInfo?: {
    endCursor?: GraphCacheUpdateResolver<
      Maybe<WithTypename<PageInfo>>,
      Record<string, never>
    >
    hasNextPage?: GraphCacheUpdateResolver<
      Maybe<WithTypename<PageInfo>>,
      Record<string, never>
    >
    hasPreviousPage?: GraphCacheUpdateResolver<
      Maybe<WithTypename<PageInfo>>,
      Record<string, never>
    >
    startCursor?: GraphCacheUpdateResolver<
      Maybe<WithTypename<PageInfo>>,
      Record<string, never>
    >
  }
  Player?: {
    gameEstimationNumericVotesByPlayerId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Player>>,
      PlayerGameEstimationNumericVotesByPlayerIdArgs
    >
    gameRandomFactsVotesByPlayerId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Player>>,
      PlayerGameRandomFactsVotesByPlayerIdArgs
    >
    invitationCode?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Player>>,
      Record<string, never>
    >
    name?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Player>>,
      Record<string, never>
    >
    rowId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Player>>,
      Record<string, never>
    >
    teamByTeamId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Player>>,
      Record<string, never>
    >
    teamId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Player>>,
      Record<string, never>
    >
  }
  PlayerConnection?: {
    edges?: GraphCacheUpdateResolver<
      Maybe<WithTypename<PlayerConnection>>,
      Record<string, never>
    >
    nodes?: GraphCacheUpdateResolver<
      Maybe<WithTypename<PlayerConnection>>,
      Record<string, never>
    >
    pageInfo?: GraphCacheUpdateResolver<
      Maybe<WithTypename<PlayerConnection>>,
      Record<string, never>
    >
    totalCount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<PlayerConnection>>,
      Record<string, never>
    >
  }
  PlayerEdge?: {
    cursor?: GraphCacheUpdateResolver<
      Maybe<WithTypename<PlayerEdge>>,
      Record<string, never>
    >
    node?: GraphCacheUpdateResolver<
      Maybe<WithTypename<PlayerEdge>>,
      Record<string, never>
    >
  }
  Team?: {
    charityOrganizationByCharityOrganizationId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Team>>,
      Record<string, never>
    >
    charityOrganizationId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Team>>,
      Record<string, never>
    >
    donationAmount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Team>>,
      Record<string, never>
    >
    donationUrl?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Team>>,
      Record<string, never>
    >
    emoji?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Team>>,
      Record<string, never>
    >
    eventByEventId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Team>>,
      Record<string, never>
    >
    eventId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Team>>,
      Record<string, never>
    >
    gameTeamScoresByTeamId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Team>>,
      TeamGameTeamScoresByTeamIdArgs
    >
    id?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Team>>,
      Record<string, never>
    >
    name?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Team>>,
      Record<string, never>
    >
    rowId?: GraphCacheUpdateResolver<
      Maybe<WithTypename<Team>>,
      Record<string, never>
    >
  }
  TeamConnection?: {
    edges?: GraphCacheUpdateResolver<
      Maybe<WithTypename<TeamConnection>>,
      Record<string, never>
    >
    nodes?: GraphCacheUpdateResolver<
      Maybe<WithTypename<TeamConnection>>,
      Record<string, never>
    >
    pageInfo?: GraphCacheUpdateResolver<
      Maybe<WithTypename<TeamConnection>>,
      Record<string, never>
    >
    totalCount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<TeamConnection>>,
      Record<string, never>
    >
  }
  TeamEdge?: {
    cursor?: GraphCacheUpdateResolver<
      Maybe<WithTypename<TeamEdge>>,
      Record<string, never>
    >
    node?: GraphCacheUpdateResolver<
      Maybe<WithTypename<TeamEdge>>,
      Record<string, never>
    >
  }
  TeamPlayerCountConnection?: {
    edges?: GraphCacheUpdateResolver<
      Maybe<WithTypename<TeamPlayerCountConnection>>,
      Record<string, never>
    >
    nodes?: GraphCacheUpdateResolver<
      Maybe<WithTypename<TeamPlayerCountConnection>>,
      Record<string, never>
    >
    pageInfo?: GraphCacheUpdateResolver<
      Maybe<WithTypename<TeamPlayerCountConnection>>,
      Record<string, never>
    >
    totalCount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<TeamPlayerCountConnection>>,
      Record<string, never>
    >
  }
  TeamPlayerCountEdge?: {
    cursor?: GraphCacheUpdateResolver<
      Maybe<WithTypename<TeamPlayerCountEdge>>,
      Record<string, never>
    >
    node?: GraphCacheUpdateResolver<
      Maybe<WithTypename<TeamPlayerCountEdge>>,
      Record<string, never>
    >
  }
  TeamPlayerCountRecord?: {
    id?: GraphCacheUpdateResolver<
      Maybe<WithTypename<TeamPlayerCountRecord>>,
      Record<string, never>
    >
    playerCount?: GraphCacheUpdateResolver<
      Maybe<WithTypename<TeamPlayerCountRecord>>,
      Record<string, never>
    >
  }
}

export type GraphCacheConfig = Parameters<typeof cacheExchange>[0] & {
  updates?: GraphCacheUpdaters
  keys?: GraphCacheKeysConfig
  optimistic?: GraphCacheOptimisticUpdaters
  resolvers?: GraphCacheResolvers
}
