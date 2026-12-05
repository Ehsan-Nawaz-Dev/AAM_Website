import { Fragment } from "react";

/**
 * Wraps each word in a mask so `data-reveal="words"` can slide words up.
 * Pure server markup: no client-side DOM rewriting, wraps responsively.
 */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="word-mask">
            <span className="word">{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
