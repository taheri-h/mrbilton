import { faqHeading, faqIntro, faqs } from "@/lib/seo";

export function FaqSection() {
  return (
    <section className="faq min-faq" id="faq" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="faq-title">
        {faqHeading}
      </h2>
      <p className="faq-intro">{faqIntro}</p>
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
