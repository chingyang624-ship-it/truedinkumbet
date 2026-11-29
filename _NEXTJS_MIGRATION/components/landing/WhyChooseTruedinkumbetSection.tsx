"use client";

export default function WhyChooseTruedinkumbetSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Understand payments, offers and mobile access
        </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
          A useful casino guide should help you make sense of the details. These four areas cover operator information, payment progress, promotion conditions and mobile access, so you can find an answer before moving to the next step.
        </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Truedinkumbet Licensing, Regulation, and Certified Fair Play
            </h3>
            <p className="text-gray-600 leading-relaxed">
              The operator publishes a licence issued by the{" "}
              <strong>
                Government of the Autonomous Island of Anjouan, Union of Comoros
              </strong>
              , under License No. <strong>ALSI-202504032-FI2</strong>. Verify
              the current operator and licence record before registering.
              International licensing does not replace local law or establish
              Australian authorisation.
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
          Deposits and withdrawals follow different steps
        </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
          A deposit is money sent into an account. A withdrawal is a separate request to send an available balance out. Payment acceptance, account review and the receiving provider's processing can happen at different times. A deposit method appearing in the cashier does not by itself confirm that the same route is available for withdrawals.
        </p>
            <p className="text-gray-600 leading-relaxed">
          If a payment is pending, check the transaction history and keep the amount, time and payment reference together for support. The <a href="/e-wallet-casino/" className="text-orange-500 hover:underline">payment guide</a> explains what to compare across methods and what to check before repeating a transfer.
        </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
          Look beyond the bonus headline
        </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
          The headline describes an offer; its terms explain how it works. Check who qualifies, the qualifying deposit, eligible games, wagering rules, maximum bet, expiry and any withdrawal cap. These details determine whether an offer fits the way you intend to use the account.
        </p>
            <p className="text-gray-600 leading-relaxed mb-4">
          A deposit match, free spins and cashback are different benefits. Read how each one is credited, what balance it creates and what must happen before that balance can be withdrawn. Use the terms attached to the specific offer you select.
        </p>
            <p className="text-gray-600 leading-relaxed">
          See the <a href="https://truedinkumbet.com/promotion" className="text-orange-500 hover:underline">current Truedinkumbet promotions</a> for the offer available to your account.
        </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
          Choose your mobile access
        </h3>
            <p className="text-gray-600 leading-relaxed">
          Use the <a href="/app-download/" className="text-orange-500 hover:underline">Truedinkumbet mobile access guide</a> to understand the download or browser option shown for your device. An Android installation file and a browser shortcut use different setup steps; follow the instructions for the option you choose.
        </p>
            <p className="text-gray-600 leading-relaxed mt-4">
          For a sign-in or balance question, return to the account itself or the Info Centre. For an installation problem, note the device, browser and message shown so support can identify the step that needs attention.
        </p>
          </div>
        </div>
      </div>
    </section>
  );
}
