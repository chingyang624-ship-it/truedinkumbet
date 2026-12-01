export default function EWalletSlotsSection() {
  const checks = [
    ["Available method", "Choose from the methods actually displayed for your account. A payment logo in an article is not confirmation that the option is enabled in your cashier."],
    ["Amount and currency", "Check the minimum, maximum and currency before confirming. Record the amount you send and the amount expected after any displayed conversion or charge."],
    ["Deposit or withdrawal", "An option available for deposits may have different withdrawal rules. Check the withdrawal screen separately instead of assuming the same route works both ways."],
    ["Account and payment status", "Complete any account checks requested in the account area. Keep the payment reference so support can distinguish a transfer issue from an account review."],
  ];
  return (
    <section className="w-full bg-gray-50 py-16 px-4"><div className="max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-6 text-gray-900">Four checks before an e-wallet payment</h2>
      <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12 leading-relaxed">Use this short checklist before opening a bank or wallet app. It helps you compare the payment instructions with the transaction you are about to authorise.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">{checks.map(([title, text]) => <div key={title} className="bg-white p-8 rounded-lg shadow-md"><h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3><p className="text-gray-700 leading-relaxed">{text}</p></div>)}</div>
    </div></section>
  );
}
