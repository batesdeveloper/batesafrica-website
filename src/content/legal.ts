/**
 * DRAFT legal text for Bates. Written as a starting point for counsel; NOT reviewed by a lawyer.
 * Bates' lawyer must review, complete the [ ] placeholders and approve before public launch.
 * Keep the wording plain. Do not use em dashes in visible copy.
 */
import { site } from "./site";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDoc {
  title: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
}

const company = site.company;
const email = site.supportEmail;

export const legal: Record<"terms" | "privacy" | "risk", LegalDoc> = {
  terms: {
    title: "Terms and conditions",
    summary: "The agreement between you and Bates when you use the Bates website and app.",
    updated: "[DATE]",
    sections: [
      {
        heading: "Who we are",
        paragraphs: [
          `Bates is operated by ${company}, a company registered in Nigeria (${site.companyDetails}). In these terms, "Bates", "we" and "us" mean ${company}. "You" means the person using Bates.`,
          "By creating an account or using Bates, you agree to these terms. If you do not agree, do not use Bates.",
        ],
      },
      {
        heading: "Who can use Bates",
        paragraphs: [
          "You must be at least 18 years old, live in Nigeria, and be able to enter a binding contract.",
          "You may hold only one account. The account, the bank accounts you withdraw to, and any cards you trade must be your own.",
        ],
      },
      {
        heading: "Your account and identity checks",
        paragraphs: [
          "We must verify your identity before you can trade above certain limits. We may ask for your BVN or NIN, a selfie and other information, and we may use trusted verification providers to check it.",
          "Keep your PIN, password and one-time codes secret. You are responsible for activity on your account unless you told us promptly that it was compromised. Bates staff will never ask for your PIN, password or one-time code.",
        ],
      },
      {
        heading: "Selling gift cards",
        paragraphs: [
          "When you submit a gift card, you confirm that it is legally yours, unused, and obtained lawfully. You must choose the correct brand, country and value.",
          "Before you confirm, the app shows the rate, any fee and the amount you will receive. That quote is valid for the time shown. If it expires, you will get a new quote before you continue.",
          "We pay you only after the card has been checked and confirmed as valid. If a card is invalid, already redeemed, the wrong country or the wrong value, the trade will be declined or re-quoted, and we will tell you why.",
          "If a card is later found to have been stolen or obtained by fraud, we may reverse the payout, freeze the funds and report the matter to the authorities.",
        ],
      },
      {
        heading: "Buying gift cards",
        paragraphs: [
          "You pay for a gift card from your Bates wallet at the price shown before you confirm. Your funds are held while the order is fulfilled. If we cannot fulfil the order, the held funds are released back to your wallet.",
          "Once a gift card code has been delivered to you, it is your responsibility. Codes generally cannot be refunded once revealed. Each card is also subject to its issuer's own terms.",
        ],
      },
      {
        heading: "USDT",
        paragraphs: [
          "USDT services are offered only where and when Bates is permitted to offer them. Additional terms may apply when they launch.",
          "You must send USDT only on the network shown for your deposit address. USDT sent on the wrong network, to the wrong address or below the minimum may be lost and may not be recoverable.",
        ],
      },
      {
        heading: "Your wallet, deposits and withdrawals",
        paragraphs: [
          "Your wallet shows the Naira you hold with Bates. Withdrawals go only to a Nigerian bank account in your own name. New bank accounts may be checked before first use.",
          "Limits apply to trades, deposits and withdrawals, depending on your verification level. We may hold or delay a transaction to complete security or compliance checks.",
          "If we credit your wallet by mistake, we may correct it. We will tell you when we do.",
        ],
      },
      {
        heading: "Fees",
        paragraphs: [
          "Any fee is shown before you confirm a trade, deposit or withdrawal. We will not charge a fee you were not shown.",
        ],
      },
      {
        heading: "Things you must not do",
        paragraphs: [
          "Do not use Bates for fraud, money laundering, terrorist financing or any other unlawful purpose; to trade stolen or fraudulently obtained cards; to open accounts for other people or with someone else's identity; or to interfere with, scrape or attack our systems.",
        ],
      },
      {
        heading: "Suspending or closing accounts",
        paragraphs: [
          "We may suspend or close your account if you break these terms, if we are required to by law, or if we reasonably suspect fraud. Where the law allows, we will tell you why. You can close your account at any time after any open trades are complete and your balance is withdrawn.",
        ],
      },
      {
        heading: "Our responsibility to you",
        paragraphs: [
          "We will provide Bates with reasonable care and skill. We are not responsible for losses caused by events outside our reasonable control, by a card issuer, by a blockchain network, or by you not following these terms. Nothing in these terms limits liability that cannot be limited under Nigerian law, including under the Federal Competition and Consumer Protection Act.",
        ],
      },
      {
        heading: "Complaints and disputes",
        paragraphs: [
          `If something goes wrong, contact support from the trade in the app or email ${email}. We aim to respond within [X] business days. If you are not satisfied, you may refer the matter to the relevant regulator or the courts.`,
          "These terms are governed by the laws of the Federal Republic of Nigeria.",
        ],
      },
      {
        heading: "Changes to these terms",
        paragraphs: [
          "We may update these terms. If a change is important, we will tell you in the app before it takes effect.",
        ],
      },
    ],
  },

  privacy: {
    title: "Privacy policy",
    summary:
      "How Bates collects, uses and protects your personal data under the Nigeria Data Protection Act 2023.",
    updated: "[DATE]",
    sections: [
      {
        heading: "Who is responsible for your data",
        paragraphs: [
          `${company} (${site.companyDetails}) is the data controller for personal data processed through Bates. Contact our Data Protection Officer at [DPO EMAIL].`,
        ],
      },
      {
        heading: "What we collect",
        paragraphs: [
          "Account details: your name, phone number, email address and date of birth.",
          "Identity checks: your BVN or NIN, ID documents and a selfie, where we need them to verify you.",
          "Transactions: the cards you trade, amounts, rates, wallet activity, bank account details for withdrawals and USDT addresses.",
          "Device and security data: device type, app version, IP address and sign-in history, used to protect your account.",
          "Support messages you send us.",
          "This website does not use advertising or tracking cookies.",
        ],
      },
      {
        heading: "Why we use it",
        paragraphs: [
          "To provide Bates under our contract with you: running your account, processing trades and paying you.",
          "To meet legal obligations, including identity verification, anti-money-laundering checks and record keeping.",
          "To protect you and Bates from fraud, based on our legitimate interests.",
          "To send you marketing, only if you have agreed. You can opt out at any time.",
        ],
      },
      {
        heading: "Who we share it with",
        paragraphs: [
          "Our gift card supplier receives only the order details needed to process a card, such as brand, country, value and the card code or image. We do not share your name, contact details or identity documents with them.",
          "We also share data with identity verification providers, payment and banking partners, USDT custody partners, cloud hosting and messaging providers, all under contracts that require them to protect it.",
          "We share data with regulators, law enforcement or courts when the law requires it.",
          "We do not sell your personal data.",
        ],
      },
      {
        heading: "International transfers",
        paragraphs: [
          "Some of our providers and our gift card supplier are outside Nigeria. When data leaves Nigeria, we use the safeguards required by the Nigeria Data Protection Act 2023. [List the countries and safeguards once providers are chosen.]",
        ],
      },
      {
        heading: "How long we keep it",
        paragraphs: [
          "We keep identity and transaction records for as long as the law requires after your account closes, [X] years, and other data only as long as we need it. Then we delete or anonymise it.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You can ask to access, correct or delete your data, object to or restrict certain uses, withdraw consent, and receive a copy of your data. Some data we must keep by law. Email [DPO EMAIL] and we will respond within the time the law allows.",
          "You can also complain to the Nigeria Data Protection Commission.",
        ],
      },
      {
        heading: "How we protect it",
        paragraphs: [
          "We encrypt data in transit and at rest, limit staff access to what each role needs, log access to sensitive data, and test our security regularly. If a breach puts you at risk, we will tell you and the regulator as the law requires.",
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "Bates is not for anyone under 18, and we do not knowingly collect their data.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "We will tell you in the app before an important change to this policy takes effect.",
        ],
      },
    ],
  },

  risk: {
    title: "Risk disclosure",
    summary: "Things you should understand before trading gift cards or USDT on Bates.",
    updated: "[DATE]",
    sections: [
      {
        heading: "Rates change",
        paragraphs: [
          "Gift card and USDT rates move with demand and currency markets. A quote is fixed only for the time shown in the app. After that, the rate may be higher or lower.",
        ],
      },
      {
        heading: "Gift cards can fail checks",
        paragraphs: [
          "A card can be invalid, already used, from a different country, or worth less than expected. You are paid only for cards that pass checks. Cards obtained by fraud will be declined and may be reported.",
        ],
      },
      {
        heading: "USDT carries extra risk",
        paragraphs: [
          "USDT is a digital asset, not legal tender in Nigeria, and is not insured by any deposit insurance scheme. Its value against the Naira can change quickly.",
          "Blockchain transfers cannot be reversed. Sending on the wrong network or to the wrong address can mean permanent loss.",
          "Rules for digital assets in Nigeria are changing, which may affect what Bates can offer.",
        ],
      },
      {
        heading: "Delays can happen",
        paragraphs: [
          "Checks, bank systems, blockchain networks and security reviews can delay a trade or withdrawal. The app always shows the current status.",
        ],
      },
      {
        heading: "Not financial advice",
        paragraphs: [
          "Nothing on Bates is investment, financial or tax advice. Only trade what you can afford, and seek independent advice if you are unsure.",
        ],
      },
    ],
  },
};
