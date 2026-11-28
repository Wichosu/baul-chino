type LevelLink = {
  name: string;
  href: string;
};

type Props = {
  label: string;
  items: LevelLink[];
};

// jump list for long audio pages: same page anchors, no routing involved
export function LevelRail({ label, items }: Props) {
  return (
    <nav aria-label={label} className='flex flex-wrap gap-2 my-6'>
      {items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className='inline-flex min-h-11 items-center rounded-md border border-line bg-surface px-3 text-lg text-ink no-underline transition-colors hover:bg-brass-tint'
        >
          {item.name}
        </a>
      ))}
    </nav>
  );
}
