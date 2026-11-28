'use client';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Dialog } from 'radix-ui';
import { Search as SearchIcon, X } from 'lucide-react';
import { useMessages, useTranslations } from 'next-intl';
import { Link } from '@/src/i18n/navigation';
import {
  SearchEntry,
  SearchGroup,
  searchEntries,
} from '@/src/app/constants/searchindex';

type SearchContextValue = {
  openSearch: () => void;
};

const SearchContext = createContext<SearchContextValue | null>(null);

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) throw new Error('useSearch must be used inside SearchProvider');
  return context;
}

// next-intl messages are a nested object; entries reference full paths
function readMessage(messages: unknown, path: string): string {
  let current: unknown = messages;
  for (const part of path.split('.')) {
    if (typeof current !== 'object' || current === null) return '';
    current = (current as Record<string, unknown>)[part];
  }
  return typeof current === 'string' ? current : '';
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

type ResolvedEntry = {
  entry: SearchEntry;
  title: string;
  description: string;
  searchable: string;
};

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const t = useTranslations('Search');
  const messages = useMessages();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(-1);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const openSearch = useCallback(() => {
    setQuery('');
    setActive(-1);
    setOpen(true);
  }, []);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setQuery('');
      setActive(-1);
    }
  };

  // ctrl/cmd+k is the shortcut people already have in their fingers
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (open) handleOpenChange(false);
        else openSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, openSearch]);

  const resolved = useMemo<ResolvedEntry[]>(
    () =>
      searchEntries.map((entry) => {
        const title = [entry.titlePrefix, readMessage(messages, entry.titleKey)]
          .filter(Boolean)
          .join(' · ');
        const description = entry.descriptionKey
          ? readMessage(messages, entry.descriptionKey)
          : '';
        return {
          entry,
          title,
          description,
          searchable: normalize(
            [title, description, entry.keywords.join(' '), entry.href].join(' ')
          ),
        };
      }),
    [messages]
  );

  const matches = useMemo(() => {
    const tokens = normalize(query).trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) {
      return resolved.map((item) => ({ ...item, score: 0 }));
    }
    return resolved
      .filter((item) => tokens.every((token) => item.searchable.includes(token)))
      .map((item) => {
        const title = normalize(item.title);
        const description = normalize(item.description);
        const keywords = normalize(item.entry.keywords.join(' '));
        const score = tokens.reduce(
          (total, token) =>
            total +
            (title.includes(token) ? 3 : 0) +
            (keywords.includes(token) ? 2 : 0) +
            (description.includes(token) ? 1 : 0),
          0
        );
        return { ...item, score };
      })
      .sort((a, b) => b.score - a.score);
  }, [query, resolved]);

  const groups = useMemo(() => {
    const order: { key: SearchGroup; label: string }[] = [
      { key: 'hsk3', label: t('GroupHsk3') },
      { key: 'hsk2', label: t('GroupHsk2') },
      { key: 'tools', label: t('GroupTools') },
      { key: 'pages', label: t('GroupPages') },
    ];
    return order
      .map((group) => ({
        ...group,
        items: matches.filter((item) => item.entry.group === group.key),
      }))
      .filter((group) => group.items.length > 0);
  }, [matches, t]);

  const flat = useMemo(() => groups.flatMap((group) => group.items), [groups]);
  const hasQuery = normalize(query).trim().length > 0;

  const focusItem = (index: number) => {
    if (flat.length === 0) return;
    const next = Math.max(0, Math.min(flat.length - 1, index));
    setActive(next);
    itemRefs.current[next]?.focus();
  };

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusItem(active + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      focusItem(active <= 0 ? 0 : active - 1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (flat.length === 0) return;
      itemRefs.current[active >= 0 ? active : 0]?.click();
    }
  };

  const onListKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusItem(active + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      focusItem(active - 1);
    }
  };

  return (
    <SearchContext.Provider value={{ openSearch }}>
      {children}
      <Dialog.Root open={open} onOpenChange={handleOpenChange}>
        <Dialog.Portal>
          <Dialog.Overlay className='fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out' />
          <Dialog.Content
            aria-describedby={undefined}
            className='fixed left-1/2 top-[10vh] z-50 w-[min(42rem,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-lg border border-line bg-surface text-ink shadow-xl data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out'
          >
            <Dialog.Title className='sr-only'>{t('Title')}</Dialog.Title>
            <div className='flex items-center gap-2 border-b border-line px-3 focus-within:bg-brass-tint/40'>
              <SearchIcon aria-hidden className='size-5 shrink-0 text-ink-3' />
              <input
                autoFocus
                id='site-search'
                name='q'
                type='search'
                autoComplete='off'
                spellCheck={false}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(-1);
                }}
                onKeyDown={onInputKeyDown}
                placeholder={t('Placeholder')}
                aria-label={t('Placeholder')}
                className='h-14 w-full min-w-0 bg-transparent text-lg text-ink outline-none placeholder:text-ink-3 [&::-webkit-search-cancel-button]:hidden'
              />
              <Dialog.Close asChild>
                <button
                  type='button'
                  aria-label={t('Close')}
                  className='flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded text-ink-3 hover:bg-brass-tint hover:text-ink'
                >
                  <X aria-hidden className='size-5' />
                </button>
              </Dialog.Close>
            </div>

            <div
              className='max-h-[60vh] overflow-y-auto p-2'
              onKeyDown={onListKeyDown}
            >
              <p aria-live='polite' className='sr-only'>
                {hasQuery ? t('Results', { count: flat.length }) : ''}
              </p>

              {hasQuery && flat.length === 0 && (
                <p className='px-3 py-6 text-lg text-ink-2'>
                  {t('NoResults', { query })}
                </p>
              )}

              {groups.map((group) => (
                <section key={group.key} aria-label={group.label}>
                  <h3 className='px-3 pb-1 pt-3 text-sm font-medium uppercase tracking-wide text-ink-3'>
                    {group.label}
                  </h3>
                  <ul className='m-0 flex list-none flex-col p-0'>
                    {group.items.map((item) => {
                      const index = flat.indexOf(item);
                      return (
                        <li key={item.entry.id}>
                          <Link
                            href={item.entry.href}
                            ref={(element) => {
                              itemRefs.current[index] = element;
                            }}
                            onClick={() => setOpen(false)}
                            onMouseEnter={() => setActive(index)}
                            onFocus={() => setActive(index)}
                            className={`block rounded-md px-3 py-2 no-underline transition-colors ${
                              active === index
                                ? 'bg-brass-tint text-ink'
                                : 'text-ink hover:bg-brass-tint'
                            }`}
                          >
                            <span className='block font-medium'>
                              {item.title}
                            </span>
                            {item.description && (
                              <span className='block text-sm leading-6 text-ink-2'>
                                {item.description}
                              </span>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>

            <div className='hidden items-center gap-4 border-t border-line px-4 py-2 text-sm text-ink-3 sm:flex'>
              <span>↑↓ {t('HintMove')}</span>
              <span>↵ {t('HintOpen')}</span>
              <span>esc {t('HintClose')}</span>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </SearchContext.Provider>
  );
}

export function SearchTrigger({ variant }: { variant: 'desktop' | 'mobile' }) {
  const { openSearch } = useSearch();
  const t = useTranslations('Search');

  if (variant === 'desktop') {
    return (
      <button
        type='button'
        onClick={openSearch}
        aria-label={t('Open')}
        title={t('Open')}
        className='flex min-h-11 min-w-11 items-center justify-center rounded text-ink hover:bg-brass-tint'
      >
        <SearchIcon aria-hidden className='size-5' />
      </button>
    );
  }

  return (
    <button
      type='button'
      onClick={openSearch}
      aria-label={t('Open')}
      className='flex min-h-11 min-w-11 items-center justify-center rounded text-ink hover:bg-brass-tint'
    >
      <SearchIcon aria-hidden className='size-6' />
    </button>
  );
}
