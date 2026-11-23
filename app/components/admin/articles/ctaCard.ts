import { Node } from "@tiptap/core";
import type { DOMOutputSpec } from "@tiptap/pm/model";

export interface CtaAttrs {
  src: string;
  alt: string;
  title: string;
  text: string;
  label: string;
  href: string;
}

/** A call-to-action card: optional picture, headline, short text and one button. */
export const CtaCard = Node.create({
  name: "ctaCard",
  group: "block",
  atom: true,
  selectable: true,
  draggable: true,

  addAttributes() {
    return {
      src: { default: "" },
      alt: { default: "" },
      title: { default: "" },
      text: { default: "" },
      label: { default: "Read more" },
      href: { default: "" },
    };
  },

  parseHTML() {
    return [
      {
        tag: "aside[data-cta]",
        getAttrs: (element) => {
          const root = element as HTMLElement;
          const img = root.querySelector("img");
          const link = root.querySelector("a");
          return {
            src: img?.getAttribute("src") ?? "",
            alt: img?.getAttribute("alt") ?? "",
            title: root.querySelector(".cta-card__title")?.textContent ?? "",
            text: root.querySelector(".cta-card__text")?.textContent ?? "",
            label: link?.textContent ?? "",
            href: link?.getAttribute("href") ?? "",
          };
        },
      },
    ];
  },

  renderHTML({ node }) {
    const { src, alt, title, text, label, href } = node.attrs as CtaAttrs;
    const external = /^https?:/i.test(href);

    const button: DOMOutputSpec = [
      "a",
      {
        class: "cta-card__button",
        href,
        ...(external ? { target: "_blank", rel: "sponsored noopener noreferrer" } : {}),
      },
      label,
    ];

    const body: DOMOutputSpec = [
      "div",
      { class: "cta-card__body" },
      ["p", { class: "cta-card__title" }, title],
      ...(text ? [["p", { class: "cta-card__text" }, text] as DOMOutputSpec] : []),
      button,
    ];

    const children: DOMOutputSpec[] = [];
    if (src) {
      children.push([
        "div",
        { class: "cta-card__media" },
        ["img", { src, alt: alt || title, loading: "lazy" }],
      ]);
    }
    children.push(body);

    return [
      "aside",
      { class: src ? "cta-card cta-card--image" : "cta-card", "data-cta": "true" },
      ...children,
    ];
  },
});