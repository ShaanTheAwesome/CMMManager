import { APP_NAME, APP_NAME_SHORT } from '@/lib/brand'

// Text wordmark until there is a real logo. Phones get the short name, to
// leave room for the page name beside it.
export function Wordmark() {
  return (
    <span className="font-display text-xl font-bold tracking-tight text-brand md:text-2xl md:font-semibold">
      <span className="md:hidden">{APP_NAME_SHORT}</span>
      <span className="hidden md:inline">{APP_NAME}</span>
    </span>
  )
}
