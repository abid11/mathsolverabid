import { ExternalLink } from 'lucide-react';

const RECOMMENDED_ITEMS = [
  {
    title: 'Scientific Calculator for Exams',
    description:
      'Placeholder listing for an approved non-programmable scientific calculator with fraction and trig keys.',
    href: '#',
    actionLabel: 'Placeholder link',
  },
  {
    title: 'Graph Paper & Algebra Workbook',
    description:
      'Placeholder listing for grid notebooks suited for sketching parabolas, triangles, and neat line-by-line working.',
    href: '#',
    actionLabel: 'Placeholder link',
  },
  {
    title: 'Step-by-Step Practice Textbook',
    description:
      'Placeholder listing for self-study arithmetic, algebra, and trigonometry exercise collections with answer keys.',
    href: '#',
    actionLabel: 'Placeholder link',
  },
];

export function RecommendedSection() {
  return (
    <section
      aria-labelledby="recommended-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="border-t border-slate-200 pt-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="recommended-heading" className="text-xl font-bold tracking-tight text-slate-900">
              Recommended Study Supplies
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Optional placeholder recommendations for students studying maths offline.
            </p>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-500">
          Disclosure: we may earn a commission at no extra cost to you if you purchase through
          future affiliate links placed in this section. The links below are currently placeholders.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {RECOMMENDED_ITEMS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
            >
              <div>
                <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
              <a
                href={item.href}
                rel="nofollow sponsored"
                onClick={(e) => e.preventDefault()}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-800 hover:underline underline-offset-2 w-fit"
              >
                <span>{item.actionLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
