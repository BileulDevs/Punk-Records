<script setup lang="ts">
// A plain GET form: the search works before hydration and without JavaScript.
const props = defineProps<{ initial?: string; large?: boolean }>()
const query = ref(props.initial ?? '')
</script>

<template>
  <form
    action="/cards"
    method="get"
    role="search"
    class="group flex items-center gap-2 rounded-full border bg-page/70 p-1.5 pl-5 transition-[border-color,background-color] duration-300 focus-within:border-yolk focus-within:bg-page/90"
    :class="large ? 'border-white/20' : 'border-line'"
  >
    <svg
      viewBox="0 0 20 20"
      class="size-4 shrink-0 text-muted transition-colors group-focus-within:text-yolk"
      aria-hidden="true"
    >
      <circle
        cx="9"
        cy="9"
        r="6"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
      />
      <path d="m13.5 13.5 4 4" stroke="currentColor" stroke-width="1.6" />
    </svg>
    <label for="card-search" class="sr-only">{{ $t('search.label') }}</label>
    <input
      id="card-search"
      v-model="query"
      name="q"
      type="search"
      maxlength="100"
      required
      placeholder="Monkey.D.Luffy, Nami, Kaido…"
      class="min-w-0 flex-1 bg-transparent text-shell placeholder:text-muted focus:outline-none"
      :class="large ? 'py-2 text-base sm:text-lg' : 'py-1.5 text-sm'"
    />
    <button
      type="submit"
      class="btn btn-primary"
      :class="large ? 'sm:px-6 sm:py-3' : ''"
    >
      {{ $t('search.submit') }}
    </button>
  </form>
</template>
