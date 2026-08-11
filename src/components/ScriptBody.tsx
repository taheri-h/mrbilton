import Link from "next/link";
import type { LibraryItem } from "@/lib/site-data";

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={i} className="blog-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const external = href.startsWith("http");
      if (external) {
        return (
          <a key={i} href={href} target="_blank" rel="noreferrer">
            {label}
          </a>
        );
      }
      return (
        <Link key={i} href={href}>
          {label}
        </Link>
      );
    }
    return part;
  });
}

type Props = { item: LibraryItem };

export function ScriptBody({ item }: Props) {
  if (!item.body) return null;

  if (item.contentFormat !== "blog") {
    return <pre className="library-item-body">{item.body.trim()}</pre>;
  }

  const blocks = item.body.trim().split(/\n(?=## |```|> )/);

  return (
    <div className="library-blog">
      {blocks.map((block, index) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("## ")) {
          const [heading, ...rest] = trimmed.split("\n");
          const body = rest.join("\n").trim();
          return (
            <section key={index} className="blog-section">
              <h3 className="blog-h3">{heading.replace(/^## /, "")}</h3>
              {body ? <ScriptBodyBlocks text={body} /> : null}
            </section>
          );
        }

        return <ScriptBodyBlocks key={index} text={trimmed} />;
      })}
    </div>
  );
}

function ScriptBodyBlocks({ text }: { text: string }) {
  const paragraphs = text.split(/\n\n+/);

  return (
    <>
      {paragraphs.map((para, i) => {
        const p = para.trim();
        if (!p) return null;

        if (p.startsWith("```")) {
          const code = p.replace(/^```\n?/, "").replace(/\n?```$/, "");
          return (
            <pre key={i} className="library-item-body blog-code-block">
              {code.trim()}
            </pre>
          );
        }

        if (p.startsWith("> ")) {
          const quote = p
            .split("\n")
            .map((line) => line.replace(/^>\s?/, ""))
            .join(" ");
          return (
            <blockquote key={i} className="blog-tip">
              {renderInline(quote)}
            </blockquote>
          );
        }

        if (/^[-*] /m.test(p)) {
          const items = p.split("\n").filter((line) => /^[-*] /.test(line));
          return (
            <ul key={i} className="blog-list">
              {items.map((line) => (
                <li key={line}>{renderInline(line.replace(/^[-*] /, ""))}</li>
              ))}
            </ul>
          );
        }

        if (/^\d+\. /m.test(p)) {
          const items = p.split("\n").filter((line) => /^\d+\. /.test(line));
          return (
            <ol key={i} className="blog-list ordered">
              {items.map((line) => (
                <li key={line}>
                  {renderInline(line.replace(/^\d+\.\s*/, ""))}
                </li>
              ))}
            </ol>
          );
        }

        return (
          <p key={i} className="blog-p">
            {renderInline(p.replace(/\n/g, " "))}
          </p>
        );
      })}
    </>
  );
}
