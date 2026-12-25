import type { Component } from 'vue'
import Deprecated from './BaselineDeprecated.vue'
import Discouraged from './BaselineDiscouraged.vue'
import Experimental from './BaselineExperimental.vue'
import High from './BaselineHigh.vue'
import Limit from './BaselineLimit.vue'
import Low from './BaselineLow.vue'

export const icons: Record<string, Component> = {
  deprecated: Deprecated,
  discouraged: Discouraged,
  experimental: Experimental,
  high: High,
  limit: Limit,
  low: Low,
}
