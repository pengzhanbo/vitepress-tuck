<script setup lang="ts">
import type { CaniuseFeatureData } from '../types.js'
import { useData } from 'vitepress/client'
import { toRef } from 'vue'
import { useCaniuseBaseline } from '../caniuse.js'
import { icons } from '../icons/index.js'

const { data } = defineProps<{
  data: CaniuseFeatureData
}>()

const { baseline, supportList } = useCaniuseBaseline(toRef(() => data))
const { isDark } = useData()
</script>

<template>
  <section class="vp-caniuse-baseline" :class="[baseline.type]">
    <p class="title">
      <a v-if="data.url" :href="data.url" target="_blank" rel="noopener noreferrer" v-html="data.title" />
      <span v-else v-html="data.title" />
    </p>
    <div class="baseline-container">
      <component :is="icons[baseline.type]" :key="baseline.type" class="logo" :dark="isDark" />
      <div class="baseline-content">
        <p class="header">
          <span v-if="baseline.title">{{ baseline.title }}</span>
          <span v-if="baseline.label" class="label">{{ baseline.label }}</span>
        </p>
        <p class="supports">
          <span v-for="item in supportList" :key="item[0]" :class="item[1] ? 'y' : 'n'">
            <i class="bg" :class="`vpi-browser-${item[0]}`" />
            <i class="ver">{{ item[1] || '' }}</i>
          </span>
        </p>
      </div>
    </div>
    <p v-if="baseline.description" class="description" v-html="baseline.description" />
    <p v-if="baseline.reason" class="reason" v-html="baseline.reason" />
  </section>
</template>
