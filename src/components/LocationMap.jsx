import site from '../data/site'
export default function LocationMap() {
  const query = encodeURIComponent(site.address)
  return <div className="map-frame">
    <iframe title="AB_Gadgets store location map" src={`https://www.google.com/maps?q=${query}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    <div className="map-label"><span className="map-pin">⌖</span><div><strong>AB_Gadgets</strong><small>{site.address}</small></div></div>
  </div>
}
