import type { KeyboardEvent, RefObject } from 'react'
import type { Translate } from '../i18n'

/** Crisp vector magnifying glass shared by the header button and the search bar */
export function SearchIcon() {
  return (
    <svg
      className="searchIcon"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <line x1="20" y1="20" x2="16.65" y2="16.65" />
    </svg>
  )
}

type Props = {
  value: string
  count: number
  total: number
  inputRef: RefObject<HTMLInputElement>
  t: Translate
  onChange: (value: string) => void
  onClose: () => void
}

/** Expandable live search bar for filtering the game grid */
export function SearchBar({
  value,
  count,
  total,
  inputRef,
  t,
  onChange,
  onClose
}: Props) {
  const hasQuery = value.trim().length > 0

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    } else if (event.key === 'Enter' || event.key === 'ArrowDown') {
      event.preventDefault()
      if (!hasQuery) onClose()
      else inputRef.current?.blur()
    }
  }

  const onActionClick = () => {
    if (hasQuery) {
      onChange('')
      inputRef.current?.focus()
    } else {
      onClose()
    }
  }

  return (
    <div className="searchBar" role="search">
      <SearchIcon />
      <input
        ref={inputRef}
        className="searchInput"
        type="search"
        value={value}
        placeholder={t('search.placeholder')}
        aria-label={t('header.search')}
        autoFocus
        spellCheck={false}
        autoComplete="off"
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={onKeyDown}
      />
      {hasQuery && (
        <span className="searchCount">
          {count} / {total}
        </span>
      )}
      <button
        type="button"
        className="searchClear"
        aria-label={hasQuery ? t('search.clear') : t('search.close')}
        onClick={onActionClick}
      >
        ✕
      </button>
    </div>
  )
}
