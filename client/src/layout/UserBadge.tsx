import { useData } from '@/data/data-context'
import { getCurrentUser } from '@/data/selectors'

// Who is using the app: their initial in a circle, then their name. Phones
// show just the circle; the name is still there for screen readers.
export function UserBadge() {
  const user = getCurrentUser(useData())

  return (
    <div className="flex min-w-0 items-center gap-2">
      <span
        aria-hidden="true"
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand-deep"
      >
        {[...user.name][0].toUpperCase()}
      </span>
      <span className="truncate text-sm font-medium max-md:sr-only">{user.name}</span>
    </div>
  )
}
