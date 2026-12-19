/** Live match feed and leaderboard of an event, shared by the player and big screen. */
export const useTwinLive = (gameId: MaybeRefOrGetter<number>) => {
  const feed = ref<TwinFeedMatch[]>([])
  const leaderboard = ref<TwinLeaderboard>()
  // replaced by a new object on every `round` event, so watchers always fire
  const round = ref<TwinFeedRound>()
  let source: EventSource | undefined

  const leaderboardLoad = async () => {
    try {
      leaderboard.value = await $fetch<TwinLeaderboard>(
        '/api/twin/leaderboard',
        { query: { gameId: toValue(gameId) } },
      )
    } catch {
      // keep the last known leaderboard
    }
  }

  onMounted(() => {
    leaderboardLoad()
    source = new EventSource(`/api/twin/feed?gameId=${toValue(gameId)}`)
    source.addEventListener('match', (event) => {
      const match = JSON.parse(
        (event as MessageEvent<string>).data,
      ) as TwinFeedMatch
      // the server replays recent matches on every (re)connect
      if (
        !feed.value.some(
          (m) => m.at === match.at && m.names[0] === match.names[0],
        )
      )
        feed.value = [match, ...feed.value].slice(0, 10)
      leaderboardLoad()
    })
    source.addEventListener('round', (event) => {
      round.value = JSON.parse(
        (event as MessageEvent<string>).data,
      ) as TwinFeedRound
    })
  })

  onBeforeUnmount(() => source?.close())

  return { feed, leaderboard, round }
}
