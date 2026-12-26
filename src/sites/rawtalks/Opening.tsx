import { Wordmark } from "./Wordmark";
import { useLayoutEffect, useRef } from "react";
import { SkipForward } from "lucide-react";

const lines = [
  "Experience is not the number",
  "of years we spent, it's the number",
  "of situations we faced.",
];
const quote = lines.join(" ");
function writeLine(line: string, index: number) {
  const offset = lines.slice(0, index).join(" ").length + (index ? 1 : 0);
  return line.split(" ").map((word, i) => {
    const position = line.split(" ").slice(0, i).join(" ").length + (i ? 1 : 0);
    return (
      <span key={i}>
        {i > 0 ? " " : ""}
        <span
          className="writtenWord"
          style={{
            animationDelay: (offset + position) * 16 + "ms",
            animationDuration: (word.length + 1) * 16 + "ms",
          }}
        >
          {word}
        </span>
      </span>
    );
  });
}

export function Opening({ onEnd }: { onEnd: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const panel = ref.current!;
    panel.showModal();
    const timeout = window.setTimeout(onEnd, 2800);
    return () => {
      clearTimeout(timeout);
      panel.close();
    };
  }, [onEnd]);
  return (
    <dialog
      className="rawOpening"
      ref={ref}
      aria-label="Raw Talks With VK introduction"
      onCancel={onEnd}
    >
      <div className="openingScene">
        <div className="openingCopy">
          <div className="studioTag">
            <Wordmark />
          </div>
          <blockquote cite="https://www.rawtalks.in/" aria-label={quote}>
            {lines.map((line, i) => {
              const Line = i === 2 ? "em" : "span";
              return (
                <Line aria-hidden="true" key={line}>
                  {i > 0 ? " " : ""}
                  {writeLine(line, i)}
                </Line>
              );
            })}
          </blockquote>
        </div>
        <button onClick={onEnd}>
          Skip intro <SkipForward size={14} />
        </button>
      </div>
    </dialog>
  );
}
