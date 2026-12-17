/** Live match feed and leaderboard, shared by the player and big screen pages. */
export const useTwinLive = () => {
  const feed = ref<TwinFeedMatch[]>([])
  const leaderboard = ref<TwinLeaderboard>()
  let source: EventSource | undefined

  const leaderboardLoad = async () => {
    try {
      leaderboard.value = await $fetch<TwinLeaderboard>('/api/twin/leaderboard')
    } catch {
      // keep the last known leaderboard
    }
  }

  onMounted(() => {
    leaderboardLoad()
    source = new EventSource('/api/twin/feed')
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
  })

  onBeforeUnmount(() => source?.close())

  return { feed, leaderboard }
}
