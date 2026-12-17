"use client";

import {
  LegalPageShell,
  type LegalSectionItem,
} from "@/components/legal/LegalPageShell";

const termsSections: LegalSectionItem[] = [
  {
    id: "introduction",
    title: "Introduction",
    content: (
      <p className="m-0">
        These Terms and Conditions govern your use of the website and services
        provided by{" "}
        <strong className="font-semibold text-heading">GM IT Solution</strong>.
        By accessing our website or using our services, you agree to comply with
        these terms. If you do not agree, please do not use our services.
      </p>
    ),
  },
  {
    id: "services",
    title: "Services",
    content: (
      <p className="m-0">
        GM IT Solution provides digital services including web development,
        mobile application development, UI/UX design, digital marketing, and
        business automation solutions. All services are delivered digitally
        unless otherwise specified.
      </p>
    ),
  },
  {
    id: "project-agreements",
    title: "Project Agreements",
    content: (
      <p className="m-0">
        Before starting any project, the scope of work, pricing, and timeline
        will be agreed upon between GM IT Solution and the client. Clients are
        responsible for providing required content, information, and approvals
        necessary for project completion.
      </p>
    ),
  },
  {
    id: "payments",
    title: "Payments",
    content: (
      <p className="m-0">
        Payments must be made according to the agreed quotation or invoice. Some
        services may require advance payment or a deposit before work begins. All
        prices may exclude applicable taxes unless otherwise stated.
      </p>
    ),
  },
  {
    id: "refund-policy",
    title: "Refund Policy",
    content: (
      <p className="m-0">
        Due to the nature of digital services, refunds are generally not
        available once work has started. If a project is canceled, payment for
        completed work may still be required.
      </p>
    ),
  },
  {
    id: "revisions",
    title: "Revisions",
    content: (
      <p className="m-0">
        Clients may request revisions depending on the service package or
        project agreement. Additional revisions outside the agreed scope may
        incur extra charges.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    content: (
      <p className="m-0">
        Upon full payment, clients receive rights to use the final deliverables.
        GM IT Solution may display completed work in portfolios, case studies,
        or promotional materials.
      </p>
    ),
  },
  {
    id: "newsletter-subscription",
    title: "Newsletter Subscription",
    content: (
      <p className="m-0">
        If you subscribe to our newsletter, you agree to receive updates,
        insights, and promotional communications from GM IT Solution. You may
        unsubscribe at any time through the link provided in the email.
      </p>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    content: (
      <p className="m-0">
        GM IT Solution is not responsible for indirect or consequential damages
        such as loss of data, business interruption, or loss of profits
        resulting from the use of our services or website.
      </p>
    ),
  },
  {
    id: "changes-to-terms",
    title: "Changes to Terms",
    content: (
      <p className="m-0">
        We may update these Terms and Conditions from time to time. Updated
        versions will be published on this page and continued use of our
        services indicates acceptance of the updated terms.
      </p>
    ),
  },
];

export default function TermsAndConditions() {
  return (
    <LegalPageShell
      eyebrow="Legal & Compliance"
      titlePrefix="Terms &"
      titleHighlight="Conditions"
      lastUpdated="March 2026"
      summary="The agreement governing use of GM IT Solution's website, engineering services, deliverables, and client engagements."
      companionLabel="Read Privacy Policy"
      companionHref="/privacy-policy"
      sections={termsSections}
    />
  );
}
