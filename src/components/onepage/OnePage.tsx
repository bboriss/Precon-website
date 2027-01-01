import { parseHTML } from "linkedom";
import { SHELL } from "./shell";
import { renderContent } from "./content";
import OnePageEngine from "./OnePageEngine";
import { localizedPath, type SeoPage } from "@/lib/seo";
import type { Locale } from "@/i18n/locales";
import "./onepage.css";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Dict = Record<string, any>;

/** Koje sekcije ima svaka podstranica (početna ima sve). */
const SECTIONS: Record<Exclude<SeoPage, "home">, string[]> = {
  about: ["about", "process", "partners", "contact"],
  services: ["services", "expertise", "software", "contact"],
  contact: ["contact"]
};

/** Na kojoj stranici živi koja sekcija (za linkove u meniju i podnožju). */
const HOME_OF: Record<string, SeoPage> = {
  hero: "home",
  statement: "home",
  about: "about",
  process: "about",
  partners: "about",
  expertise: "services",
  services: "services",
  software: "services",
  contact: "contact"
};

/**
 * Sajt: početna sa svim sekcijama i podstranice sa delom sekcija.
 * HTML se pravi na serveru (pri buildu) sa tekstom na jeziku stranice,
 * pa ga Google vidi ceo; animacije i ponašanje pokreće OnePageEngine.
 */
export default function OnePage({
  locale,
  t,
  page = "home",
  paths
}: {
  locale: Locale;
  t: Dict;
  page?: SeoPage;
  paths: Record<string, string>;
}) {
  const { document } = parseHTML(
    `<!doctype html><html><head></head><body>${SHELL}</body></html>`
  );
  renderContent(document, { [locale]: t }, locale);

  // Podstranica: samo njene sekcije, a prvi naslov postaje glavni (h1).
  if (page !== "home") {
    const keep = SECTIONS[page];
    document.querySelectorAll("section[id]").forEach((sec: any) => {
      if (!keep.includes(sec.id)) sec.remove();
    });
    // redosled sekcija kao u listi (npr. Usluge pre Ekspertize)
    for (let i = 1; i < keep.length; i++) {
      const prev = document.getElementById(keep[i - 1]);
      const cur = document.getElementById(keep[i]);
      if (prev && cur) prev.after(cur);
    }
    const first = document.getElementById(keep[0]);
    const h2 = first?.querySelector("h2");
    if (h2) {
      const h1 = document.createElement("h1");
      for (const { name, value } of [...h2.attributes]) h1.setAttribute(name, value);
      h1.innerHTML = h2.innerHTML;
      h2.replaceWith(h1);
    }
  }

  // Podnožje: i Kontakt kao stranica.
  const procLink = document.querySelector('footer a[href="#process"]');
  if (procLink?.parentElement) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.setAttribute("href", "#contact");
    a.setAttribute("data-i", "nav.contact");
    a.textContent = t.nav?.contact ?? "Contact";
    li.appendChild(a);
    procLink.parentElement.after(li);
  }

  // Meni i podnožje vode na prave adrese stranica; na stranici koja ima
  // tu sekciju klik samo glatko skroluje do nje (data-sec).
  document.querySelectorAll('a[href^="#"]').forEach((a: any) => {
    const id = a.getAttribute("href").slice(1);
    const target = HOME_OF[id];
    if (!target) return;
    const base = localizedPath(locale, target);
    const isTop = id === "hero" || (target !== "home" && SECTIONS[target as Exclude<SeoPage, "home">][0] === id);
    a.setAttribute("href", isTop ? base : `${base}#${id}`);
    a.setAttribute("data-sec", id);
  });

  // Jezički meni vodi na istu stranicu na drugom jeziku.
  document.querySelectorAll("#lang-list a[data-l], #ft-langs a[data-l]").forEach((a: any) => {
    const p = paths[a.getAttribute("data-l")];
    if (p) a.setAttribute("href", p);
  });

  const html = document.body.innerHTML;

  return (
    <>
      <div
        id="op"
        data-page={page}
        data-paths={JSON.stringify(paths)}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <OnePageEngine locale={locale} t={t} />
    </>
  );
}
