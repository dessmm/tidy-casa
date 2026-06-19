/**
 * XSS sanitization using isomorphic-dompurify.
 * Works in both Node.js (server-side) and browser environments.
 */
import createDOMPurify from "isomorphic-dompurify";

const DOMPurify = createDOMPurify();

/**
 * Sanitize a plain-text string (strips all HTML tags).
 * Use for user-provided strings stored in the database.
 */
export function sanitizeText(input: string): string {
  return DOMPurify.sanitize(input, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  });
}

/**
 * Sanitize HTML content (allows safe formatting tags only).
 * Use for blog post content rendered with dangerouslySetInnerHTML.
 */
export function sanitizeHtml(input: string): string {
  return DOMPurify.sanitize(input, {
    ALLOWED_TAGS: [
      "b", "i", "em", "strong", "a", "p", "br", "ul", "ol", "li",
      "h1", "h2", "h3", "h4", "h5", "h6",
      "blockquote", "pre", "code", "article", "section",
      "span", "div", "img", "figure", "figcaption",
    ],
    ALLOWED_ATTR: ["href", "src", "alt", "title", "class", "rel", "target"],
    ALLOW_DATA_ATTR: false,
    FORBID_TAGS: ["script", "style", "iframe", "object", "embed"],
  });
}

/**
 * Sanitize a URL to prevent javascript: protocol injection.
 */
export function sanitizeUrl(url: string): string {
  const sanitized = DOMPurify.sanitize(url, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  });
  // Block dangerous protocols
  if (/^(javascript|data|vbscript):/i.test(sanitized)) {
    return "#";
  }
  return sanitized;
}
