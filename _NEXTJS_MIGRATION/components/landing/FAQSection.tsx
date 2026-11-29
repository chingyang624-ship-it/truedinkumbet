"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Where should I use my Truedinkumbet account?",
    answer:
      "Use Truedinkumbet.com for your account, login, transaction history and current offers. Truedinkumbetaucasino.com contains guides to games, payments, mobile access and account questions, with links to the relevant account routes.",
  },
  {
    question: "Where can I find Truedinkumbet game information?",
    answer:
      "Use Slots for reel games and their features, Live Casino for dealer-table formats, Sports for betting-market information, and Fishing for that game category. Read the rules for the exact game version in the account before using it.",
  },
  {
    question: "How do I compare Truedinkumbet payment options?",
    answer:
      "Check the methods displayed in your cashier, the currency, deposit and withdrawal support, limits, fees and account-check requirements. A wallet logo or payment name alone does not explain all of those details. The payment guide shows what to look for.",
  },
  {
    question: "Why can a deposit and withdrawal take different amounts of time?",
    answer:
      "Deposits and withdrawals follow different steps. A withdrawal can involve an account review before the payment is sent, followed by processing at the receiving provider. Check the status of the individual transaction and the timeframe shown for the selected method.",
  },
  {
    question: "What information helps support trace a pending payment?",
    answer:
      "Keep the payment amount, currency, time, selected method and transaction reference together. Check whether the transfer appears in both your provider's records and your Truedinkumbet transaction history. Contact support with those details before sending another payment to resolve the same issue.",
  },
  {
    question: "Which bonus conditions should I read?",
    answer:
      "Read the terms attached to the specific offer: eligibility, qualifying deposit, eligible games, wagering requirement, maximum bet, expiry and any withdrawal cap. Deposit matches, free spins and cashback can create different balances and conditions.",
  },
  {
    question: "Where should I check the current welcome offer?",
    answer:
      "Check the Promotions section in your Truedinkumbet account and open the terms for the offer available to you. Conditions can depend on the offer and account, so use that current offer page when deciding whether to claim it.",
  },
  {
    question: "How do I find the right mobile installation instructions?",
    answer:
      "Open the App Download guide and follow the option available for your device. An Android installation file and a browser shortcut have different setup steps. For an installation problem, note the device, browser and exact message shown before contacting support.",
  },
  {
    question: "Where can I get help with sign-in or account checks?",
    answer:
      "Start with the Info Centre for the relevant account topic, then use Truedinkumbet support if you need help with your own account. Keep the question specific: sign-in, an account check, a payment or installation, so it reaches the right support route.",
  },
  {
    question: "What licence information does Truedinkumbet publish?",
    answer:
      "The operator publishes Anjouan licence number ALSI-202504032-FI2. Players should verify its current status with the operator and regulator before registering. An international licence does not itself establish authorisation in Australia or any other country.",
  },
  {
    question: "Can Australians access every online casino service?",
    answer:
      "No blanket claim should be made. Australian rules differ by service and regulate what providers may offer. Check current ACMA guidance and the operator's eligibility terms; do not use a VPN or mirror site to bypass a block or restriction.",
  },
  {
    question: "Where can I find responsible gambling information?",
    answer:
      "Open Responsible Gaming for information about warning signs, setting limits and finding support. If gambling is causing financial stress or feels difficult to control, stop and use independent support rather than treating another session as a solution.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-gray-50 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-600 transition-transform flex-shrink-0 ${
                    openIndex === index ? "transform rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`px-6 overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96 py-4" : "max-h-0"
                }`}
              >
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
