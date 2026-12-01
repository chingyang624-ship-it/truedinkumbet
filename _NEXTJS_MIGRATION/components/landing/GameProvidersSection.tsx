import catalog from "@/data/game-catalog.json";
import CatalogImage from "../games/CatalogImage";
const selectedIds = ["slots-1","slots-2","slots-3","slots-5","slots-6","slots-10","slots-44","slots-54"];
const providers = catalog.providers.slots.filter(provider=>selectedIds.includes(provider.id));
export default function GameProvidersSection() {
  return <section className="py-20 px-4 bg-gray-50" data-provider-overview>
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">Explore the current game providers</h2>
      <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Start with these slot channels from the current Truedinkumbet lobby, or open the full provider directory.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">{providers.map(provider=><a key={provider.id} href="/slots/" data-overview-provider-id={provider.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md hover:border-orange-500 transition-all">
        <CatalogImage src={provider.image} alt={provider.name + " provider"} className="w-full aspect-[4/5] object-cover" /><h3 className="font-bold text-gray-900 p-4 text-center">{provider.name}</h3>
      </a>)}</div>
      <div className="text-center mt-8"><a href="/slots/" className="font-semibold text-orange-700 hover:underline">Browse all {catalog.providers.slots.length} slot provider entries →</a></div>
    </div>
  </section>;
}
