export type PrivacySection = {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
  subsections?: { title: string; items: string[] }[];
};

export const privacyMeta = {
  title: "Privacy Policy",
  revisedOn: "04.12.2026",
  intro:
    "Burger Hunger respects your privacy. This Privacy Policy explains what personal data we process, why we process it, how we protect it, and the choices available to you. By using our website, mobile application, or related services, you acknowledge this Policy and, where required, consent to the processing described below.",
};

export const privacySections: PrivacySection[] = [
  {
    id: "who-we-are",
    number: "1",
    title: "Who We Are",
    paragraphs: [
      "In this Policy, \"Company\", \"we\", \"us\", and \"our\" mean Burger Hunger and its operating entities in Pakistan that provide restaurants, delivery, pickup, and digital ordering services.",
      "Questions about this Policy or your personal data can be sent to customercare@burgerhunger.pk.",
    ],
  },
  {
    id: "scope",
    number: "2",
    title: "Scope",
    items: [
      "This Policy applies to personal data processed through the Burger Hunger website, mobile application, customer care channels, in-restaurant digital touchpoints where linked to our systems, and related services (together, the \"Services\").",
      "It covers Users who browse, register, place Orders for delivery or pickup, join Rewards or promotions, contact customer care, or otherwise interact with the Services.",
      "This Policy should be read together with our Terms & Conditions. If you do not agree with this Policy, please do not use the Services.",
    ],
  },
  {
    id: "data-we-collect",
    number: "3",
    title: "Personal Data We Collect",
    paragraphs: [
      "We collect personal data that you provide, data generated when you use the Services, and data from trusted partners where needed to fulfill Orders or operate payments.",
    ],
    subsections: [
      {
        title: "Information you provide",
        items: [
          "Identity and contact details such as name, mobile phone number, email address, and delivery addresses.",
          "Account details created during registration or login, including preferences you save.",
          "Order details such as items selected, special instructions, Restaurant choice, and Order history.",
          "Communications with customer care, including complaints, feedback, and survey responses.",
          "Marketing preferences and participation in Rewards, promotions, or Feed the Hunger related communications where applicable.",
        ],
      },
      {
        title: "Information collected automatically",
        items: [
          "Device and technical data such as device type, operating system, app version, browser type, IP address, language settings, and approximate location derived from network or device settings where permitted.",
          "Usage data such as pages viewed, features used, session timing, referral source, and crash or performance logs.",
          "Cookies, pixels, and similar technologies that help the Services function, remember preferences, measure performance, and support analytics or marketing where enabled.",
        ],
      },
      {
        title: "Payment-related information",
        items: [
          "When you pay online, payment is processed by licensed payment partners and banks. We may receive payment status, transaction references, and limited card identifiers needed for receipts, refunds, and fraud prevention.",
          "Full card numbers are handled by the payment partner under their security controls. We do not store full card PAN data on Burger Hunger systems when payment is completed through those partners.",
        ],
      },
    ],
  },
  {
    id: "how-we-use",
    number: "4",
    title: "How We Use Personal Data",
    items: [
      "Create and manage your account, authenticate you, and keep your profile up to date.",
      "Take, prepare, deliver, or make available Orders, and provide Order tracking and status updates.",
      "Process payments, refunds, cancellations, and related customer support.",
      "Operate Rewards, deals, coupons, and promotional campaigns you choose to join.",
      "Send service messages about Orders, account security, policy updates, and important service changes.",
      "Send marketing messages (SMS, email, push, or in-app) about offers, new products, and events where you have consented or where permitted by applicable law. You may opt out of marketing at any time.",
      "Improve menu offerings, Restaurant operations, delivery coverage, app performance, and customer experience through analytics and research.",
      "Detect, prevent, and investigate fraud, abuse, security incidents, and violations of our Terms.",
      "Comply with legal obligations and respond to lawful requests from authorities where required under Pakistani law.",
    ],
  },
  {
    id: "consent-accuracy",
    number: "5",
    title: "Consent and Accuracy",
    items: [
      "Users provide personal data of their own free will in order to use the Services.",
      "By registering, placing an Order, submitting forms, or otherwise using features that require personal data, you consent to processing on the terms of this Policy.",
      "You confirm that data you submit is accurate and that any phone number you provide is registered to you in accordance with applicable Pakistani requirements.",
      "We rely on you to keep your details current. Incomplete or inaccurate data may affect our ability to fulfill Orders or support you.",
      "Consent remains in effect until withdrawn, except where we must retain or process data for legal, security, or Order-completion reasons.",
    ],
  },
  {
    id: "sharing",
    number: "6",
    title: "Sharing and Processors",
    paragraphs: [
      "We do not sell your personal data. We share data only as needed to run the Services or as required by law.",
    ],
    items: [
      "Restaurant and kitchen operations teams involved in preparing and handing over your Order.",
      "Delivery partners and riders who need address and contact details to complete delivery.",
      "Payment processors, banks, and fraud-prevention providers that enable card and digital payments.",
      "Technology, hosting, analytics, messaging, and customer-support vendors that process data on our instructions.",
      "Professional advisers and auditors under confidentiality obligations.",
      "Public authorities when disclosure is required by applicable law, court order, or legitimate legal process.",
      "A successor entity in connection with a merger, acquisition, or restructuring, subject to appropriate safeguards.",
    ],
  },
  {
    id: "cookies",
    number: "7",
    title: "Cookies and Similar Technologies",
    items: [
      "We and our partners use cookies and similar tools to operate the website and app, keep you signed in, remember preferences, understand traffic, and measure campaign performance.",
      "Essential cookies are required for core functions such as checkout and security.",
      "Analytics and marketing cookies help us improve the Services and show more relevant offers where enabled.",
      "You can control cookies through your browser or device settings. Blocking some cookies may limit features of the Services.",
      "By continuing to use the Services with cookies enabled, you consent to our use of cookies as described in this Policy.",
    ],
  },
  {
    id: "marketing",
    number: "8",
    title: "Marketing Communications",
    items: [
      "With your consent or as otherwise allowed by law, we may send promotional messages about deals, new menu items, Rewards, and brand campaigns.",
      "You may unsubscribe from marketing emails using the link in the message, disable push notifications in device settings, or request SMS opt-out by contacting customercare@burgerhunger.pk.",
      "Opting out of marketing does not stop transactional messages needed for Orders, security, or account administration.",
    ],
  },
  {
    id: "retention",
    number: "9",
    title: "Data Retention",
    items: [
      "We retain personal data only as long as needed for the purposes described in this Policy, including Order fulfillment, customer support, Rewards administration, dispute handling, security, and legal compliance.",
      "When data is no longer required, we delete it or anonymize it in line with our retention practices and applicable law.",
      "Backup copies and legal hold records may persist for a limited additional period before secure deletion.",
    ],
  },
  {
    id: "security",
    number: "10",
    title: "Security",
    items: [
      "We apply organizational and technical measures designed to protect personal data against unauthorized access, loss, misuse, alteration, or destruction.",
      "Measures may include access controls, encryption in transit where appropriate, monitoring, and vendor due diligence.",
      "No method of transmission or storage on the internet is completely secure. We cannot guarantee absolute security against every unauthorized attempt by third parties.",
      "You are responsible for protecting your device, passwords, OTP codes, and account access. We are not responsible for unauthorized access that results from your device being compromised.",
    ],
  },
  {
    id: "your-rights",
    number: "11",
    title: "Your Rights",
    paragraphs: [
      "Subject to applicable law in the Islamic Republic of Pakistan, you may request to access or update your personal data, or withdraw consent to processing where consent is the basis for that processing.",
    ],
    items: [
      "To submit a request, email customercare@burgerhunger.pk and include the phone number, email, or account identifier used at sign-up so we can verify your identity.",
      "If we cannot verify the request, we may be unable to locate or change the relevant records and may continue processing as permitted.",
      "Withdrawing consent or deleting an account may limit or end your ability to use certain Services.",
      "We will respond to verified requests within a reasonable time consistent with operational and legal requirements.",
    ],
  },
  {
    id: "children",
    number: "12",
    title: "Children",
    paragraphs: [
      "The Services are intended for users who have legal capacity to enter contracts under Pakistani law. We do not knowingly collect personal data from children for account registration or online ordering. If you believe a child has provided personal data to us, contact customercare@burgerhunger.pk so we can take appropriate action.",
    ],
  },
  {
    id: "cross-border",
    number: "13",
    title: "Cross-Border Processing",
    paragraphs: [
      "Some service providers that support hosting, analytics, messaging, payments, or technical operations may process data outside Pakistan. Where cross-border processing occurs, we take steps appropriate to the engagement so that data continues to be handled consistently with this Policy and applicable requirements.",
    ],
  },
  {
    id: "changes",
    number: "14",
    title: "Changes to This Policy",
    items: [
      "We may update this Privacy Policy from time to time. The revised version will be published on our website with an updated revision date.",
      "Material changes take effect on publication unless a later date is stated. Continued use of the Services after the effective date means you accept the updated Policy.",
      "We encourage you to review this page periodically.",
    ],
  },
  {
    id: "contact",
    number: "15",
    title: "Contact Us",
    paragraphs: [
      "For privacy questions, data access or correction requests, marketing opt-outs, or complaints about personal data handling, contact Burger Hunger customer care at customercare@burgerhunger.pk.",
      "This Policy is governed by the laws of the Islamic Republic of Pakistan.",
    ],
  },
];
