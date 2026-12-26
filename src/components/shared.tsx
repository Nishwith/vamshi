import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { shows } from "../data/episodes";
export function Modal({
  title,
  close,
  children,
  drawer = false,
}: {
  drawer?: boolean;
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = dialog.current!;
    d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      className={drawer ? "drawer" : ""}
      ref={dialog}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <article>
        <button aria-label="Close" className="close" onClick={close}>
          <X size={19} />
        </button>
        {children}
      </article>
    </dialog>
  );
}
export function Nav({
  logo,
  links,
  action,
}: {
  logo: ReactNode;
  links: string[];
  action: ReactNode;
}) {
  const [open, set] = useState(false);
  return (
    <div className="wrap siteNav flex items-center justify-between">
      <a href="#home" onClick={() => set(false)}>
        {logo}
      </a>
      <nav className={open ? "open" : ""}>
        {links.map((label) => (
          <a
            key={label}
            href={"#" + label.replaceAll(" ", "")}
            onClick={() => set(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <div
        className="flex items-center gap-3"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) set(false);
        }}
      >
        {action}
        <button
          className="hamb"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </div>
  );
}
export function Shows({ agency = false }) {
  return (
    <div className="showcase">
      {shows.map((s) => (
        <a
          key={s.name}
          className="show"
          href={s.url}
          target="_blank"
          rel="noreferrer"
        >
          <img loading="lazy" src={"/" + s.image + ".jpg"} alt="" />
          <strong>
            {s.name}
            <ArrowUpRight />
          </strong>
          {!agency && s.info}
        </a>
      ))}
    </div>
  );
}
export const email = "business@rawtalks.in";
export const wa = "https://wa.me/919666663616";
export function Form({
  type,
  campaign = false,
  chat = false,
}: {
  type: string;
  campaign?: boolean;
  chat?: boolean;
}) {
  const [url, set] = useState("");
  if (url)
    return (
      <div role="status" className="grid gap-5 justify-items-start">
        <h3>{type} draft ready</h3>
        <p>
          Review and send your details in {chat ? "WhatsApp" : "your email app"}{" "}
          to {chat ? "+91 9666663616" : email}.
        </p>
        <a className="btn" href={url} target={chat ? "_blank" : undefined}>
          Open {chat ? "WhatsApp" : "email draft"} <ArrowUpRight />
        </a>
        <button onClick={() => set("")}>Start over</button>
      </div>
    );
  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const body = encodeURIComponent(
          type +
            "\n" +
            Array.from(
              new FormData(e.currentTarget),
              ([key, value]) => key + ": " + value,
            ).join("\n"),
        );
        set(
          chat
            ? wa + "?text=" + body
            : "mailto:" +
                email +
                "?subject=" +
                encodeURIComponent(type) +
                "&body=" +
                body,
        );
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          Your name
          <input name="Name" required pattern=".*\S.*" maxLength={80} />
        </label>
        <label>
          Email
          <input name="Email" required type="email" maxLength={120} />
        </label>
      </div>
      {campaign &&
        [
          [
            "Campaign goal",
            "Brand awareness",
            "Product launch",
            "Lead generation",
          ],
          [
            "Budget",
            "Under ₹5 lakh",
            "₹5–15 lakh",
            "Above ₹15 lakh",
            "To discuss",
          ],
          ["Timeline", "Within a month", "1–3 months", "3+ months"],
        ].map(([label, ...items]) => (
          <label key={label}>
            {label}
            <select name={label}>
              {items.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </label>
        ))}
      <label>
        {(
          {
            "Brand Sponsorship": "Brand and sponsorship goals",
            "Guest Nomination": "Guest name and story",
            "Join the Team": "Role and portfolio link",
          } as Record<string, string>
        )[type] || "Project or enquiry details"}
        <textarea required name="Details" maxLength={750} rows={4} />
      </label>
      <button className="btn justify-self-start">
        Prepare {chat ? "WhatsApp message" : campaign ? "brief" : "email"}{" "}
        <ArrowUpRight size={18} />
      </button>
    </form>
  );
}
