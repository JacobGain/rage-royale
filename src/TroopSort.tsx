import { useEffect, useRef } from 'react'

const sortOptions = {
  ascending: 'A–Z',
  descending: 'Z–A',
  elixir: 'Elixir cost',
} as const

export type TroopOrder = keyof typeof sortOptions

export function TroopSort({ value, onChange }: { value: TroopOrder; onChange: (order: TroopOrder) => void }) {
  const summary = useRef<HTMLElement>(null)
  const picker = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    function dismissOutside(event: PointerEvent) {
      const details = picker.current
      if (details?.open && event.target instanceof Node && !details.contains(event.target)) {
        details.open = false
      }
    }
    document.addEventListener('pointerdown', dismissOutside)
    return () => document.removeEventListener('pointerdown', dismissOutside)
  }, [])

  function close() {
    if (picker.current) picker.current.open = false
    summary.current?.focus()
  }

  return (
    <details
      className="troop-sort"
      ref={picker}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && event.currentTarget.open) {
          event.preventDefault()
          close()
        }
      }}
    >
      <summary className="bevel blue-button" ref={summary} aria-label={'Sort troops, current order ' + sortOptions[value]}>
        <span className="sort-icon" aria-hidden="true"><i /><i /><i /></span>
      </summary>
      <div className="sort-options panel" role="group" aria-label="Sort order">
        {(Object.keys(sortOptions) as TroopOrder[]).map((order) => (
          <button
            type="button"
            className="bevel"
            key={order}
            aria-pressed={value === order}
            onClick={() => {
              onChange(order)
              close()
            }}
          >
            {sortOptions[order]}
          </button>
        ))}
      </div>
    </details>
  )
}
