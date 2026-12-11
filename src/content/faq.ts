export interface Faq {
  q: string;
  a: string;
}

export const faqGroups: { title: string; items: Faq[] }[] = [
  {
    title: "Gift cards",
    items: [
      {
        q: "How does selling a gift card work?",
        a: "Pick the card, choose its country and amount, and submit the code or a clear photo of the card. You'll see the rate and your estimated payout before you confirm. Once the card is checked and confirmed, your Naira wallet is credited and you can withdraw to your bank account.",
      },
      {
        q: "Which gift cards can I buy or sell?",
        a: "Bates is organised by country and region: United States, United Kingdom, Canada, Europe and Australia. The exact list of cards, amounts and current rates is always shown in the app, because availability can change.",
      },
      {
        q: "Why does the country of my card matter?",
        a: "Cards from different countries are different products with different values. A US Amazon card and a UK Amazon card are not the same, so always choose the country printed on the card or shown on the receipt.",
      },
      {
        q: "What happens if my card is invalid or already used?",
        a: "If a card can't be redeemed, the trade is declined and you're told why. You are not paid for a card that fails checks. Submitting stolen or fraudulent cards will close your account.",
      },
    ],
  },
  {
    title: "USDT",
    items: [
      {
        q: "What can I do with USDT on Bates?",
        a: "Bates is preparing USDT services for buying and selling USDT with Naira. The supported networks, rates and limits will be shown clearly in the app before you trade.",
      },
      {
        q: "Does the network matter when I send USDT?",
        a: "Yes. USDT on one blockchain network is not the same as USDT on another. Always send on the exact network shown for your deposit address. Sending on the wrong network can mean the funds can't be recovered.",
      },
    ],
  },
  {
    title: "Payments and processing",
    items: [
      {
        q: "How long does a transaction take?",
        a: "It depends on the card or service and on checks that keep everyone safe. Every trade shows its current status in the app, so you always know where it is, from submitted to completed.",
      },
      {
        q: "Are there fees?",
        a: "Any fee is shown on the review screen before you confirm a trade, together with the rate and the amount you'll receive or pay. Nothing is hidden in the final step.",
      },
      {
        q: "How do I get my money out?",
        a: "Withdraw from your Bates wallet to a Nigerian bank account in your own name. New bank accounts are verified first to protect you.",
      },
    ],
  },
  {
    title: "Account and support",
    items: [
      {
        q: "Why do I need to verify my identity?",
        a: "Verification protects your account and is required for financial services in Nigeria. Higher verification levels unlock higher limits.",
      },
      {
        q: "How do I contact support?",
        a: "Message support from inside the app on any transaction, so we already have the details. You can also reach us using the contact details at the bottom of this page.",
      },
    ],
  },
];
