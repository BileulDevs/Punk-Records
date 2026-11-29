<template>
  <!-- A plain GET form: the search works before hydration and without JavaScript. -->
  <form action="/cards" method="get" role="search" class="flex gap-2">
    <label for="card-search" class="sr-only">Rechercher une carte</label>
    <input
      id="card-search"
      v-model="query"
      name="q"
      type="search"
      maxlength="100"
      required
      placeholder="Nom d'une carte, par ex. Monkey D. Luffy"
      class="min-w-0 flex-1 rounded-md border border-slate-700 bg-ink-raised px-4 py-3 text-base text-slate-100 placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none"
    />
    <button
      type="submit"
      class="rounded-md bg-cyan-300 px-5 py-3 font-semibold text-ink hover:bg-cyan-200"
    >
      Rechercher
    </button>
  </form>
</template>

<script setup lang="ts">
const props = defineProps<{ initial?: string }>()
const query = ref(props.initial ?? '')
</script>
