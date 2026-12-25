import type { PageDoc } from "./types";

/**
 * Pages the site always needs, built in code so they exist before anyone writes them in the
 * admin. A published page with the same slug in the admin replaces the version here.
 */

const TERMS_HTML = `
<p>These Terms of Use apply to pikoura.com (the “Site”), operated by Hamfilfy LLC (“Pikoura,” “we,” “us” or “our”). By using the Site you agree to these terms. If you don’t agree, please don’t use the Site.</p>

<h2>1. What the Site is</h2>
<p>Pikoura publishes independent reviews, comparisons, guides and free tools about products and services. Everything on the Site is general information for adults in the United States and Canada. It is not a store: we don’t sell, prescribe or ship any product.</p>

<h2>2. Not medical, financial or professional advice</h2>
<p>Health articles, calculators and other content are for education only. They are not a diagnosis, treatment plan or substitute for advice from a doctor, pharmacist or other qualified professional. Prescription medicines are available only through a licensed clinician. Always talk to a professional before starting, stopping or changing any treatment, and call your local emergency number in an emergency.</p>

<h2>3. Accuracy</h2>
<p>We work to keep content accurate and up to date, and we correct mistakes under our <a href="/corrections-policy">Corrections policy</a>. Prices, availability, features and company policies change, so check the seller’s own site before you buy. We don’t guarantee that any information is complete, current or error-free.</p>

<h2>4. Affiliate links and advertising</h2>
<p>Some links on the Site are affiliate links: if you buy through one, we may earn a commission at no extra cost to you. The Site may also show advertising, including ads served by Google and its partners. Commercial relationships do not decide our ratings or verdicts. See our <a href="/affiliate-disclosure">Affiliate disclosure</a> and <a href="/editorial-policy">Editorial policy</a> for details.</p>

<h2>5. Third-party sites</h2>
<p>Links to other websites are provided for convenience. We don’t control those sites and aren’t responsible for their content, products, services or privacy practices. Any purchase you make is between you and that seller, under their terms.</p>

<h2>6. Using the Site</h2>
<p>You may read, share links to and print pages for your own personal, non-commercial use. You agree not to:</p>
<ul>
<li>copy, republish or sell Site content in bulk, or present it as your own;</li>
<li>scrape or crawl the Site in a way that harms its performance, other than through standard search engines;</li>
<li>interfere with the Site’s security, ads or normal operation, including generating invalid ad clicks or impressions;</li>
<li>use the Site for anything unlawful.</li>
</ul>

<h2>7. Content ownership</h2>
<p>Text, graphics, tools and the design of the Site belong to Pikoura or its licensors and are protected by copyright and trademark law. Product names, logos and brands belong to their owners and are used only to identify the products we write about.</p>

<h2>8. Things you send us</h2>
<p>If you email us or send feedback, you let us use it to improve the Site and reply to you. Please don’t send confidential or medical information. How we handle personal information is explained in our <a href="/privacy">Privacy policy</a>.</p>

<h2>9. Disclaimer</h2>
<p>The Site is provided “as is” and “as available.” To the fullest extent allowed by law, we disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose and non-infringement.</p>

<h2>10. Limitation of liability</h2>
<p>To the fullest extent allowed by law, Pikoura and Hamfilfy LLC are not liable for any indirect, incidental, special or consequential damages, or for any loss arising from your use of the Site, information on it, or products and services from third parties linked from it.</p>

<h2>11. Changes</h2>
<p>We may update these terms from time to time. The date at the top of this page shows when they last changed. Continuing to use the Site after a change means you accept the updated terms.</p>

<h2>12. Governing law</h2>
<p>These terms are governed by the laws of the State of Texas, United States, without regard to its conflict-of-law rules.</p>

<h2>13. Contact</h2>
<p>Questions about these terms: <a href="mailto:hamplifymarketing@gmail.com">hamplifymarketing@gmail.com</a><br>Hamfilfy LLC<br>5900 Balcones Drive #17766, Austin, TX 78731, United States</p>
`.trim();

const DEC_25_2026 = Date.UTC(2026, 11, 25);

export const DEFAULT_PAGES: Record<string, PageDoc> = {
  terms: {
    slug: "terms",
    title: "Terms of use",
    status: "published",
    description:
      "The terms for using Pikoura: what the site is, how affiliate links and ads work, and the limits of our health information.",
    bodyHtml: TERMS_HTML,
    createdAt: DEC_25_2026,
    updatedAt: DEC_25_2026,
    publishedAt: DEC_25_2026,
  },
};

/** The footer link for a page that must always be reachable. */
export const REQUIRED_FOOTER_LINKS = [{ label: "Terms", href: "/terms", after: "/privacy" }];
