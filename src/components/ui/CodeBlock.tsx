import type { ReactNode } from "react";

type TokenTone = "comment" | "keyword" | "string" | "number" | "function" | "property" | "selector" | "punctuation";

type Token = {
  text: string;
  tone?: TokenTone;
};

type Pattern = {
  regex: RegExp;
  tone: TokenTone;
};

const sharedPatterns: Pattern[] = [
  { regex: /^\/\/.*/, tone: "comment" },
  { regex: /^\/\*.*?\*\//, tone: "comment" },
  { regex: /^"(?:\\.|[^"])*"/, tone: "string" },
  { regex: /^'(?:\\.|[^'])*'/, tone: "string" },
  { regex: /^`(?:\\.|[^`])*`/, tone: "string" },
  {
    regex:
      /^(?:import|from|export|default|type|interface|function|const|let|var|return|if|else|for|while|new|async|await|throw|try|catch|extends|class|readonly|keyof|typeof)\b/,
    tone: "keyword"
  },
  { regex: /^(?:true|false|null|undefined)\b/, tone: "keyword" },
  { regex: /^-?\d+(?:\.\d+)?\b/, tone: "number" },
  { regex: /^[A-Za-z_$][\w$]*(?=\()/, tone: "function" },
  { regex: /^[A-Za-z_$][\w$-]*(?=\s*:)/, tone: "property" },
  { regex: /^[{}()[\].,;:<>/=+\-*|?]+/, tone: "punctuation" }
];

const cssPatterns: Pattern[] = [
  { regex: /^\/\*.*?\*\//, tone: "comment" },
  { regex: /^#[0-9a-fA-F]{3,8}\b/, tone: "number" },
  { regex: /^--[A-Za-z0-9-]+(?=\s*:)/, tone: "property" },
  { regex: /^[.#]?[A-Za-z][\w-]*(?=\s*[,{])/, tone: "selector" },
  { regex: /^[A-Za-z-]+(?=\s*:)/, tone: "property" },
  { regex: /^"(?:\\.|[^"])*"/, tone: "string" },
  { regex: /^'(?:\\.|[^'])*'/, tone: "string" },
  { regex: /^-?\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms)?\b/, tone: "number" },
  { regex: /^[{}()[\].,;:<>/=+\-*|?]+/, tone: "punctuation" }
];

const jsonPatterns: Pattern[] = [
  { regex: /^"(?:\\.|[^"])*"(?=\s*:)/, tone: "property" },
  { regex: /^"(?:\\.|[^"])*"/, tone: "string" },
  { regex: /^(?:true|false|null)\b/, tone: "keyword" },
  { regex: /^-?\d+(?:\.\d+)?\b/, tone: "number" },
  { regex: /^[{}()[\].,;:]+/, tone: "punctuation" }
];

function getPatterns(language: string): Pattern[] {
  const normalized = language.toLowerCase();

  if (normalized === "css") return cssPatterns;
  if (normalized === "json") return jsonPatterns;
  if (normalized === "markdown") {
    return [
      { regex: /^#+\s.*/, tone: "keyword" },
      { regex: /^-\s/, tone: "punctuation" },
      ...sharedPatterns
    ];
  }

  return sharedPatterns;
}

function tokenizeLine(line: string, language: string): Token[] {
  const patterns = getPatterns(language);
  const tokens: Token[] = [];
  let index = 0;

  while (index < line.length) {
    const rest = line.slice(index);
    const whitespace = /^\s+/.exec(rest);

    if (whitespace) {
      tokens.push({ text: whitespace[0] });
      index += whitespace[0].length;
      continue;
    }

    const match = patterns
      .map((pattern) => ({ pattern, match: pattern.regex.exec(rest) }))
      .find((candidate) => candidate.match);

    if (match?.match) {
      tokens.push({ text: match.match[0], tone: match.pattern.tone });
      index += match.match[0].length;
      continue;
    }

    tokens.push({ text: rest[0] });
    index += 1;
  }

  return tokens;
}

function renderTokens(tokens: Token[], lineIndex: number): ReactNode {
  return tokens.map((token, tokenIndex) => {
    if (!token.tone) return <span key={`${lineIndex}-${tokenIndex}`}>{token.text}</span>;

    return (
      <span key={`${lineIndex}-${tokenIndex}`} className={`syntax-${token.tone}`}>
        {token.text}
      </span>
    );
  });
}

export function CodeBlock({ code, language }: { code: string; language: string }) {
  const lines = code.split("\n");

  return (
    <pre className={`code-block language-${language.toLowerCase()}`}>
      <code>
        {lines.map((line, index) => (
          <span className="code-line" key={`${index}-${line}`}>
            <span className="line-number" aria-hidden="true">
              {index + 1}
            </span>
            <span className="line-content">{renderTokens(tokenizeLine(line, language), index)}</span>
          </span>
        ))}
      </code>
    </pre>
  );
}
