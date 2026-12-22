import Link from "next/link";
import type { ReactNode } from "react";
import { getArticleBySlug, type ArticleSection } from "@/data/articles";

type ArticleBodyProps = {
  sections: ArticleSection[];
};

/**
 * Matches the site's `[label](/path)` inline-link convention in article
 * prose. Also matches a same-page `[label](#anchor)` jump link, and a
 * cross-page `[label](/guides/slug#anchor)` deep link into another
 * article's subsection.
 */
const LINK_PATTERN = /\[([^\]]+)\]\(((?:\/|#)[^)\s]+)\)/g;

/**
 * Article copy is authored with plain `[label](/path)` markers for internal
 * links rather than raw JSX, so content stays data (typed, validated at
 * build time) instead of components. This renders those markers as real
 * Next.js links; everything else stays plain text.
 */
function renderWithLinks(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  LINK_PATTERN.lastIndex = 0;
  while ((match = LINK_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const [, label, href] = match;
    if (href.startsWith("#")) {
      // A same-page anchor jump link — no article to validate against.
      nodes.push(
        <a key={`link-${key++}`} href={href}>
          {label}
        </a>,
      );
    } else if (href.startsWith("/go/")) {
      // Referral link through the server-side click tracker. Must stay a
      // plain <a>: a Next.js <Link> would try to load /go/... as an app page.
      nodes.push(
        <a
          key={`link-${key++}`}
          href={href}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
        >
          {label}
        </a>,
      );
    } else {
      // Strip any "#anchor" suffix before checking the target article
      // exists — the fragment points at a subsection, not a separate slug.
      const articleMatch = href.match(/^\/(?:guides|blog)\/([^/#]+)(?:#.*)?$/);
      // Scheduled articles may link to posts that are not live yet. Render
      // those as plain text so no visitor or crawler ever hits a 404.
      if (articleMatch && !getArticleBySlug(articleMatch[1])) {
        nodes.push(label);
      } else {
        nodes.push(
          <Link key={`link-${key++}`} href={href}>
            {label}
          </Link>,
        );
      }
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export function ArticleBody({ sections }: ArticleBodyProps) {
  return (
    <div className="content-prose mt-6">
      {sections.map((section, i) => (
        <section key={section.heading ?? `section-${i}`}>
          {section.heading && <h2 id={section.id}>{section.heading}</h2>}
          {section.paragraphs?.map((p) => (
            <p key={p.slice(0, 40)}>{renderWithLinks(p)}</p>
          ))}
          {section.list && (
            <ul>
              {section.list.map((item) => (
                <li key={item.slice(0, 40)}>{renderWithLinks(item)}</li>
              ))}
            </ul>
          )}
          {section.table && (
            <div className="overflow-x-auto" role="region" aria-label={section.heading ?? "Table"} tabIndex={0}>
              <table>
                <thead>
                  <tr>
                    {section.table.headers.map((h) => (
                      <th key={h} scope="col">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex}>{renderWithLinks(cell)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
