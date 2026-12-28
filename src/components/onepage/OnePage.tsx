import { parseHTML } from "linkedom";
import { SHELL } from "./shell";
import { renderContent } from "./content";
import OnePageEngine from "./OnePageEngine";
import "./onepage.css";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Dict = Record<string, any>;

/**
 * Jednostranični sajt. HTML se pravi na serveru (pri buildu) sa tekstom
 * na jeziku stranice, pa ga Google vidi ceo; animacije i ponašanje
 * pokreće OnePageEngine u pregledaču.
 */
export default function OnePage({ locale, t }: { locale: string; t: Dict }) {
  const { document } = parseHTML(
    `<!doctype html><html><head></head><body>${SHELL}</body></html>`
  );
  renderContent(document, { [locale]: t }, locale);
  const html = document.body.innerHTML;

  return (
    <>
      <div id="op" dangerouslySetInnerHTML={{ __html: html }} />
      <OnePageEngine locale={locale} t={t} />
    </>
  );
}
