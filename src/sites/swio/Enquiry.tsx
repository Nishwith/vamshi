import { useState } from "react";
import { wa } from "../../components/shared";
export function Enquiry({ subject }: { subject: string }) {
  const [draft, prepare] = useState("");
  return (
    <form
      onChange={() => prepare("")}
      onSubmit={(e) => {
        e.preventDefault();
        prepare(
          encodeURIComponent(
            [
              subject,
              ...Array.from(new FormData(e.currentTarget), ([label, v]) =>
                v ? label + ": " + v : "",
              ).filter(Boolean),
            ].join("\n"),
          ),
        );
      }}
    >
      <div className="swFields">
        <label>
          Your name
          <input
            name="Name"
            required
            autoComplete="name"
            maxLength={80}
            pattern=".*\S.*"
          />
        </label>
        <label>
          Company (optional)
          <input name="Company" autoComplete="organization" maxLength={90} />
        </label>
        <label>
          Email
          <input
            required
            name="Email"
            type="email"
            autoComplete="email"
            maxLength={120}
          />
        </label>
        <label>
          Phone (optional)
          <input name="Phone" type="tel" autoComplete="tel" maxLength={24} />
        </label>
      </div>
      <label>
        What can we help with?
        <textarea name="Message" required maxLength={700} />
      </label>
      {draft ? (
        <div role="status">
          <p>
            Your message is ready. Review and send it in your preferred app.
          </p>
          <div className="swActions">
            <a
              className="btn"
              href={wa + "?text=" + draft}
              target="_blank"
              rel="noreferrer"
            >
              Open WhatsApp
            </a>
            <a
              href={
                "mailto:swiocorporate@gmail.com?subject=" +
                encodeURIComponent(subject) +
                "&body=" +
                draft
              }
            >
              Open email
            </a>
          </div>
        </div>
      ) : (
        <button className="btn">Prepare message</button>
      )}
    </form>
  );
}
