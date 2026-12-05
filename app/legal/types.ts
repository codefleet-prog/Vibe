export type LegalHref = '/privacy' | '/terms';

export type LegalSpan =
  | { type: 'text'; text: string }
  | { type: 'link'; text: string; href: LegalHref };

export type LegalBlock =
  | { type: 'related'; label: string; href: LegalHref }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'paragraph'; spans: LegalSpan[] }
  | { type: 'callout'; spans: LegalSpan[] }
  | { type: 'list'; ordered: boolean; items: LegalSpan[][] }
  | { type: 'table'; rows: string[][] }
  | { type: 'rule' };

export type LegalDocument = {
  title: string;
  meta: { key: string; value: string }[];
  blocks: LegalBlock[];
};
