<script setup lang="ts">
/**
 * Green "OPEN" / "OPEN SOURCE" chip shown after a pool's name when the pool
 * publishes the stratum server code it runs (pools.json
 * `open_source.stratum_repo`). Renders nothing for other pools.
 *
 * label="long" (default): "OPEN SOURCE", shortened to "OPEN" at phone widths.
 * label="short": always "OPEN".
 *
 * Links to the About page explanation; click is stopped so it does not
 * trigger row navigation in tables.
 */
import { computed } from 'vue'
import { useOpenSource } from '@/composables/useOpenSource'

const props = withDefaults(defineProps<{ poolName: string; label?: 'short' | 'long' }>(), {
  label: 'long',
})
const { isOpenSource } = useOpenSource()
const show = computed(() => isOpenSource(props.poolName))

const TOOLTIP =
  'Open source: this pool publishes its stratum server code, so anyone can read how it builds templates and handles new blocks.'
</script>

<template>
  <router-link
    v-if="show"
    to="/about#open-source"
    class="os-chip"
    :title="TOOLTIP"
    :aria-label="TOOLTIP"
    @click.stop
  >
    <template v-if="label === 'long'">
      <span class="os-long">OPEN SOURCE</span><span class="os-short">OPEN</span>
    </template>
    <template v-else>OPEN</template>
  </router-link>
</template>

<style scoped>
.os-chip {
  display: inline-block;
  flex-shrink: 0;
  vertical-align: middle;
  margin-left: 0.45em;
  padding: 0.1rem 0.5rem;
  font-family: var(--font-sans);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 1.4;
  white-space: nowrap;
  color: var(--success);
  background: rgba(52, 211, 153, 0.14);
  border: 1px solid rgba(52, 211, 153, 0.45);
  border-radius: 999px;
  text-decoration: none;
  transition: background 0.15s;
}
.os-chip:hover,
.os-chip:focus-visible {
  background: rgba(52, 211, 153, 0.26);
}
.os-short {
  display: none;
}
@media (max-width: 768px) {
  .os-long {
    display: none;
  }
  .os-short {
    display: inline;
  }
}
</style>
