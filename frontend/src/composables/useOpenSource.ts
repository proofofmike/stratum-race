import { useRaceStore } from '@/stores/raceStore'

/**
 * True when pools.json lists a published stratum server repo for the pool
 * (`open_source.stratum_repo`). Drives the badge and the green row highlight.
 */
export function useOpenSource() {
  const store = useRaceStore()
  function isOpenSource(poolName: string | null | undefined): boolean {
    if (!poolName) return false
    const cfg = store.poolConfig.find((p) => p.name === poolName)
    return Boolean(cfg?.open_source?.stratum_repo)
  }
  return { isOpenSource }
}
