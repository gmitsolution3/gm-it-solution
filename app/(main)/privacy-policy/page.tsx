"use client";

import {
  LegalPageShell,
  type LegalSectionItem,
} from "@/components/legal/LegalPageShell";

const privacySections: LegalSectionItem[] = [
  {
    id: "introduction",
    title: "Introduction",
    content: (
      <p className="m-0">
        This Privacy Policy explains how{" "}
        <strong className="font-semibold text-heading">GM IT Solution</strong>{" "}
        (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or
        &ldquo;us&rdquo;) collects, uses, and protects your personal information
        when you use our website and services. By accessing our website or using
        our services, you agree to the practices described in this policy.
      </p>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    content: (
      <div className="space-y-4">
        <p className="m-0">
          We may collect personal information when you interact with our
          website or services.
        </p>

        <div>
          <p className="m-0 mb-2 font-semibold text-heading">
            Information you provide:
          </p>
          <ul className="m-0 list-disc space-y-1.5 pl-5">
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Project details submitted through contact forms</li>
            <li>Newsletter subscription information</li>
          </ul>
        </div>

        <div>
          <p className="m-0 mb-2 font-semibold text-heading">
            Information collected automatically:
          </p>
          <ul className="m-0 list-disc space-y-1.5 pl-5">
            <li>IP address</li>
            <li>Browser type and version</li>
            <li>Pages visited on our website</li>
            <li>Time and date of visits</li>
            <li>Device and operating system information</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: "how-we-use-information",
    title: "How We Use Your Information",
    content: (
      <div>
        <p className="m-0 mb-2">
          We use the collected information for the following purposes:
        </p>
        <ul className="m-0 list-disc space-y-1.5 pl-5">
          <li>To provide and maintain our services</li>
          <li>To respond to inquiries and support requests</li>
          <li>To manage client projects and communication</li>
          <li>To send newsletters or updates (if subscribed)</li>
          <li>To improve website functionality and user experience</li>
          <li>To analyze usage trends and website performance</li>
        </ul>
      </div>
    ),
  },
  {
    id: "sharing-of-information",
    title: "Sharing of Information",
    content: (
      <div className="space-y-3">
        <p className="m-0">
          We do not sell or rent personal data. However, we may share
          information with trusted third parties when necessary to operate our
          services, such as hosting providers, analytics tools, or marketing
          platforms.
        </p>
        <p className="m-0">
          We may also disclose information when required by law or when
          necessary to protect our legal rights.
        </p>
      </div>
    ),
  },
  {
    id: "data-security",
    title: "Data Security",
    content: (
      <p className="m-0">
        We take reasonable measures to protect your personal information from
        unauthorized access, disclosure, or misuse. However, no method of
        internet transmission or electronic storage is completely secure.
      </p>
    ),
  },
  {
    id: "third-party-links",
    title: "Third-Party Links",
    content: (
      <p className="m-0">
        Our website may contain links to third-party websites or services. We
        are not responsible for the privacy practices or content of those
        external websites.
      </p>
    ),
  },
  {
    id: "childrens-privacy",
    title: "Children's Privacy",
    content: (
      <p className="m-0">
        Our services are not directed toward individuals under the age of 13. We
        do not knowingly collect personal information from children.
      </p>
    ),
  },
  {
    id: "updates-to-policy",
    title: "Updates to This Policy",
    content: (
      <p className="m-0">
        We may update this Privacy Policy from time to time. Changes will be
        posted on this page with an updated revision date.
      </p>
    ),
  },
];

export default function PrivacyAndPolicyPage() {
  return (
    <LegalPageShell
      eyebrow="Legal & Compliance"
      titlePrefix="Privacy"
      titleHighlight="Policy"
      lastUpdated="March 2026"
      summary="How GM IT Solution collects, handles, and protects your personal information across our website and client engagements."
      companionLabel="Read Terms & Conditions"
      companionHref="/terms-and-condition"
      sections={privacySections}
    />
  );
}
