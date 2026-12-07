import { questions } from "../data/content";
import { Heading, ContactButton } from "../components/Shared";
export function FAQ() {
  return (
    <section className="soft" id="duvidas">
      <div className="wrap spread">
        <div>
          <Heading section="duvidas" />
          <ContactButton section="duvidas" />
        </div>
        <div className="faq">
          {questions.map((q) => (
            <details name="faq" key={q.question}>
              <summary>{q.question}</summary>
              <p>{q.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
