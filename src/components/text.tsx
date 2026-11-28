import { renderRich } from '@/lib/rich-text';

type TextTag = 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'div';

/** Site text with the `**bold**` and `[link](url)` shortcuts. */
export function Text({ children, as: Tag = 'span', className }: { children: string; as?: TextTag; className?: string }) {
  return <Tag className={className}>{renderRich(children)}</Tag>;
}
