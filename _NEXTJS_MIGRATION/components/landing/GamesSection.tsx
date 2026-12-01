const games = [
  {
    title: "Live Casino",
    description:
      "Explore the current live-game provider directory and compare baccarat, blackjack, roulette and dice table rules before choosing a format.",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F4dfa7c46dbc1480caa7368c3233e05a7%2F8c37345aca9d46bebb44b8219a5c1529",
    link: "/live-casino/",
  },
  {
    title: "Online Slots",
    description:
      "Find BNG, EVO888H5, JILI, VPLUS and the other slot channels in the current directory. Match each game cover with its provider and full title.",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F4dfa7c46dbc1480caa7368c3233e05a7%2Fe93f3b84925e441fae7c53c7cd43dc9b",
    link: "/slots/",
  },
  {
    title: "Sports Betting",
    description:
      "Browse the current sports channels and learn the difference between match result, handicap and totals markets. Find Australian cricket and tennis calendar guides.",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F4dfa7c46dbc1480caa7368c3233e05a7%2F5443f7041c3f4b079179c988f0da43b2",
    link: "/sports/",
  },
  {
    title: "Esports Betting",
    description:
      "Experience the next-gen thrill of esports betting on titles like Dota 2, League of Legends, and Counter-Strike. With real-time odds and in-play markets, Truedinkumbet Casino keeps you ahead in this rapidly growing segment.",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F4dfa7c46dbc1480caa7368c3233e05a7%2Faa28d6e79535439e9424cf65c6f660ad",
    link: "https://truedinkumbet.com/RFSEOTDK",
  },
  {
    title: "Fishing Games",
    description:
      "Browse the current VPLUS, Joker, Dragoon Soft, VPower and Fa Chai fishing channels. Read how cannon values, targets and session records are displayed.",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F4dfa7c46dbc1480caa7368c3233e05a7%2F159a9265e32840a3a0b88b88fc82f47f",
    link: "/fishing/",
  },
  {
    title: "Lottery",
    description:
      "Try your luck with Truedinkumbet's selection of lottery games, including Grand Lotto 4D draws. Fast, easy, and rewarding, just choose your lucky numbers and wait for the win.",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F4dfa7c46dbc1480caa7368c3233e05a7%2F1595b35f96e44dd9b73e8a4311caf245",
    link: "https://truedinkumbet.com/RFSEOTDK",
  },
];

export default function GamesSection() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
          Explore Truedinkumbet Casino Games
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {games.map((game, index) => (
            <a
              key={index}
              href={game.link}
              {...(game.link.startsWith("https") ? {target:"_blank",rel:"sponsored noopener noreferrer"} : {})}
              className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <img
                src={game.image}
                alt={game.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  {game.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {game.description}
                </p>
                <span className="block font-semibold text-orange-700 mt-4">Explore {game.title} →</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
