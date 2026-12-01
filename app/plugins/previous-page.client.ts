// Whether the page before this one is a page of this site, for a "Retour" link that goes
// back with its scroll position. vue-router keeps it in history.state.back; read in
// afterEach, once the history entry is written (a page's onMounted can run before).
export default defineNuxtPlugin(() => {
  const hasPreviousPage = useState('has-previous-page', () => false)
  useRouter().afterEach(() => {
    hasPreviousPage.value = Boolean(window.history.state?.back)
  })
})
