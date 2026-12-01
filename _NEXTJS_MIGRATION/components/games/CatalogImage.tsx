import { useState } from "react";
export default function CatalogImage({src, alt, className = ""}: {src: string; alt: string; className?: string}) {
  const [failed, setFailed] = useState(false);
  return failed ? <div className={className + " flex items-center justify-center bg-gray-100 p-4 text-center text-gray-700 font-bold"}>{alt}</div> : <img src={src} alt={alt} width="240" height="300" loading="lazy" decoding="async" className={className} onError={() => setFailed(true)} />;
}
