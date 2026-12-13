import React, { useMemo } from 'react';
import katex from 'katex';

export function MathText({ text = '', className = '' }) {
  const renderedParts = useMemo(() => {
    if (!text) return [];
    const str = String(text);
    // Split block $$...$$ first, then inline $...$
    const tokens = str.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
    return tokens.map((part, idx) => {
      if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
        const expr = part.slice(2, -2).trim();
        try {
          const html = katex.renderToString(expr, {
            displayMode: true,
            throwOnError: false,
            strict: false
          });
          return <div key={idx} className="my-2 overflow-x-auto" dangerouslySetInnerHTML={{ __html: html }} />;
        } catch {
          return <code key={idx}>{expr}</code>;
        }
      }
      if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
        const expr = part.slice(1, -1).trim();
        try {
          const html = katex.renderToString(expr, {
            displayMode: false,
            throwOnError: false,
            strict: false
          });
          return <span key={idx} dangerouslySetInnerHTML={{ __html: html }} />;
        } catch {
          return <code key={idx}>{expr}</code>;
        }
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  }, [text]);

  return <span className={className}>{renderedParts}</span>;
}

export default MathText;
