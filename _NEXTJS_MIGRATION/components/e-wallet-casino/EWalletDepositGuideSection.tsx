export default function EWalletDepositGuideSection() {
  const steps = [
    ["Open the current payment screen", "Sign in through the Truedinkumbet account site and open its deposit or payment area. Use the instructions displayed for the transaction you are making now."],
    ["Review the payment details", "Check the amount, currency, recipient and reference before leaving the account page. Read any limit, charge or method-specific condition shown."],
    ["Authorise in the bank or wallet", "Follow your bank or wallet's own confirmation flow. Compare its final confirmation screen with the payment details you intended to use."],
    ["Keep the transaction record", "Save the date, amount, reference and final status. A bank receipt and a merchant account record may use different identifiers."],
    ["Check the account status", "Return to your account and check the payment history. If it is pending, record that status and contact support with the existing reference before creating another payment."],
  ];
  return (
    <section className="w-full bg-white py-16 px-4"><div className="max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-6 text-gray-900">How to check a deposit from start to finish</h2>
      <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12 leading-relaxed">Follow the transaction through both screens: the bank or wallet that sends it, and the account that records it.</p>
      <div className="space-y-6 mb-12">{steps.map(([title,text], index) => <div key={title} className="flex gap-6"><span className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-orange-500 text-white font-bold">{index+1}</span><div className="flex-1 bg-gray-50 p-6 rounded-lg"><h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3><p className="text-gray-700 leading-relaxed">{text}</p></div></div>)}</div>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-8"><h3 className="text-2xl font-bold text-gray-900 mb-4">Bank completed, account pending?</h3><p className="text-gray-700 leading-relaxed mb-4">Those labels come from two different systems. Give support the bank status, account status, amount, time zone and transaction reference together. That is more useful than a cropped screenshot showing only an amount.</p><p className="text-gray-700 leading-relaxed">For a withdrawal, also check whether the request is awaiting account review, approved or already sent. Ask which stage applies before comparing it with the receiving bank's processing time.</p></div>
    </div></section>
  );
}
