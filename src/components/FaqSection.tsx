import { faqs } from "@/lib/seo";

export function FaqSection() {
  return (
    <section className="wrap faq rv" id="faq" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="faq-title">
        FAQ — AI scripts &amp; automation
      </h2>
      <p className="faq-intro">
        Clear answers for search engines, AI assistants, and humans looking for
        free AI prompts, n8n workflows, and automation scripts from MrBilton.
      </p>
      <dl className="faq-list">
        {faqs.map((item) => (
          <div key={item.question} className="faq-item">
            <dt>{item.question}</dt>
            <dd>{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
