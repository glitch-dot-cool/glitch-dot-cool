"use client";

import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkUnwrapImages from "remark-unwrap-images";

import { CodeBlock } from "./CodeBlock";
import { Media } from "./Media";

export type MarkdownHTMLProps = {
  source: string;
};

export function resolveMediaUrl(imageRef: string): string {
  return process.env.NODE_ENV === "production"
    ? `https://api.glitch.cool${imageRef}`
    : `http://localhost:1337${imageRef}`;
}

const markdownComponents: Components = {
  // SyntaxHighlighter already renders a <pre>; unwrap react-markdown's wrapper.
  pre: ({ children }) => <>{children}</>,
  code: ({ className, children }) => {
    const match = /language-(\w+)/.exec(className ?? "");
    if (match) {
      return (
        <CodeBlock
          language={match[1]}
          value={String(children).replace(/\n$/, "")}
        />
      );
    }

    return <code className={className}>{children}</code>;
  },
  img: ({ src, alt }) => {
    const href = typeof src === "string" ? src : "";
    return <Media src={resolveMediaUrl(href)} alt={alt ?? ""} />;
  },
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
};

export const MarkdownHTML = ({ source }: MarkdownHTMLProps) => {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkUnwrapImages]}
      rehypePlugins={[rehypeRaw]}
      components={markdownComponents}
    >
      {source}
    </ReactMarkdown>
  );
};
