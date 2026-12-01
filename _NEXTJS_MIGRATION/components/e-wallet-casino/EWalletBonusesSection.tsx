export default function EWalletBonusesSection() {
  const terms = [
    ["Eligible payment method", "Read whether the promotion includes or excludes the method you intend to use. An accepted deposit method and a qualifying bonus method are separate questions."],
    ["Opt-in and timing", "Check whether you must opt in before paying, the promotion's closing time and the time zone used in its terms."],
    ["Wagering and game contribution", "Read the applicable requirement and which games contribute. A payment guide cannot replace the terms attached to the specific offer."],
    ["Withdrawal conditions", "Check any maximum conversion, expiry or withdrawal condition before accepting an offer. Save a copy of the terms relevant to your transaction."],
  ];
  return (
    <section className="w-full bg-white py-16 px-4"><div className="max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-6 text-gray-900">Payment methods and promotion terms</h2>
      <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12 leading-relaxed">If a payment is connected to a promotion, compare the offer conditions with the payment instructions before confirming it.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">{terms.map(([title,text]) => <div key={title} className="bg-gray-50 border-l-4 border-orange-500 p-6 rounded-lg"><h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3><p className="text-gray-700 leading-relaxed">{text}</p></div>)}</div>
      <p className="text-sm text-gray-600 mt-8">Use the offer shown in your account for current amounts and conditions. There is no single bonus or turnover figure that applies to every payment.</p>
    </div></section>
  );
}
