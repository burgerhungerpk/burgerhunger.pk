export type TermsSection = {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  definitions?: { term: string; definition: string }[];
  items?: string[];
  subsections?: { title?: string; items: string[] }[];
};

export const termsMeta = {
  title: "Terms & Conditions",
  revisedOn: "04.12.2026",
  intro:
    "Please read these Terms & Conditions carefully before using Burger Hunger digital services. By accessing our website, mobile application, or placing an order for delivery or pickup, you agree to be bound by this Agreement.",
};

export const termsSections: TermsSection[] = [
  {
    id: "defined-terms",
    number: "1",
    title: "Defined Terms",
    definitions: [
      {
        term: "Agreement",
        definition:
          "means these Terms & Conditions governing use of Burger Hunger digital services.",
      },
      {
        term: "Application",
        definition:
          "means the Burger Hunger website, mobile application (iOS and Android), and any related digital channels that enable browsing the menu, placing orders for pickup or delivery, tracking orders, and receiving news or promotions from the Company.",
      },
      {
        term: "User",
        definition:
          "means any individual who accesses or uses the Application, creates an account, or places an Order.",
      },
      {
        term: "Company",
        definition:
          "means Burger Hunger and its operating entities in Pakistan that own and operate Burger Hunger restaurants and digital ordering services.",
      },
      {
        term: "Restaurant",
        definition:
          "means any Burger Hunger store listed in the Store Locator or otherwise made available for pickup or delivery through the Application.",
      },
      {
        term: "Order",
        definition:
          "means a selection of menu items formed by the User through the Application for delivery or pickup from a selected Restaurant.",
      },
      {
        term: "Order Collection Time",
        definition:
          "means the estimated or selected time for pickup at the Restaurant or for delivery to the address provided by the User.",
      },
    ],
  },
  {
    id: "general-provisions",
    number: "2",
    title: "General Provisions",
    items: [
      "This Agreement governs the relationship between the Company and the User who uses the Application to browse, order, pay for, receive, or track Burger Hunger products and services.",
      "Using the Application, a User may form an Order from products offered by the selected Restaurant and pay using one of the payment methods made available in the Application.",
      "The terms of this Agreement constitute a public offer. The Application may only be used on the terms of this Agreement.",
      "Use of the Application constitutes acceptance of this public offer and confirmation of the User's consent to the terms of the Agreement.",
      "This Agreement comes into force when the User first accesses or uses the Application and continues for an indefinite period. The effective version is published on the Burger Hunger website. The Company may amend the Agreement at any time by publishing a revised version. The publication date is the effective date of the new version. The User is responsible for reviewing the Agreement periodically.",
      "By continuing to use the Application after amendments are published, the User agrees to those amendments. This Agreement is governed by the laws of the Islamic Republic of Pakistan. Disputes shall first be attempted to be settled amicably within 30 (thirty) days after a written request for amicable settlement. Matters not covered by this Agreement shall be resolved under the laws of Pakistan.",
      "If the User disagrees with the terms of this Agreement, use of the Application must stop immediately.",
      "By agreeing to these terms, the User confirms legal capacity, the accuracy of registration and order details provided, and full responsibility for the accuracy, completeness, and reliability of such information.",
      "Inquiries, proposals, or claims relating to the Application, Orders, or these terms may be sent to customercare@burgerhunger.pk.",
    ],
  },
  {
    id: "account-eligibility",
    number: "3",
    title: "Account and Eligibility",
    items: [
      "Certain features of the Application, including saved addresses, order history, Rewards, and faster checkout, may require registration with a valid mobile phone number registered in Pakistan.",
      "The User must provide accurate contact details and keep account information up to date.",
      "The User is responsible for safeguarding login credentials, OTP codes, and any device used to access the Application. Actions taken through the User's account or phone number are deemed to be actions of the User unless the User proves otherwise.",
      "The Company may refuse registration, suspend, or terminate an account where fraudulent activity, misuse, duplicate accounts, or breach of this Agreement is suspected.",
      "The Application is intended for personal, non-commercial use only.",
    ],
  },
  {
    id: "orders",
    number: "4",
    title: "Orders, Menu, and Pricing",
    items: [
      "Menu items, descriptions, images, availability, and prices displayed in the Application are subject to change without prior notice and may vary by Restaurant, time of day, or channel (delivery, pickup, or dine-in where applicable).",
      "An Order is confirmed only after the Application displays a confirmation and, where payment is required online, after successful authorization of payment.",
      "The Company may decline, cancel, or modify an Order due to unavailability of items, Restaurant capacity, delivery coverage, suspected fraud, pricing or system errors, force majeure, or operational constraints.",
      "Product images are illustrative. Actual products may vary slightly in appearance. Taste, temperature, and quality depend on timely collection or receipt of the Order.",
      "Promotional offers, deals, and coupons are subject to their own stated conditions, validity periods, and Restaurant participation. The Company may withdraw or change promotions at any time.",
      "Taxes, delivery charges, packaging fees, and any applicable service charges will be shown at checkout where they apply.",
    ],
  },
  {
    id: "payment",
    number: "5",
    title: "Payment",
    items: [
      "The User may pay for an Order online by bank card or other payment providers shown in the Application, or by cash on delivery or at pickup where that option is offered.",
      "Online card payments are processed by licensed payment partners and banks in Pakistan. Card details are transmitted over secure channels. The Company does not store full card numbers on its own systems when payment is handled by the payment partner.",
      "By placing an Order, the User authorizes the Company and its payment partners to charge the selected payment method for the Order total, including applicable taxes and fees.",
      "If payment is declined or fails, the Order may not be processed. The User may retry with another method where available.",
      "The User agrees to provide accurate payment information and is responsible for any unauthorized use of payment methods linked to the User's account unless caused by the Company's proven negligence.",
      "For linked or saved cards (where offered), payments may be made without re-entering full card details after the User is authenticated. The User may update or remove saved payment methods through account settings where available.",
    ],
  },
  {
    id: "delivery-pickup",
    number: "6",
    title: "Delivery and Pickup",
    subsections: [
      {
        title: "Delivery",
        items: [
          "Delivery is available only within the service areas supported by the selected Restaurant at the time of ordering.",
          "Estimated delivery times are indicative only and may change due to order volume, traffic, weather, or other factors beyond the Company's control.",
          "The User must provide a complete and accurate delivery address and reachable phone number. Failed delivery attempts caused by incorrect details, unreachable contact, or absence at the address may result in cancellation without refund of perishable prepared food, at the Company's reasonable discretion.",
          "Risk in the Order passes to the User upon delivery to the stated address or to a person accepting the Order at that address.",
        ],
      },
      {
        title: "Pickup",
        items: [
          "Pickup Orders must be collected from the selected Restaurant. The User should present the order confirmation, order number, or collection code as requested by Restaurant staff.",
          "The Company is not responsible for decline in food quality if the User collects the Order later than the communicated Order Collection Time.",
          "Uncollected Orders may be disposed of after a reasonable waiting period in line with food safety practice. Refund eligibility for uncollected Orders is determined case by case.",
        ],
      },
    ],
  },
  {
    id: "cancellation-refunds",
    number: "7",
    title: "Cancellation and Refunds",
    items: [
      "Because food is prepared fresh, cancellation may only be possible within a limited window after Order confirmation and before preparation or dispatch begins. Exact cut-off times may vary by Restaurant and channel and will be applied as shown in the Application or communicated by customer care.",
      "Where an online card payment is successfully cancelled within the permitted window, refunds are returned to the original payment method subject to the timelines and procedures of the User's card-issuing bank.",
      "If an Order is cancelled by the Company due to unavailability, operational issues, or error, the Company will arrange a refund of amounts paid online, or an alternative resolution where appropriate.",
      "Complaints about missing items, incorrect Orders, or quality concerns should be raised promptly with supporting Order details so customer care can investigate. Remedies may include remake, partial refund, credit, or other goodwill resolution at the Company's discretion.",
      "Abuse of cancellations, refunds, or promotions may result in refusal of future Orders or account restrictions.",
    ],
  },
  {
    id: "user-obligations",
    number: "8",
    title: "Rights and Obligations of the User",
    items: [
      "The User shall use the Application only for lawful, personal, non-commercial purposes and in accordance with this Agreement.",
      "The User shall not spread false, misleading, or confidential information about the Application, Restaurants, or the Company.",
      "The User shall not use bots, scrapers, exploits, or other technical means that interfere with or manipulate the Application, pricing, inventory, Rewards, or promotions.",
      "The User shall not reverse engineer, decompile, copy, redistribute, or create derivative works from the Application except to the extent permitted by applicable law.",
      "The User shall take reasonable steps to secure their device and account and is responsible for activity conducted through them.",
      "The User shall not place Orders intended to harm the Company, staff, riders, or other customers, including fraudulent payment attempts or harassment.",
      "Breach of these obligations may require the User to compensate the Company for proven direct losses arising from that breach.",
    ],
  },
  {
    id: "company-rights",
    number: "9",
    title: "Rights and Obligations of the Company",
    items: [
      "The Company may update, modify, suspend, or discontinue any part of the Application, menu, pricing, delivery coverage, or features at any time.",
      "If the Company detects misuse, fraud, or unfair use of the Application, it may restrict or block access without prior notice.",
      "The Company may terminate this Agreement with a User by blocking further use of the Application where justified under these terms.",
      "The Company may engage third parties (including payment processors, logistics partners, and technology providers) to perform services under this Agreement.",
      "The Company will take commercially reasonable steps to keep the Application available and secure, but does not guarantee uninterrupted or error-free operation.",
    ],
  },
  {
    id: "rewards-promotions",
    number: "10",
    title: "Rewards and Promotions",
    items: [
      "Where Burger Hunger Rewards or promotional campaigns are offered, participation may require a registered account and acceptance of additional program rules displayed in the Application.",
      "Points, vouchers, or rewards (if any) have no cash value, are non-transferable, and may expire as stated in the program terms.",
      "Earning and redemption rates, eligible products, and exclusions (such as taxes, delivery fees, or donations) will be communicated in the Application.",
      "The Company may suspend or cancel Rewards balances or promotional benefits in cases of suspected fraud, duplicate accounts, abuse, or technical error.",
      "Feed the Hunger contributions linked to specific products are applied as described on the Feed the Hunger page and related product communications, and do not alter the food sale contract except as expressly stated.",
    ],
  },
  {
    id: "intellectual-property",
    number: "11",
    title: "Intellectual Property",
    items: [
      "All trademarks, logos, trade names, menu names, designs, text, graphics, software, and other content in the Application are owned by the Company or its licensors and are protected under applicable intellectual property laws.",
      "Nothing in this Agreement grants the User any right to use Burger Hunger branding or content except as needed to use the Application in the ordinary course.",
      "Unauthorized use of the Company's intellectual property is prohibited.",
    ],
  },
  {
    id: "limitation-of-liability",
    number: "12",
    title: "Limitation of Liability",
    items: [
      "The Application and related services are provided on an as-available basis. To the fullest extent permitted by law, the Company does not warrant uninterrupted availability, fitness for a particular purpose, or that the Application will meet every expectation of the User.",
      "The Company is not liable for the performance, security, or connectivity of the User's device or internet service.",
      "The Company is not liable for loss or damage arising from events outside its reasonable control, including strikes, outages, natural events, third-party delivery failures, payment network issues, or actions of the User.",
      "The Company is not liable for taste or quality concerns caused by late collection or delayed acceptance of delivery by the User.",
      "Nothing in this Agreement excludes liability that cannot be excluded under the laws of Pakistan.",
    ],
  },
  {
    id: "personal-data",
    number: "13",
    title: "Personal Data",
    paragraphs: [
      "The Company processes personal data needed to operate accounts, fulfill Orders, improve services, administer promotions and Rewards, and communicate with Users, in line with applicable Pakistani law and the Company's Privacy Policy.",
    ],
    items: [
      "Data typically processed may include name, phone number, email, delivery address, order history, device and usage data, and payment references provided by payment partners.",
      "By using the Application, the User consents to such processing for the purposes described in the Privacy Policy.",
      "The User may request access, correction, or withdrawal of consent where applicable by contacting customercare@burgerhunger.pk. Withdrawal may limit the Company's ability to provide certain services.",
      "Further details are set out in our Privacy Policy.",
    ],
  },
  {
    id: "final-provisions",
    number: "14",
    title: "Final Provisions",
    items: [
      "If any dispute arises in connection with this Agreement, the parties shall first attempt to resolve it through good-faith discussion via customer care channels.",
      "If any provision of this Agreement is held invalid or unenforceable, the remaining provisions continue in full force and effect.",
      "Failure by the Company to enforce any right under this Agreement does not constitute a waiver of that right.",
      "This Agreement, together with the Privacy Policy and any order-specific or promotion-specific terms, forms the entire agreement between the User and the Company regarding use of the Application.",
      "For support, email customercare@burgerhunger.pk or use the Contact Us channels published on the website.",
    ],
  },
];
