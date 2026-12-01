import { useState } from "react";
import CatalogImage from "./CatalogImage";
type Provider = {id: string; name: string; image: string};
interface Props { entries: Provider[]; heading: string; description: string; category: string; }
export default function GameProviderGrid({entries, heading, description, category}: Props) {
  const [query, setQuery] = useState("");
  const filtered = entries.filter(entry => entry.name.toLowerCase().includes(query.trim().toLowerCase()));
  const gridClass = entries.length <= 2 ? "grid grid-cols-2 gap-6 max-w-xl mx-auto" : entries.length <= 4 ? "grid grid-cols-2 md:grid-cols-4 gap-6" : entries.length <= 5 ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5" : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-5";
  return <section className="py-12 px-4 bg-gray-50" id="provider-directory" aria-labelledby="provider-directory-heading">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-6 md:items-end md:justify-between mb-8">
        <div className="max-w-3xl min-w-0 flex-1"><p className="text-sm font-semibold text-orange-700 mb-3">Current lobby directory · 2 December 2026</p><h2 id="provider-directory-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{heading}</h2><p className="text-gray-600 leading-relaxed">{description}</p></div>
        {entries.length > 8 && <div className="w-full md:w-72 flex-shrink-0"><label htmlFor="provider-search" className="block text-sm font-semibold text-gray-700 mb-2">Find a provider</label><input id="provider-search" type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search slot providers" className="w-full bg-white border border-gray-300 rounded-lg p-3 text-gray-900 focus:outline-orange-500" /></div>}
      </div>
      <p role="status" aria-live="polite" className="text-sm text-gray-500 mb-6">{filtered.length} of {entries.length} provider entries</p>
      <div className={gridClass} data-provider-grid={category}>
        {filtered.map(entry=><a key={entry.id} href="https://truedinkumbet.com/RFSEOTDK" target="_blank" rel="sponsored noopener noreferrer" aria-label={"Open Truedinkumbet lobby for " + entry.name} id={"provider-"+entry.id} data-provider-id={entry.id} className="group block bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-orange-500 hover:shadow-md transition-all">
          <CatalogImage src={entry.image} alt={entry.name + " provider"} className="w-full aspect-[4/5] object-cover bg-gray-100" />
          <div className="px-3 py-4"><h3 className="font-bold text-sm text-gray-900 leading-snug">{entry.name}</h3><span className="text-xs text-gray-500 mt-1 block">Account lobby <span aria-hidden="true">↗</span></span></div>
        </a>)}
      </div>
      {filtered.length === 0 && <div className="bg-white border border-gray-200 rounded-xl p-8 text-center"><p className="font-semibold text-gray-800 mb-4">No provider matches that name.</p><button className="text-orange-700 font-semibold underline" onClick={()=>setQuery("")}>Show all providers</button></div>}
    </div>
  </section>;
}
