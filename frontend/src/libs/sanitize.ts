import _sanitizeHTML from 'sanitize-html';

export type SanitizeOptions = _sanitizeHTML.IOptions;

export const sanitizeHTML = (dirty: string, option?: SanitizeOptions) =>
  _sanitizeHTML(dirty, option ?? { allowedTags: false });
