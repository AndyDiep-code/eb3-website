import { annotate } from "../lib/annotate";
import { GLOSSARY_TERMS } from "../glossary/glossary-data";

/** Renders text with the first mention of each glossary abbreviation explained on hover/focus. */
export function Annotated({ text }: { text: string }) {
  return (
    <>
      {annotate(text, GLOSSARY_TERMS).map((s, i) =>
        s.term ? (
          <abbr
            key={i}
            tabIndex={0}
            title={`${s.term.full} — ${s.term.vi}`}
            className="cursor-help underline decoration-dotted underline-offset-2"
          >
            {s.text}
          </abbr>
        ) : (
          <span key={i}>{s.text}</span>
        ),
      )}
    </>
  );
}
