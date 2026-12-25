<script setup lang="ts">
import { VPLoading } from 'vitepress-plugin-toolkit/client'
import { toRef } from 'vue'
import { useCaniuseData } from '../caniuse.js'
import CaniuseBaseline from './Baseline.vue'
import CaniuseTable from './Table.vue'

const { feature, baseline = false, past, future } = defineProps<{
  feature: string
  baseline?: boolean
  past?: number
  future?: number
}>()

const { data, loaded } = useCaniuseData(toRef(() => feature))
</script>

<template>
  <ClientOnly>
    <div class="vp-caniuse" :data-caniuse="feature">
      <VPLoading v-if="!loaded" />
      <template v-else-if="data">
        <CaniuseBaseline v-if="baseline" :data />
        <CaniuseTable v-else :data :past :future />
      </template>
      <p v-else class="error-unknown">
        <strong>[Caniuse]</strong> Unknown Feature: <code>{{ feature }}</code>
      </p>
    </div>
  </ClientOnly>
</template>
