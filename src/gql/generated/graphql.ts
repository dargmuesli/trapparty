import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core'
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never
    }
/** Available game types: estimation_numeric, random_facts, team_score, twin. */
export type GameType =
  'estimation_numeric' | 'random_facts' | 'team_score' | 'twin'

export type CharityOrganizationItemFragment = {
  name: string
  url: string
  id: number
} & { ' $fragmentName'?: 'CharityOrganizationItemFragment' }

export type EventItemFragment = {
  name: string
  start: string
  end: string | null
  streamUrl: string | null
  commonDonationUrl: string | null
  commonDonationIsLive: boolean | null
  commonDonationAmount: number | null
  id: number
  gamesByEventId: {
    nodes: Array<{ ' $fragmentRefs'?: { GameItemFragment: GameItemFragment } }>
  }
} & { ' $fragmentName'?: 'EventItemFragment' }

export type GameEstimationNumericRoundItemFragment = {
  answerCorrect: number | null
  elementName: string
  gameId: number
  id: number
} & { ' $fragmentName'?: 'GameEstimationNumericRoundItemFragment' }

export type GameEstimationNumericVoteItemFragment = {
  answer: number
  playerId: number
  roundId: number
  id: number
} & { ' $fragmentName'?: 'GameEstimationNumericVoteItemFragment' }

export type GameItemFragment = {
  eventId: number
  isActive: boolean
  name: string
  type: GameType
  id: number
} & { ' $fragmentName'?: 'GameItemFragment' }

export type GameRandomFactsRoundItemFragment = {
  answerCorrect: number | null
  gameId: number
  id: number
} & { ' $fragmentName'?: 'GameRandomFactsRoundItemFragment' }

export type GameRandomFactsVoteItemFragment = {
  answer: number
  playerId: number
  roundId: number
  id: number
} & { ' $fragmentName'?: 'GameRandomFactsVoteItemFragment' }

export type PlayerItemFragment = {
  invitationCode: string
  name: string
  teamId: number | null
  id: number
} & { ' $fragmentName'?: 'PlayerItemFragment' }

export type TeamItemFragment = {
  eventId: number
  name: string
  emoji: string
  charityOrganizationId: number | null
  donationUrl: string | null
  donationAmount: number | null
  id: number
  charityOrganizationByCharityOrganizationId: {
    ' $fragmentRefs'?: {
      CharityOrganizationItemFragment: CharityOrganizationItemFragment
    }
  } | null
} & { ' $fragmentName'?: 'TeamItemFragment' }

export type GameEstimationNumericVoteCreateMutationVariables = Exact<{
  invitationCode: string
  roundId: number
  answer: number
}>

export type GameEstimationNumericVoteCreateMutation = {
  gameEstimationNumericVoteCreate: {
    result: {
      ' $fragmentRefs'?: {
        GameEstimationNumericVoteItemFragment: GameEstimationNumericVoteItemFragment
      }
    } | null
  } | null
}

export type GameRandomFactsRoundAnswerMutationVariables = Exact<{
  invitationCode: string
  roundId: number
  answer: number
}>

export type GameRandomFactsRoundAnswerMutation = {
  gameRandomFactsRoundAnswer: {
    result: {
      ' $fragmentRefs'?: {
        GameRandomFactsRoundItemFragment: GameRandomFactsRoundItemFragment
      }
    } | null
  } | null
}

export type GameRandomFactsRoundCreateMutationVariables = Exact<{
  invitationCode: string
  gameId: number
}>

export type GameRandomFactsRoundCreateMutation = {
  gameRandomFactsRoundCreate: {
    result: {
      ' $fragmentRefs'?: {
        GameRandomFactsRoundItemFragment: GameRandomFactsRoundItemFragment
      }
    } | null
  } | null
}

export type GameRandomFactsVoteCreateMutationVariables = Exact<{
  invitationCode: string
  roundId: number
  answer: number
}>

export type GameRandomFactsVoteCreateMutation = {
  gameRandomFactsVoteCreate: {
    result: {
      ' $fragmentRefs'?: {
        GameRandomFactsVoteItemFragment: GameRandomFactsVoteItemFragment
      }
    } | null
  } | null
}

export type AllEventsQueryVariables = Exact<{ [key: string]: never }>

export type AllEventsQuery = {
  allEvents: {
    nodes: Array<{
      ' $fragmentRefs'?: { EventItemFragment: EventItemFragment }
    }>
  } | null
}

export type EventByNameQueryVariables = Exact<{
  eventName: string
}>

export type EventByNameQuery = {
  eventByName:
    | ({
        gamesByEventId: {
          nodes: Array<{
            isActive: boolean
            name: string
            type: GameType
            id: number
          }>
        }
        teamsByEventId: {
          nodes: Array<{
            ' $fragmentRefs'?: { TeamItemFragment: TeamItemFragment }
          }>
        }
      } & { ' $fragmentRefs'?: { EventItemFragment: EventItemFragment } })
    | null
}

export type AllGameEstimationNumericRoundsQueryVariables = Exact<{
  gameId: number
}>

export type AllGameEstimationNumericRoundsQuery = {
  allGameEstimationNumericRounds: {
    nodes: Array<{
      ' $fragmentRefs'?: {
        GameEstimationNumericRoundItemFragment: GameEstimationNumericRoundItemFragment
      }
    }>
  } | null
}

export type AllGameRandomFactsRoundsQueryVariables = Exact<{
  gameId: number
}>

export type AllGameRandomFactsRoundsQuery = {
  allGameRandomFactsRounds: {
    nodes: Array<{
      ' $fragmentRefs'?: {
        GameRandomFactsRoundItemFragment: GameRandomFactsRoundItemFragment
      }
    }>
  } | null
}

export type GameRandomFactsVotesQueryVariables = Exact<{
  roundId: number
}>

export type GameRandomFactsVotesQuery = {
  allGameRandomFactsVotes: {
    nodes: Array<{
      ' $fragmentRefs'?: {
        GameRandomFactsVoteItemFragment: GameRandomFactsVoteItemFragment
      }
    }>
  } | null
}

export type AllGamesQueryVariables = Exact<{
  eventId: number
  type?: GameType | null | undefined
}>

export type AllGamesQuery = {
  allGames: {
    nodes: Array<{ ' $fragmentRefs'?: { GameItemFragment: GameItemFragment } }>
  } | null
}

export type GameByIdQueryVariables = Exact<{
  gameId: number
}>

export type GameByIdQuery = {
  gameByRowId: {
    ' $fragmentRefs'?: { GameItemFragment: GameItemFragment }
  } | null
}

export type GameEstimationNumericLeaderboardQueryVariables = Exact<{
  invitationCode: string
  gameId: number
}>

export type GameEstimationNumericLeaderboardQuery = {
  gameEstimationNumericLeaderboard: {
    nodes: Array<{ playerName: string | null; totalPoints: number | null }>
  } | null
}

export type GameEstimationNumericVoteByPlayerIdAndRoundIdQueryVariables =
  Exact<{
    playerId: number
    roundId: number
  }>

export type GameEstimationNumericVoteByPlayerIdAndRoundIdQuery = {
  gameEstimationNumericVoteByPlayerIdAndRoundId: {
    ' $fragmentRefs'?: {
      GameEstimationNumericVoteItemFragment: GameEstimationNumericVoteItemFragment
    }
  } | null
}

export type GameRandomFactsRoundQuestionerNameQueryVariables = Exact<{
  invitationCode: string
  roundId: number
}>

export type GameRandomFactsRoundQuestionerNameQuery = {
  gameRandomFactsRoundQuestionerName: string | null
}

export type GameRandomFactsVoteByPlayerIdAndRoundIdQueryVariables = Exact<{
  playerId: number
  roundId: number
}>

export type GameRandomFactsVoteByPlayerIdAndRoundIdQuery = {
  gameRandomFactsVoteByPlayerIdAndRoundId: {
    ' $fragmentRefs'?: {
      GameRandomFactsVoteItemFragment: GameRandomFactsVoteItemFragment
    }
  } | null
}

export type PlayerByInvitationCodeFnQueryVariables = Exact<{
  invitationCode: string
}>

export type PlayerByInvitationCodeFnQuery = {
  eventDiscordInviteCode: string | null
  playerByInvitationCodeFn: {
    nodes: Array<{
      name: string
      id: number
      teamByTeamId: {
        name: string
        emoji: string
        donationUrl: string | null
        id: number
        charityOrganizationByCharityOrganizationId: {
          name: string
          url: string
          id: number
        } | null
        eventByEventId: {
          name: string
          start: string
          end: string | null
          streamUrl: string | null
          commonDonationUrl: string | null
          id: number
        } | null
      } | null
    }>
  } | null
}

export type PlayerNameByIdQueryVariables = Exact<{
  invitationCode: string
  id: number
}>

export type PlayerNameByIdQuery = { playerNameById: string | null }

export type StatsQueryVariables = Exact<{
  eventId: number
}>

export type StatsQuery = {
  teamPlayerCount: {
    nodes: Array<{ id: number | null; playerCount: number | null }>
  } | null
  allTeams: {
    totalCount: number
    nodes: Array<{ ' $fragmentRefs'?: { TeamItemFragment: TeamItemFragment } }>
  } | null
  allGames: {
    totalCount: number
    nodes: Array<{
      name: string
      id: number
      gameTeamScoresByGameId: { nodes: Array<{ score: number; id: number }> }
    }>
  } | null
}

export const GameItemFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'Game' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'type' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GameItemFragment, unknown>
export const EventItemFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'EventItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'Event' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'start' } },
          { kind: 'Field', name: { kind: 'Name', value: 'end' } },
          { kind: 'Field', name: { kind: 'Name', value: 'streamUrl' } },
          { kind: 'Field', name: { kind: 'Name', value: 'commonDonationUrl' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'commonDonationIsLive' },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'commonDonationAmount' },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'gamesByEventId' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'nodes' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: { kind: 'Name', value: 'GameItem' },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'Game' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'type' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<EventItemFragment, unknown>
export const GameEstimationNumericRoundItemFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameEstimationNumericRoundItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'GameEstimationNumericRound' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'answerCorrect' } },
          { kind: 'Field', name: { kind: 'Name', value: 'elementName' } },
          { kind: 'Field', name: { kind: 'Name', value: 'gameId' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GameEstimationNumericRoundItemFragment, unknown>
export const GameEstimationNumericVoteItemFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameEstimationNumericVoteItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'GameEstimationNumericVote' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'answer' } },
          { kind: 'Field', name: { kind: 'Name', value: 'playerId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'roundId' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GameEstimationNumericVoteItemFragment, unknown>
export const GameRandomFactsRoundItemFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameRandomFactsRoundItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'GameRandomFactsRound' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'answerCorrect' } },
          { kind: 'Field', name: { kind: 'Name', value: 'gameId' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GameRandomFactsRoundItemFragment, unknown>
export const GameRandomFactsVoteItemFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameRandomFactsVoteItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'GameRandomFactsVote' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'answer' } },
          { kind: 'Field', name: { kind: 'Name', value: 'playerId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'roundId' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GameRandomFactsVoteItemFragment, unknown>
export const PlayerItemFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'PlayerItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'Player' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'invitationCode' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'teamId' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PlayerItemFragment, unknown>
export const CharityOrganizationItemFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'CharityOrganizationItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'CharityOrganization' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CharityOrganizationItemFragment, unknown>
export const TeamItemFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'TeamItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'Team' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'emoji' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'charityOrganizationId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'donationUrl' } },
          { kind: 'Field', name: { kind: 'Name', value: 'donationAmount' } },
          {
            kind: 'Field',
            name: {
              kind: 'Name',
              value: 'charityOrganizationByCharityOrganizationId',
            },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'FragmentSpread',
                  name: { kind: 'Name', value: 'CharityOrganizationItem' },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'CharityOrganizationItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'CharityOrganization' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TeamItemFragment, unknown>
export const GameEstimationNumericVoteCreateDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'mutation',
      name: { kind: 'Name', value: 'gameEstimationNumericVoteCreate' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'invitationCode' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'UUID' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'roundId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'answer' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Float' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'gameEstimationNumericVoteCreate' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'input' },
                value: {
                  kind: 'ObjectValue',
                  fields: [
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'invitationCode' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'invitationCode' },
                      },
                    },
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'roundId' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'roundId' },
                      },
                    },
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'answer' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'answer' },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'result' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: {
                          kind: 'Name',
                          value: 'GameEstimationNumericVoteItem',
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameEstimationNumericVoteItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'GameEstimationNumericVote' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'answer' } },
          { kind: 'Field', name: { kind: 'Name', value: 'playerId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'roundId' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GameEstimationNumericVoteCreateMutation,
  GameEstimationNumericVoteCreateMutationVariables
>
export const GameRandomFactsRoundAnswerDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'mutation',
      name: { kind: 'Name', value: 'gameRandomFactsRoundAnswer' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'invitationCode' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'UUID' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'roundId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'answer' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'gameRandomFactsRoundAnswer' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'input' },
                value: {
                  kind: 'ObjectValue',
                  fields: [
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'invitationCode' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'invitationCode' },
                      },
                    },
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'roundId' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'roundId' },
                      },
                    },
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'answer' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'answer' },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'result' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: {
                          kind: 'Name',
                          value: 'GameRandomFactsRoundItem',
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameRandomFactsRoundItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'GameRandomFactsRound' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'answerCorrect' } },
          { kind: 'Field', name: { kind: 'Name', value: 'gameId' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GameRandomFactsRoundAnswerMutation,
  GameRandomFactsRoundAnswerMutationVariables
>
export const GameRandomFactsRoundCreateDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'mutation',
      name: { kind: 'Name', value: 'gameRandomFactsRoundCreate' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'invitationCode' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'UUID' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'gameId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'gameRandomFactsRoundCreate' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'input' },
                value: {
                  kind: 'ObjectValue',
                  fields: [
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'invitationCode' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'invitationCode' },
                      },
                    },
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'gameId' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'gameId' },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'result' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: {
                          kind: 'Name',
                          value: 'GameRandomFactsRoundItem',
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameRandomFactsRoundItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'GameRandomFactsRound' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'answerCorrect' } },
          { kind: 'Field', name: { kind: 'Name', value: 'gameId' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GameRandomFactsRoundCreateMutation,
  GameRandomFactsRoundCreateMutationVariables
>
export const GameRandomFactsVoteCreateDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'mutation',
      name: { kind: 'Name', value: 'gameRandomFactsVoteCreate' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'invitationCode' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'UUID' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'roundId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'answer' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'gameRandomFactsVoteCreate' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'input' },
                value: {
                  kind: 'ObjectValue',
                  fields: [
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'invitationCode' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'invitationCode' },
                      },
                    },
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'roundId' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'roundId' },
                      },
                    },
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'answer' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'answer' },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'result' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: {
                          kind: 'Name',
                          value: 'GameRandomFactsVoteItem',
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameRandomFactsVoteItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'GameRandomFactsVote' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'answer' } },
          { kind: 'Field', name: { kind: 'Name', value: 'playerId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'roundId' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GameRandomFactsVoteCreateMutation,
  GameRandomFactsVoteCreateMutationVariables
>
export const AllEventsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'allEvents' },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'allEvents' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'orderBy' },
                value: { kind: 'EnumValue', value: 'START_DESC' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'nodes' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: { kind: 'Name', value: 'EventItem' },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'Game' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'type' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'EventItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'Event' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'start' } },
          { kind: 'Field', name: { kind: 'Name', value: 'end' } },
          { kind: 'Field', name: { kind: 'Name', value: 'streamUrl' } },
          { kind: 'Field', name: { kind: 'Name', value: 'commonDonationUrl' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'commonDonationIsLive' },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'commonDonationAmount' },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'gamesByEventId' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'nodes' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: { kind: 'Name', value: 'GameItem' },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AllEventsQuery, AllEventsQueryVariables>
export const EventByNameDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'eventByName' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'eventName' },
          },
          type: {
            kind: 'NonNullType',
            type: {
              kind: 'NamedType',
              name: { kind: 'Name', value: 'String' },
            },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'eventByName' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'name' },
                value: {
                  kind: 'Variable',
                  name: { kind: 'Name', value: 'eventName' },
                },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'FragmentSpread',
                  name: { kind: 'Name', value: 'EventItem' },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'gamesByEventId' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'nodes' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            {
                              kind: 'Field',
                              alias: { kind: 'Name', value: 'id' },
                              name: { kind: 'Name', value: 'rowId' },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'isActive' },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'name' },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'type' },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'teamsByEventId' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'nodes' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            {
                              kind: 'FragmentSpread',
                              name: { kind: 'Name', value: 'TeamItem' },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'Game' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'type' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'CharityOrganizationItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'CharityOrganization' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'EventItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'Event' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'start' } },
          { kind: 'Field', name: { kind: 'Name', value: 'end' } },
          { kind: 'Field', name: { kind: 'Name', value: 'streamUrl' } },
          { kind: 'Field', name: { kind: 'Name', value: 'commonDonationUrl' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'commonDonationIsLive' },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'commonDonationAmount' },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'gamesByEventId' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'nodes' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: { kind: 'Name', value: 'GameItem' },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'TeamItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'Team' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'emoji' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'charityOrganizationId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'donationUrl' } },
          { kind: 'Field', name: { kind: 'Name', value: 'donationAmount' } },
          {
            kind: 'Field',
            name: {
              kind: 'Name',
              value: 'charityOrganizationByCharityOrganizationId',
            },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'FragmentSpread',
                  name: { kind: 'Name', value: 'CharityOrganizationItem' },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<EventByNameQuery, EventByNameQueryVariables>
export const AllGameEstimationNumericRoundsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'allGameEstimationNumericRounds' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'gameId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'allGameEstimationNumericRounds' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'condition' },
                value: {
                  kind: 'ObjectValue',
                  fields: [
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'gameId' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'gameId' },
                      },
                    },
                  ],
                },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'orderBy' },
                value: { kind: 'EnumValue', value: 'ROW_ID_DESC' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'nodes' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: {
                          kind: 'Name',
                          value: 'GameEstimationNumericRoundItem',
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameEstimationNumericRoundItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'GameEstimationNumericRound' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'answerCorrect' } },
          { kind: 'Field', name: { kind: 'Name', value: 'elementName' } },
          { kind: 'Field', name: { kind: 'Name', value: 'gameId' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AllGameEstimationNumericRoundsQuery,
  AllGameEstimationNumericRoundsQueryVariables
>
export const AllGameRandomFactsRoundsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'allGameRandomFactsRounds' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'gameId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'allGameRandomFactsRounds' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'condition' },
                value: {
                  kind: 'ObjectValue',
                  fields: [
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'gameId' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'gameId' },
                      },
                    },
                  ],
                },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'orderBy' },
                value: { kind: 'EnumValue', value: 'ROW_ID_DESC' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'nodes' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: {
                          kind: 'Name',
                          value: 'GameRandomFactsRoundItem',
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameRandomFactsRoundItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'GameRandomFactsRound' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'answerCorrect' } },
          { kind: 'Field', name: { kind: 'Name', value: 'gameId' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AllGameRandomFactsRoundsQuery,
  AllGameRandomFactsRoundsQueryVariables
>
export const GameRandomFactsVotesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'gameRandomFactsVotes' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'roundId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'allGameRandomFactsVotes' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'condition' },
                value: {
                  kind: 'ObjectValue',
                  fields: [
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'roundId' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'roundId' },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'nodes' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: {
                          kind: 'Name',
                          value: 'GameRandomFactsVoteItem',
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameRandomFactsVoteItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'GameRandomFactsVote' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'answer' } },
          { kind: 'Field', name: { kind: 'Name', value: 'playerId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'roundId' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GameRandomFactsVotesQuery,
  GameRandomFactsVotesQueryVariables
>
export const AllGamesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'allGames' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'eventId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'type' } },
          type: {
            kind: 'NamedType',
            name: { kind: 'Name', value: 'GameType' },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'allGames' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'condition' },
                value: {
                  kind: 'ObjectValue',
                  fields: [
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'eventId' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'eventId' },
                      },
                    },
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'type' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'type' },
                      },
                    },
                  ],
                },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'orderBy' },
                value: { kind: 'EnumValue', value: 'ROW_ID_ASC' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'nodes' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: { kind: 'Name', value: 'GameItem' },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'Game' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'type' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AllGamesQuery, AllGamesQueryVariables>
export const GameByIdDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'gameById' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'gameId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'gameByRowId' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'rowId' },
                value: {
                  kind: 'Variable',
                  name: { kind: 'Name', value: 'gameId' },
                },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'FragmentSpread',
                  name: { kind: 'Name', value: 'GameItem' },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'Game' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'type' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GameByIdQuery, GameByIdQueryVariables>
export const GameEstimationNumericLeaderboardDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'gameEstimationNumericLeaderboard' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'invitationCode' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'UUID' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'gameId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'gameEstimationNumericLeaderboard' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'invitationCode' },
                value: {
                  kind: 'Variable',
                  name: { kind: 'Name', value: 'invitationCode' },
                },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'gameId' },
                value: {
                  kind: 'Variable',
                  name: { kind: 'Name', value: 'gameId' },
                },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'nodes' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'playerName' },
                      },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'totalPoints' },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GameEstimationNumericLeaderboardQuery,
  GameEstimationNumericLeaderboardQueryVariables
>
export const GameEstimationNumericVoteByPlayerIdAndRoundIdDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: {
        kind: 'Name',
        value: 'gameEstimationNumericVoteByPlayerIdAndRoundId',
      },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'playerId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'roundId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: {
              kind: 'Name',
              value: 'gameEstimationNumericVoteByPlayerIdAndRoundId',
            },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'playerId' },
                value: {
                  kind: 'Variable',
                  name: { kind: 'Name', value: 'playerId' },
                },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'roundId' },
                value: {
                  kind: 'Variable',
                  name: { kind: 'Name', value: 'roundId' },
                },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'FragmentSpread',
                  name: {
                    kind: 'Name',
                    value: 'GameEstimationNumericVoteItem',
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameEstimationNumericVoteItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'GameEstimationNumericVote' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'answer' } },
          { kind: 'Field', name: { kind: 'Name', value: 'playerId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'roundId' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GameEstimationNumericVoteByPlayerIdAndRoundIdQuery,
  GameEstimationNumericVoteByPlayerIdAndRoundIdQueryVariables
>
export const GameRandomFactsRoundQuestionerNameDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'gameRandomFactsRoundQuestionerName' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'invitationCode' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'UUID' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'roundId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'gameRandomFactsRoundQuestionerName' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'invitationCode' },
                value: {
                  kind: 'Variable',
                  name: { kind: 'Name', value: 'invitationCode' },
                },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'roundId' },
                value: {
                  kind: 'Variable',
                  name: { kind: 'Name', value: 'roundId' },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GameRandomFactsRoundQuestionerNameQuery,
  GameRandomFactsRoundQuestionerNameQueryVariables
>
export const GameRandomFactsVoteByPlayerIdAndRoundIdDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'gameRandomFactsVoteByPlayerIdAndRoundId' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'playerId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'roundId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: {
              kind: 'Name',
              value: 'gameRandomFactsVoteByPlayerIdAndRoundId',
            },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'playerId' },
                value: {
                  kind: 'Variable',
                  name: { kind: 'Name', value: 'playerId' },
                },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'roundId' },
                value: {
                  kind: 'Variable',
                  name: { kind: 'Name', value: 'roundId' },
                },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'FragmentSpread',
                  name: { kind: 'Name', value: 'GameRandomFactsVoteItem' },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'GameRandomFactsVoteItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'GameRandomFactsVote' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'answer' } },
          { kind: 'Field', name: { kind: 'Name', value: 'playerId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'roundId' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GameRandomFactsVoteByPlayerIdAndRoundIdQuery,
  GameRandomFactsVoteByPlayerIdAndRoundIdQueryVariables
>
export const PlayerByInvitationCodeFnDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'playerByInvitationCodeFn' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'invitationCode' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'UUID' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'eventDiscordInviteCode' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'invitationCode' },
                value: {
                  kind: 'Variable',
                  name: { kind: 'Name', value: 'invitationCode' },
                },
              },
            ],
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'playerByInvitationCodeFn' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'invitationCode' },
                value: {
                  kind: 'Variable',
                  name: { kind: 'Name', value: 'invitationCode' },
                },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'nodes' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'Field',
                        alias: { kind: 'Name', value: 'id' },
                        name: { kind: 'Name', value: 'rowId' },
                      },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'teamByTeamId' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            {
                              kind: 'Field',
                              alias: { kind: 'Name', value: 'id' },
                              name: { kind: 'Name', value: 'rowId' },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'name' },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'emoji' },
                            },
                            {
                              kind: 'Field',
                              name: {
                                kind: 'Name',
                                value:
                                  'charityOrganizationByCharityOrganizationId',
                              },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  {
                                    kind: 'Field',
                                    alias: { kind: 'Name', value: 'id' },
                                    name: { kind: 'Name', value: 'rowId' },
                                  },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'name' },
                                  },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'url' },
                                  },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'donationUrl' },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'eventByEventId' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  {
                                    kind: 'Field',
                                    alias: { kind: 'Name', value: 'id' },
                                    name: { kind: 'Name', value: 'rowId' },
                                  },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'name' },
                                  },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'start' },
                                  },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'end' },
                                  },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'streamUrl' },
                                  },
                                  {
                                    kind: 'Field',
                                    name: {
                                      kind: 'Name',
                                      value: 'commonDonationUrl',
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  PlayerByInvitationCodeFnQuery,
  PlayerByInvitationCodeFnQueryVariables
>
export const PlayerNameByIdDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'playerNameById' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'invitationCode' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'UUID' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'playerNameById' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'invitationCode' },
                value: {
                  kind: 'Variable',
                  name: { kind: 'Name', value: 'invitationCode' },
                },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'id' },
                value: {
                  kind: 'Variable',
                  name: { kind: 'Name', value: 'id' },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PlayerNameByIdQuery, PlayerNameByIdQueryVariables>
export const StatsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'stats' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: {
            kind: 'Variable',
            name: { kind: 'Name', value: 'eventId' },
          },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'teamPlayerCount' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'eventId' },
                value: {
                  kind: 'Variable',
                  name: { kind: 'Name', value: 'eventId' },
                },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'nodes' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'playerCount' },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'allTeams' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'condition' },
                value: {
                  kind: 'ObjectValue',
                  fields: [
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'eventId' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'eventId' },
                      },
                    },
                  ],
                },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'orderBy' },
                value: { kind: 'EnumValue', value: 'ROW_ID_ASC' },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'nodes' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: { kind: 'Name', value: 'TeamItem' },
                      },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'totalCount' } },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'allGames' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'condition' },
                value: {
                  kind: 'ObjectValue',
                  fields: [
                    {
                      kind: 'ObjectField',
                      name: { kind: 'Name', value: 'eventId' },
                      value: {
                        kind: 'Variable',
                        name: { kind: 'Name', value: 'eventId' },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'nodes' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'Field',
                        alias: { kind: 'Name', value: 'id' },
                        name: { kind: 'Name', value: 'rowId' },
                      },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'gameTeamScoresByGameId' },
                        arguments: [
                          {
                            kind: 'Argument',
                            name: { kind: 'Name', value: 'orderBy' },
                            value: { kind: 'EnumValue', value: 'TEAM_ID_ASC' },
                          },
                        ],
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'nodes' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  {
                                    kind: 'Field',
                                    alias: { kind: 'Name', value: 'id' },
                                    name: { kind: 'Name', value: 'rowId' },
                                  },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'score' },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'totalCount' } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'CharityOrganizationItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'CharityOrganization' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'url' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'TeamItem' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'Team' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            alias: { kind: 'Name', value: 'id' },
            name: { kind: 'Name', value: 'rowId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'emoji' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'charityOrganizationId' },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'donationUrl' } },
          { kind: 'Field', name: { kind: 'Name', value: 'donationAmount' } },
          {
            kind: 'Field',
            name: {
              kind: 'Name',
              value: 'charityOrganizationByCharityOrganizationId',
            },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'FragmentSpread',
                  name: { kind: 'Name', value: 'CharityOrganizationItem' },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<StatsQuery, StatsQueryVariables>
