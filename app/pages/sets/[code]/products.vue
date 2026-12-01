<script setup lang="ts">
import type { SetResponse } from '#shared/schemas/card'
import type { ProductResponse } from '#shared/schemas/product'

// The products holding booster packs of a set, under its header (pages/sets/[code].vue).
const props = defineProps<{ set: SetResponse }>()

const { data: products, error } = await useFetch<ProductResponse[]>(
  () => `/api/sets/${encodeURIComponent(props.set.code)}/products`,
)

const name = computed(() => splitSetName(props.set.name))

usePageSeo(() => ({
  title: `Produits ${props.set.code} · ${name.value.title ?? 'Set'}`,
  description: `Les produits contenant des boosters ${props.set.code} du ONE PIECE Card Game : double packs, illustration boxes, tins.`,
}))
</script>

<template>
  <section aria-label="Produits du set" class="pt-10">
    <StatePanel
      v-if="error"
      tone="error"
      title="Les produits ne peuvent pas être chargés pour le moment"
    >
      <p>Réessayez dans quelques instants.</p>
    </StatePanel>
    <StatePanel v-else-if="!products?.length" title="Aucun produit pour ce set">
      <p>Ses boosters ne sont vendus dans aucun double pack ni coffret.</p>
    </StatePanel>
    <template v-else>
      <p class="max-w-2xl text-sm text-muted">
        Les produits qui contiennent des boosters {{ set.code }}, du plus récent
        au plus ancien, d’après la liste officielle.
      </p>
      <ul class="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <li v-for="product in products" :key="product.slug">
          <ProductCard :product="product" :current-set="set.code" />
        </li>
      </ul>
    </template>
  </section>
</template>
