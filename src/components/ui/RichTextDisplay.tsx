"use client";

import { useEffect, useState } from "react";
import DOMPurify from "dompurify";

interface RichTextDisplayProps {
  html: string;
  className?: string;
}

export default function RichTextDisplay({
  html,
  className = "",
}: RichTextDisplayProps) {
  const [isClient, setIsClient] = useState(false);
  const [sanitizedHtml, setSanitizedHtml] = useState("");

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && html) {
      // Sanitize HTML but allow all formatting features
      const cleanHtml = DOMPurify.sanitize(html, {
        ALLOWED_TAGS: [
          "h1",
          "h2",
          "h3",
          "h4",
          "h5",
          "h6",
          "p",
          "br",
          "strong",
          "em",
          "u",
          "i",
          "b",
          "ul",
          "ol",
          "li",
          "blockquote",
          "code",
          "pre",
          "span",
          "div",
          "a",
          "img",
          "table",
          "thead",
          "tbody",
          "tr",
          "th",
          "td",
          "hr",
          "mark",
          "small",
          "sub",
          "sup",
          "del",
          "ins",
        ],
        ALLOWED_ATTR: [
          "style",
          "class",
          "id",
          "href",
          "target",
          "rel",
          "src",
          "alt",
          "width",
          "height",
          "title",
          "colspan",
          "rowspan",
          "cellspacing",
          "cellpadding",
          "border",
        ],
        ALLOW_DATA_ATTR: false, // Disallow data-* attributes
      });
      setSanitizedHtml(cleanHtml);
    }
  }, [html, isClient]);

  if (!html || html.trim() === "") {
    return (
      <p className="text-gray-500 italic">
        No description available for this product.
      </p>
    );
  }

  return (
    <div className={`rich-text-content ${className}`}>
      <div dangerouslySetInnerHTML={{ __html: sanitizedHtml || html }} />

      <style jsx global>{`
        /* All the same CSS styles from the first version */
        .rich-text-content {
          line-height: 1.8;
          color: #374151;
        }

        .rich-text-content h1,
        .rich-text-content h2,
        .rich-text-content h3,
        .rich-text-content h4,
        .rich-text-content h5,
        .rich-text-content h6 {
          margin-top: 1.5em;
          margin-bottom: 0.5em;
          font-weight: 700;
          line-height: 1.3;
          color: #111827;
        }

        .rich-text-content h1 {
          font-size: 2.5em;
        }
        .rich-text-content h2 {
          font-size: 2em;
        }
        .rich-text-content h3 {
          font-size: 1.75em;
        }
        .rich-text-content h4 {
          font-size: 1.5em;
        }
        .rich-text-content h5 {
          font-size: 1.25em;
        }
        .rich-text-content h6 {
          font-size: 1em;
          text-transform: uppercase;
        }

        .rich-text-content p {
          margin: 1em 0;
        }

        /* Text alignment */
        .rich-text-content [style*="text-align: left"] {
          text-align: left;
        }
        .rich-text-content [style*="text-align: center"] {
          text-align: center;
        }
        .rich-text-content [style*="text-align: right"] {
          text-align: right;
        }
        .rich-text-content [style*="text-align: justify"] {
          text-align: justify;
        }

        /* Lists */
        .rich-text-content ul,
        .rich-text-content ol {
          margin: 1em 0;
          padding-left: 2em;
        }
        .rich-text-content li {
          margin: 0.5em 0;
        }
        .rich-text-content ul {
          list-style-type: disc;
        }
        .rich-text-content ol {
          list-style-type: decimal;
        }

        /* Blockquotes */
        .rich-text-content blockquote {
          border-left: 4px solid #e5e7eb;
          padding-left: 1.5em;
          margin: 1.5em 0;
          color: #6b7280;
          font-style: italic;
        }

        /* Text formatting */
        .rich-text-content strong,
        .rich-text-content b {
          font-weight: 700;
        }
        .rich-text-content em,
        .rich-text-content i {
          font-style: italic;
        }
        .rich-text-content u {
          text-decoration: underline;
        }

        /* Code */
        .rich-text-content code {
          background: #f3f4f6;
          padding: 0.2em 0.4em;
          border-radius: 0.25em;
          font-family: "Courier New", monospace;
          font-size: 0.9em;
          color: #dc2626;
        }

        .rich-text-content pre {
          background: #1f2937;
          color: #f9fafb;
          padding: 1em;
          border-radius: 0.5em;
          overflow-x: auto;
          margin: 1.5em 0;
        }

        .rich-text-content pre code {
          background: transparent;
          color: inherit;
          padding: 0;
          font-size: 0.9em;
        }

        /* Links */
        .rich-text-content a {
          color: #3b82f6;
          text-decoration: underline;
        }

        .rich-text-content a:hover {
          color: #2563eb;
        }

        /* Images */
        .rich-text-content img {
          max-width: 100%;
          height: auto;
          border-radius: 0.5em;
          margin: 1em 0;
        }

        /* Span elements for colors */
        .rich-text-content span {
          display: inline;
        }

        /* Tables */
        .rich-text-content table {
          width: 100%;
          border-collapse: collapse;
          margin: 1.5em 0;
          border: 1px solid #e5e7eb;
        }

        .rich-text-content th,
        .rich-text-content td {
          border: 1px solid #e5e7eb;
          padding: 0.75em;
          text-align: left;
        }

        .rich-text-content th {
          background: #f9fafb;
          font-weight: 600;
        }

        .rich-text-content tr:nth-child(even) {
          background: #f9fafb;
        }

        /* Additional formatting */
        .rich-text-content mark {
          background-color: #fef3c7;
          padding: 0.1em 0.3em;
          border-radius: 0.2em;
        }

        .rich-text-content small {
          font-size: 0.875em;
          color: #6b7280;
        }

        .rich-text-content sub,
        .rich-text-content sup {
          font-size: 0.75em;
          line-height: 0;
          position: relative;
          vertical-align: baseline;
        }

        .rich-text-content sup {
          top: -0.5em;
        }
        .rich-text-content sub {
          bottom: -0.25em;
        }

        .rich-text-content del {
          text-decoration: line-through;
          color: #9ca3af;
        }

        .rich-text-content ins {
          text-decoration: underline;
          background-color: #d1fae5;
        }

        .rich-text-content hr {
          border: none;
          border-top: 1px solid #e5e7eb;
          margin: 2em 0;
        }

        @media (max-width: 768px) {
          .rich-text-content h1 {
            font-size: 2em;
          }
          .rich-text-content h2 {
            font-size: 1.75em;
          }
          .rich-text-content h3 {
            font-size: 1.5em;
          }
          .rich-text-content table {
            font-size: 0.9em;
          }
        }
      `}</style>
    </div>
  );
}
