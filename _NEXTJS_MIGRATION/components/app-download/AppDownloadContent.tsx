export default function AppDownloadContent() {
  const iosSteps = ["Open the Truedinkumbet account site in Safari.", "Open Safari's Share menu. Depending on the iOS version, the menu may appear under More.", "Choose Add to Home Screen, review the name and confirm Add.", "Open the new icon and sign in when needed. A home-screen icon is separate from a native App Store listing."];
  const androidSteps = ["Open the Truedinkumbet account site in Chrome.", "Open the three-dot menu and look for Install and create shortcut, Install app or Add to Home screen. The label depends on the browser and site.", "Follow the prompt and confirm the icon or installation.", "If no install option appears, keep using the mobile browser or save a bookmark. A shortcut can still provide quick access."];
  const troubleshooting = [
    ["The home-screen option is missing", "Open the page in the full Safari or Chrome browser rather than an in-app message preview. Menu labels vary by browser version; a bookmark is another way to save the account address."],
    ["The icon opens the browser", "Some saved websites open as browser shortcuts rather than standalone web apps. That behaviour does not itself mean a separate native app has been installed."],
    ["An APK will not install", "An APK is an Android package and will not install on an iPhone. On Android, compare the device requirements and any warning with the download instructions provided in your account."],
    ["Login keeps returning to the start", "Check the full address, browser update and the account's current service notices. Record the error text and time before contacting support; an installation change will not reset an account password."],
    ["A payment looks different on mobile", "Check the amount, currency and reference before authorising it. The bank or wallet may open in a separate app, while the account page still needs a status refresh afterwards."],
  ];
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-8">
          <article className="w-full md:w-2/3 bg-white p-6 rounded-lg shadow-sm text-gray-700 leading-relaxed">
            <p className="text-sm font-bold uppercase tracking-widest text-orange-700 mb-4">Updated 2 December 2026</p>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Truedinkumbet App & Mobile Access Guide</h1>
            <p className="mb-5">Want Truedinkumbet on your phone? You can start with the account website in a mobile browser, then add a home-screen icon where your browser supports it. This guide separates browser access, a web app or shortcut, and an Android APK so you can choose the right instructions for your device.</p>
            <p className="mb-8">This landing site provides the guide; account login and any current download options are on <a href="https://truedinkumbet.com/RFSEOTDK" className="text-orange-700 underline">truedinkumbet.com</a>. Check that address before entering account details.</p>
            <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg mb-10">
              <h2 className="text-xl font-bold text-gray-900 mb-3">Choose your device</h2>
              <ul className="space-y-2"><li><a className="text-orange-700 underline" href="#iphone">iPhone: Safari home-screen access</a></li><li><a className="text-orange-700 underline" href="#android">Android: Chrome home-screen access</a></li><li><a className="text-orange-700 underline" href="#apk">Android APK: checks before downloading</a></li><li><a className="text-orange-700 underline" href="#mobile-help">Installation and login help</a></li></ul>
            </div>
            <section id="iphone" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Add Truedinkumbet to your iPhone home screen</h2>
              <ol className="list-decimal pl-6 space-y-3 mb-5">{iosSteps.map(step => <li key={step}>{step}</li>)}</ol>
              <p>Apple documents this browser feature in its iPhone guide. It does not require an APK. If you are looking for a native iOS app, use an actual App Store link supplied through the account site; a website icon alone does not establish an App Store listing.</p>
            </section>
            <section id="android" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Add Truedinkumbet on Android with Chrome</h2>
              <ol className="list-decimal pl-6 space-y-3 mb-5">{androidSteps.map(step => <li key={step}>{step}</li>)}</ol>
              <p>A web app and a downloaded Android package are different installation routes. You do not need to find an APK simply to open a mobile website.</p>
            </section>
            <section id="apk" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What to check before an Android APK download</h2>
              <p className="mb-5">If the current account site offers an Android download, check the package information there before installing. This guide does not invent a download file, package name or version number.</p>
              <ul className="list-disc pl-6 space-y-3"><li><strong>Source:</strong> start from the account site and compare the destination with the instructions it provides.</li><li><strong>Compatibility:</strong> check the Android version and available storage shown in the download requirements.</li><li><strong>Permissions:</strong> review what the installer requests and resolve unexpected prompts with support.</li><li><strong>Updates:</strong> use the same verified source for later updates rather than a file forwarded in a chat.</li></ul>
            </section>
            <section id="mobile-help" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-5">Mobile installation and login help</h2>
              <div className="space-y-6">{troubleshooting.map(([title,text]) => <div key={title}><h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3><p>{text}</p></div>)}</div>
              <p className="mt-6">For a useful support report, include iPhone or Android, the browser name, the step that failed, the exact message and when it happened. Keep login codes and passwords out of screenshots.</p>
            </section>
            <section className="border-t border-gray-200 pt-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Browser instructions & related help</h2>
              <ul className="list-disc pl-6 space-y-3"><li><a className="text-orange-700 underline" href="https://support.apple.com/en-au/guide/iphone/iphea86e5236/ios" target="_blank" rel="noopener noreferrer">Apple: turn a website into an app on iPhone</a></li><li><a className="text-orange-700 underline" href="https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=en" target="_blank" rel="noopener noreferrer">Google Chrome: install and manage web apps</a></li><li><a className="text-orange-700 underline" href="/e-wallet-casino/">Truedinkumbet e-wallet payment guide</a></li><li><a className="text-orange-700 underline" href="/guides/payid-vs-payto-australia/">PayID vs PayTo in Australia</a></li></ul>
            </section>
          </article>
          <aside className="w-full md:w-1/3 space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm"><h2 className="text-xl font-bold text-gray-900 border-b pb-3 mb-4">Truedinkumbet account</h2><p className="text-gray-600 mb-5">Open your account for current login, download options and support.</p><a href="https://truedinkumbet.com/RFSEOTDK" className="block bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-lg font-bold text-center">Open account site</a></div>
            <div className="bg-white p-6 rounded-lg shadow-sm"><h2 className="text-xl font-bold text-gray-900 border-b pb-3 mb-4">Australian summer guides</h2><ul className="space-y-4 text-gray-700"><li><a className="hover:text-orange-700" href="/guides/wbbl-final-2026-date-time-australia/">WBBL final date and local time</a></li><li><a className="hover:text-orange-700" href="/guides/bbl-2026-27-dates-schedule/">BBL 2026–27 calendar</a></li><li><a className="hover:text-orange-700" href="/guides/australian-open-2027-dates/">Australian Open 2027 dates</a></li><li><a className="hover:text-orange-700" href="/guides/australian-sport-time-zones/">Australian match-time converter</a></li></ul></div>
          </aside>
        </div>
      </div>
    </section>
  );
}
