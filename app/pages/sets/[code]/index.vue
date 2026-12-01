<script setup lang="ts">
import type { SetResponse } from '#shared/schemas/card'
import type { CardListResponse } from '#shared/schemas/card-list'
import type { ApiErrorBody } from '#shared/schemas/error'
import type { FetchError } from 'ofetch'

// The cards of a set, under its header (pages/sets/[code].vue).
const props = defineProps<{ set: SetResponse }>()

const route = useRoute()
const page = computed(() => queryValue(route.query, 'page') || '1')

const {
  data: cards,
  error,
  status,
} = await useFetch<CardListResponse, FetchError<ApiErrorBody>>(
  () => `/api/sets/${encodeURIComponent(props.set.code)}/cards`,
  { query: computed(() => ({ page: page.value })) },
)

const name = computed(() => splitSetName(props.set.name))

usePageSeo(() => ({
  title: `${props.set.code} · ${name.value.title ?? 'Set'}`,
  description: `Les ${props.set.cardCount} cartes du set ${props.set.name ?? props.set.code} du ONE PIECE Card Game, variantes comprises.`,
}))
</script>

<template>
  <CardResults
    :list="cards"
    :pending="status === 'pending'"
    :error="error"
    class="pt-10"
  />
</template>
