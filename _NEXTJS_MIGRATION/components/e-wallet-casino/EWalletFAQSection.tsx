"use client";

import { useState } from "react";

export default function EWalletFAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
        "question": "Which e-wallets can I use at Truedinkumbet?",
        "answer": "Check the current payment screen in your account. Availability can differ by method and account; a general payment guide is not a live list of enabled cashier options."
    },
    {
        "question": "Is PayID an e-wallet?",
        "answer": "No. PayID is an identifier linked to a bank account. PayTo is a separate service involving a payment agreement authorised through your bank."
    },
    {
        "question": "Why does my bank show completed while my account shows pending?",
        "answer": "The bank and merchant record different stages of the transaction. Collect the amount, date, time zone, payment reference and both statuses, then ask account support to trace the existing payment."
    },
    {
        "question": "Are every deposit and withdrawal instant?",
        "answer": "Processing depends on the method, bank checks and account review. The time a bank takes to transfer money is separate from the time an account takes to approve a withdrawal."
    },
    {
        "question": "Can I withdraw through the method I used to deposit?",
        "answer": "Check the withdrawal screen and the terms for your selected method. Deposit availability alone does not confirm the same method is available for withdrawals."
    },
    {
        "question": "Does every e-wallet deposit qualify for a bonus?",
        "answer": "Read the specific offer's eligible methods, opt-in rules, expiry and wagering conditions. An accepted payment method may have separate promotion conditions."
    },
    {
        "question": "What should I send support about a pending payment?",
        "answer": "Include the amount and currency, date and time zone, bank or wallet status, merchant status and transaction references. Use the account's support channel and keep passwords and one-time login codes private."
    }
];

  return (
    <section className="w-full bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-6 text-gray-900">
          Truedinkumbet payment questions
        </h2>

        <p className="text-lg text-gray-700 text-center max-w-2xl mx-auto mb-12 leading-relaxed">
          Find answers to commonly asked questions about e-wallet casino gaming
          at Truedinkumbet Australia.
        </p>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <h3 className="text-left font-semibold text-gray-900 text-lg">
                  {faq.question}
                </h3>
                <span
                  className={`text-orange-500 text-2xl transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-white rounded-lg shadow-md">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Still Have Questions?
          </h3>
          <p className="text-gray-700 mb-6">
            Open the support channel in your account for transaction-specific help. Include the payment reference and current status so the team can identify the payment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://truedinkumbet.com/RFSEOTDK"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-colors text-center"
            >
              Contact Support
            </a>
            <a
              href="https://truedinkumbet.com/RFSEOTDK"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-8 rounded-lg transition-colors text-center"
            >
              Join Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
