export interface LegalSection {
  id: string;
  title: string;
  items: string[];
}

export interface LegalPageContent {
  badge: string;
  title: string;
  subtitle: string;
  copyright: string;
  crossLinkLabel: string;
  crossLinkHref: string;
  sections: LegalSection[];
}

export const TERMS_PAGE_CONTENT: LegalPageContent = {
  badge: "Legal",
  title: "Terms & Conditions",
  subtitle:
    "Last updated: June 2026 · Please read these terms carefully before using our services.",
  copyright: "© 2026 MindLyft AI. All rights reserved.",
  crossLinkLabel: "Read Privacy Policy",
  crossLinkHref: "/privacy",
  sections: [
    {
      id: "acceptance",
      title: "Acceptance of Terms",
      items: [
        "By accessing or using the MindLyft AI platform, website, or any of our services, you agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use our services.",
        "We reserve the right to update these terms at any time. Continued use of our platform after changes constitutes acceptance of the revised terms.",
      ],
    },
    {
      id: "services",
      title: "Use of Services",
      items: [
        "You must be at least 18 years of age to use our services, or have the consent of a parent or legal guardian.",
        "You agree to use MindLyft AI services only for lawful purposes and in a manner that does not infringe the rights of others.",
        "You are responsible for maintaining the confidentiality of your account credentials and for all activity under your account.",
        "Sharing, reselling, or distributing course content without explicit written permission from MindLyft AI is strictly prohibited.",
      ],
    },
    {
      id: "ip",
      title: "Intellectual Property",
      items: [
        "All content on the MindLyft AI platform — including courses, videos, text, graphics, and software — is the intellectual property of MindLyft AI or its content partners.",
        "You may not copy, reproduce, distribute, or create derivative works from our content without prior written consent.",
        "Course materials purchased are licensed for personal, non-commercial use only.",
      ],
    },
    {
      id: "refunds",
      title: "Payments & Refunds",
      items: [
        "All payments are processed securely. Prices are listed in Indian Rupees (INR) and are subject to change without prior notice.",
        "Refund requests must be submitted within 7 days of purchase. Refunds are evaluated on a case-by-case basis and are not guaranteed.",
        "IIT programs and workshop registrations may have separate refund policies as communicated at the time of enrollment.",
      ],
    },
    {
      id: "liability",
      title: "Limitation of Liability",
      items: [
        "MindLyft AI provides its platform and content 'as is' without warranties of any kind, express or implied.",
        "We are not liable for any indirect, incidental, or consequential damages arising from your use of our services.",
        "MindLyft AI does not guarantee job placement, salary outcomes, or specific learning results from any course or program.",
      ],
    },
    {
      id: "contact",
      title: "Contact Us",
      items: [
        "If you have any questions regarding these Terms & Conditions, please contact us at legal@mindlyftai.com or visit our Contact page.",
        "For grievances, you may write to us at our registered address: 2nd Floor, ABC Tiara, opposite Akurdi Railway Station Road, Pradhikaran, Nigdi, Pimpri-Chinchwad, Maharashtra 411035.",
      ],
    },
  ],
};

export const PRIVACY_PAGE_CONTENT: LegalPageContent = {
  badge: "Legal",
  title: "Privacy Policy",
  subtitle:
    "Last updated: June 2026 · Learn how we collect, use, and protect your information.",
  copyright: "© 2026 MindLyft AI. All rights reserved.",
  crossLinkLabel: "Read Terms & Conditions",
  crossLinkHref: "/terms",
  sections: [
    {
      id: "overview",
      title: "Overview",
      items: [
        'This Privacy Policy governs how MindLyft AI ("We") collects, uses, maintains, and discloses information of users ("Learners", "You") of the mindlyftai.graphy.com platform.',
        "By accessing the Platform, providing your Personal Information, or otherwise signalling your agreement when presented, you consent to the collection, use, and disclosure of information as described in this Policy and our Terms of Use.",
        '"Personal Information" means information that identifies a Learner — such as name, identification number, email address, age, date of birth, gender, location, photograph, and/or phone number — provided at registration or any time thereafter.',
        '"Sensitive Personal Information" includes passwords and financial data, health data, official identifiers (such as biometric data, Aadhaar, social security number, driver\'s licence, or passport), information about sexual life or identity, race, ethnicity, political or religious belief, and other data classified as sensitive under applicable Data Protection Laws (India\'s IT Rules 2011, the DPDP Act 2023, GDPR, and CCPA).',
      ],
    },
    {
      id: "information-we-collect",
      title: "Information We Collect",
      items: [
        "We do not ask you for Personal Information unless it is truly needed — for example, when registering for Content on the Platform — and we do not share it except to comply with applicable law, develop our products and services, or protect our rights.",
        "Personal Identifiable Information: name and email address, submitted voluntarily by you. You may decline to provide this, though it may limit your access to certain services or products on the Platform.",
        "When you submit a website enquiry or request counselling or course information, we collect the details you provide (such as your name, email, phone number, subject, and message) so our team can respond. The enquiry record may also include the form and page submitted, referring page, browser user agent, and IP address for context and abuse prevention.",
        "Non-Personal Identifiable Information: browser name, language preference, referring site, date and time of requests, operating system, and internet service provider. In the event of an app error, we may also collect Log Data (IP address, device name, OS version, app configuration, time and date of use) through third-party tools.",
        "Cookies: This Service does not use cookies directly, but the app may use third-party code and libraries that use cookies to collect information and improve their services. You may disable cookies in your browser, though some parts of the Platform may not function properly as a result.",
      ],
    },
    {
      id: "how-we-use",
      title: "How We Use and Share Your Information",
      items: [
        "To provide access to the Platform and its services/products — including customer service, fulfilling purchases, verifying users, and resolving issues.",
        "To conduct KYC verification where required by applicable law or SEBI regulations.",
        "To improve the Platform and maintain safety, including preventing, detecting, and investigating fraud, misuse, or threats to our users, network, or rights.",
        "To communicate with you or market our services/products, including responding to inquiries. You may unsubscribe from future communications at any time by writing to us.",
        "Website enquiries are stored in our access-controlled MindLyft AI admin system so authorized staff can review and respond to them. We use request metadata, including IP addresses, to limit abuse and investigate suspicious submissions.",
        "We may share information with third-party service providers who help facilitate, operate, analyse, or support the Service on our behalf — they are contractually obligated not to use it for any other purpose.",
        "We do not sell, trade, or otherwise exploit your personally identifiable information. We may share aggregated, de-identified demographic data with business partners and trusted affiliates.",
      ],
    },
    {
      id: "your-choices",
      title: "Your Choices",
      items: [
        "Limit the information you provide: you can choose what to share, and update or delete it at any time — though missing information may limit access to certain Platform features.",
        "Limit the communications you receive: you can choose what communications to receive from us, except those required for legal or security purposes.",
        "Reject cookies: you can change your browser settings to reject or remove cookies, though some services on the Platform may not function properly as a result.",
      ],
    },
    {
      id: "your-rights",
      title: "Your Rights",
      items: [
        "Right to Confirmation and Access to your Personal Information held by us, along with supporting information.",
        "Right to Correction — you may ask us to rectify inaccurate, incomplete, or outdated Personal Information.",
        "Right to Nominate another person to act on your behalf and exercise your rights in the event of your death or incapacity.",
        "Right to Erasure of your Personal Information from the Platform, which may result in permanent deletion of your account.",
        "You may exercise these rights using the options provided within the Platform upon login, or by writing to us at the Grievances contact below. We may request additional information to verify your identity.",
      ],
    },
    {
      id: "protection",
      title: "Protection of Your Information",
      items: [
        "We take reasonable measures to protect against unauthorized access, use, alteration, or destruction of your Personal Information.",
        "Disclosure is limited to employees, contractors, and affiliated organizations who need the information to provide our services and have agreed not to disclose it to others, or in response to a court order or governmental request.",
        "We may also disclose information where necessary to comply with applicable laws and regulations, protect the rights, property, or safety of a third party, our users, or ourselves, or to investigate fraud and misuse. Where legally permitted, we will attempt to give you prior notice before such disclosure.",
      ],
    },
    {
      id: "third-party-websites",
      title: "Third-Party Websites",
      items: [
        "The Platform may contain links to websites and services of our partners, suppliers, advertisers, sponsors, and licensors. These sites are not controlled by us, and we are not responsible for their content or privacy practices. Browsing such sites is subject to their own terms and policies.",
      ],
    },
    {
      id: "cross-border-transfer",
      title: "Cross-Border Data Transfer",
      items: [
        "Your information, including Personal Information, is stored, processed, and transferred on Amazon Web Services (AWS) servers located in India, and may also be transferred to servers in other countries depending on our affiliates and service providers.",
        "These countries may have different privacy laws. If you access the Platform from outside India — including the USA, EU, EEA, or UK — you consent to the transfer of your information to India and other countries outside your country of residence.",
      ],
    },
    {
      id: "data-retention",
      title: "Data Retention",
      items: [
        "We retain your information for as long as required to fulfil the purposes described in this Policy, including legal obligations and business compliance.",
        "Website enquiry records are retained only as long as needed for follow-up, business records, legal obligations, and abuse prevention. Authorized administrators may delete enquiry records from the admin system, subject to those obligations.",
        "We may not be able to delete publicly shared content (such as comments or feedback), but we will anonymize your Personal Information so you can no longer be identified in association with it.",
      ],
    },
    {
      id: "modifications",
      title: "Modifications to This Policy",
      items: [
        "We may modify, revise, or change this Policy from time to time. When we do, we will revise the updated date at the top of this page. We encourage you to check this page frequently — unless stated otherwise, our current Policy applies to all information we hold about you.",
      ],
    },
    {
      id: "grievances",
      title: "Grievances",
      items: [
        "If you have any questions about this Policy, wish to exercise your rights, or have concerns or grievances about your privacy, please write to us with a thorough description at office@mindlyftal.com.",
      ],
    },
    {
      id: "indian-residents",
      title: "Additional Rights for Indian Residents",
      items: [
        "If you are located in India, you may have the following rights under the Personal Data Protection Bill (PDPB) once it becomes legislation: Right to Confirmation and Access, Right to Correction, Right to Grievance Redressal, Right to be Forgotten, and Right to Erasure.",
        "You may exercise these rights using the options provided within the Platform upon login, or by writing to us at the Grievances contact above.",
      ],
    },
    {
      id: "gdpr-residents",
      title: "Additional Rights for UK / EU / EEA Residents",
      items: [
        "If you are located in the United Kingdom, a European Union country, or the European Economic Area, you have the following rights under the UK and EU General Data Protection Regulation (GDPR): Right to Access your Personal Information, Right to Rectification, Right to Erasure, Right to Object to Processing, Right to Restrict Processing, and Right to Data Portability.",
        "You also have the right to lodge a complaint with the relevant supervisory authority (see edpb.europa.eu/about-edpb/board/members_en) or seek a remedy through the courts, and the right not to be subject to a decision based solely on automated processing, including profiling, that produces legal or similarly significant effects.",
      ],
    },
    {
      id: "ccpa-residents",
      title: "Additional Rights for California Residents (CCPA)",
      items: [
        "If you are a California resident, you have the right to know what Personal Information we collect, access it, opt in or out of marketing and analytics activities, receive equal service without discrimination, and request deletion of your Personal Information.",
        'We collect categories of Personal Information including identifiers, California Customer Records-type data, internet or network activity, geolocation data, audio/visual information, and inferences, used as described in "How We Use and Share Your Information" above.',
        "We have not sold Personal Information in the preceding 12 months, but have disclosed relevant categories to service providers, affiliates, and advisors for business purposes.",
        "To submit a Request to Know or Request to Delete, email us at the Grievances contact above. We are required by law to verify your identity before fulfilling a request, and authorized agents may submit requests on your behalf with appropriate authorization. You will not receive discriminatory treatment for exercising your CCPA rights.",
      ],
    },
  ],
};
