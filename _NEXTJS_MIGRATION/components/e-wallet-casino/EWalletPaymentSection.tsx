export default function EWalletPaymentSection() {
  const methods = [
    {name:"Digital wallet", description:"Check the wallet offered at checkout, its funding source and the account name. Read any wallet-side charge as well as the amount shown by the merchant.", checks:["Current cashier availability","Wallet funding source","Currency and displayed fees"]},
    {name:"Bank transfer / PayID", description:"Use the current recipient details and the exact reference supplied for that payment. PayID identifies a bank account; it is not a separate stored-value wallet.", checks:["Recipient name","Current transfer reference","Bank transaction status"]},
    {name:"PayTo agreement", description:"Where offered, review the payment agreement inside your bank before authorising it. Check the business name, amount and whether the agreement permits later payments.", checks:["Business and agreement details","One-off or continuing payment","Bank authorisation status"]},
    {name:"Other payment routes", description:"A different payment route can have its own currency, network or verification requirements. Follow the instructions for that route rather than reusing details from a previous method.", checks:["Method-specific instructions","Deposit and withdrawal eligibility","Total amount to be credited"]},
  ];
  return (
    <section className="w-full bg-gray-50 py-16 px-4"><div className="max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-6 text-gray-900">Understand the payment type first</h2>
      <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12 leading-relaxed">These are payment categories to compare, rather than a promise that every option is available. Open your account to see the current list.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">{methods.map(method => <div key={method.name} className="bg-white rounded-lg shadow-md p-6"><h3 className="text-xl font-bold text-gray-900 mb-4">{method.name}</h3><p className="text-gray-700 mb-6 text-sm leading-relaxed">{method.description}</p><ul className="space-y-3">{method.checks.map(check => <li key={check} className="text-sm text-gray-600 flex gap-2"><span className="text-orange-500">✓</span>{check}</li>)}</ul></div>)}</div>
      <div className="bg-white p-8 rounded-lg shadow-md"><h3 className="text-2xl font-bold mb-4 text-gray-900">PayID and PayTo are different</h3><p className="text-gray-700 leading-relaxed mb-4">Australian Payments Plus describes PayID as an account identifier and PayTo as a bank-authorised payment agreement. A label such as “fast payments” does not tell you which authorisation flow you are using.</p><a href="/guides/payid-vs-payto-australia/" className="font-semibold text-orange-700 hover:underline">Compare PayID, PayTo and pending payment checks →</a></div>
    </div></section>
  );
}
