import type {
  FilterGroupKey,
  FilterOptions,
  FilterState,
  SortValue,
} from './collectionFilters'
import { SORT_OPTIONS } from './collectionFilters'

type FilterGroup = {
  key: FilterGroupKey
  label: string
  values: string[]
}

const indicatorClass =
  'flex size-4 shrink-0 items-center justify-center border border-muted-foreground peer-checked:border-foreground peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-foreground'

export function CollectionFilterPanel({
  options,
  filters,
  sort,
  onToggle,
  onSortChange,
}: {
  options: FilterOptions
  filters: FilterState
  sort: SortValue
  onToggle: (group: FilterGroupKey, value: string) => void
  onSortChange: (sort: SortValue) => void
}) {
  const groups: FilterGroup[] = [
    ...(options.categories.length > 1
      ? [{ key: 'categories' as const, label: 'Category', values: options.categories }]
      : []),
    ...(options.colors.length > 0
      ? [{ key: 'colors' as const, label: 'Color', values: options.colors }]
      : []),
    ...(options.sizes.length > 0
      ? [{ key: 'sizes' as const, label: 'Size', values: options.sizes }]
      : []),
  ]

  return (
    <div className="flex flex-col gap-8">
      <section aria-labelledby="filter-sort-heading" className="flex flex-col gap-2">
        <h3
          id="filter-sort-heading"
          className="eyebrow flex items-center gap-2 text-muted-foreground"
        >
          <span aria-hidden="true" className="size-1.5 bg-foreground" />
          Sort by
        </h3>
        <ul className="flex flex-col">
          {SORT_OPTIONS.map((option) => (
            <li key={option.value}>
              <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-foreground">
                <input
                  type="radio"
                  name="collection-sort"
                  value={option.value}
                  checked={sort === option.value}
                  onChange={() => onSortChange(option.value)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`${indicatorClass} peer-checked:[&>span]:opacity-100`}
                >
                  <span className="size-2 bg-foreground opacity-0 transition-opacity duration-150" />
                </span>
                {option.label}
              </label>
            </li>
          ))}
        </ul>
      </section>

      {groups.map((group) => (
        <section
          key={group.key}
          aria-labelledby={`filter-group-${group.key}`}
          className="flex flex-col gap-2"
        >
          <h3
            id={`filter-group-${group.key}`}
            className="eyebrow flex items-center gap-2 text-muted-foreground"
          >
            <span aria-hidden="true" className="size-1.5 bg-foreground" />
            {group.label}
          </h3>
          <ul className="flex flex-col">
            {group.values.map((value) => {
              const checked = filters[group.key].includes(value)
              return (
                <li key={value}>
                  <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-foreground">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggle(group.key, value)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`${indicatorClass} peer-checked:bg-foreground peer-checked:[&>span]:opacity-100`}
                    >
                      <span className="size-1.5 bg-background opacity-0 transition-opacity duration-150" />
                    </span>
                    {value}
                  </label>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}
