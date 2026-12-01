import catalog from "@/data/game-catalog.json";
import CatalogImage from "../games/CatalogImage";
export default function LiveCasinoGamesSection() {
  return <section className="py-20 px-4 bg-white"><div className="max-w-6xl mx-auto">
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Explore Truedinkumbet live games</h2>
    <p className="text-lg text-gray-600 leading-relaxed mb-9 max-w-3xl">Browse the live-category providers currently shown in the account lobby, then compare individual table rules and game formats.</p>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">{catalog.providers.live.map(provider=><a key={provider.id} href="/live-casino/" className="group rounded-xl overflow-hidden border border-gray-200 bg-gray-50 hover:border-orange-500 hover:shadow-md transition-all">
      <CatalogImage src={provider.image} alt={provider.name + " live-game provider"} className="w-full aspect-[4/5] object-cover" /><div className="p-4"><h3 className="font-bold text-gray-900">{provider.name}</h3><p className="text-sm text-gray-600 mt-2">Explore the live-game guide →</p></div>
    </a>)}</div>
  </div></section>;
}
