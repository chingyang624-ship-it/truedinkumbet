export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-blue-900 to-blue-800 py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
          TruedinkumBet Guides
        </h1>
        <p className="text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
          Explore TruedinkumBet slots, live casino, sports and fishing game
          guides, payment explanations and mobile access help. The official
          TruedinkumBet account website is{" "}
          <a href="https://truedinkumbet.com/" className="text-yellow-400 hover:text-yellow-300">
            truedinkumbet.com
          </a>
          . Use the links below to reach the main website, sign in or contact
          customer support. For adults aged 18 and over.
        </p>
        <nav
          aria-label="TruedinkumBet official website and account help"
          className="flex flex-wrap justify-center gap-3 mt-8"
        >
          {[
            { label: "Official TruedinkumBet website", href: "https://truedinkumbet.com/" },
            { label: "Account login", href: "https://truedinkumbet.com/login" },
            { label: "Customer support", href: "https://truedinkumbet.com/chatroom" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg border border-blue-200 px-5 py-3 font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

