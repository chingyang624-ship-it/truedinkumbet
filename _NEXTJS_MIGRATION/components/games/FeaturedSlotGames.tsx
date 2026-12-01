import catalog from "@/data/game-catalog.json";
import CatalogImage from "./CatalogImage";
export default function FeaturedSlotGames({home = false}: {home?: boolean}) {
  return <section className={"py-16 px-4 " + (home ? "bg-gray-50" : "bg-white")} aria-labelledby="featured-slot-heading">
    <div className="max-w-7xl mx-auto">
      <h2 id="featured-slot-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{home ? "Featured Truedinkumbet slot games" : "Featured slot games & covers"}</h2>
      <p className="text-gray-600 leading-relaxed mb-8 max-w-3xl">Match the full title and provider before opening a game. Read the selected version's rules and paytable for its features and settings.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {catalog.featuredSlots.map(game=><a key={game.name} href={home ? "/slots/" : "https://truedinkumbet.com/RFSEOTDK"} {...(!home && {target:"_blank",rel:"sponsored noopener noreferrer"})} className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-orange-500 hover:shadow-md transition-all">
          <CatalogImage src={game.image} alt={game.name + " — " + game.provider} className="w-full aspect-[4/5] object-contain bg-gray-50" />
          <div className="p-4"><h3 className="font-bold text-sm text-gray-900 mb-1">{game.name}</h3><p className="text-xs text-orange-700 font-semibold mb-3">{game.provider}</p>{!home && <p className="text-xs text-gray-600 leading-relaxed">{game.description}</p>}</div>
        </a>)}
      </div>
      {home && <a href="/slots/" className="inline-block mt-7 font-semibold text-orange-700 hover:underline">Browse slot games and providers →</a>}
    </div>
  </section>;
}
