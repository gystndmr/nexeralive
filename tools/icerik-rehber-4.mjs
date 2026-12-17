// Rehber (EN): Kadıköy ve Erenköy'de kentsel dönüşüm — malikler için süreç. 7 Aralık 2026.
// TR karşılığı: /kadikoy-kentsel-donusum/ (tools/sayfalar.mjs; hreflang tools/bas-etiketleri.mjs PAIRS ile).
// Yalnızca sitedeki TR rehberlerde ve tools/projeler.json'da zaten doğrulanmış bilgiler kullanıldı; fiyat, daire tipi, teslim tarihi yok.
const MEV = n => `https://www.mevzuat.gov.tr/MevzuatMetin/1.5.${n}.pdf`;
const C_EN = [['Guides', 'https://nexeralive.com/en/guides/']];
const GUNCEL4 = '2026-12-07';

export const DONUSUM_EN = {
  slug: 'urban-renewal-in-kadikoy-and-erenkoy', path: '/en/guides/urban-renewal-in-kadikoy-and-erenkoy/', alt: '/kadikoy-kentsel-donusum/', type: 'article', updated: GUNCEL4, published: GUNCEL4, amac: 'donusum', crumbs: C_EN,
  related: ['choosing-an-urban-renewal-contractor', 'title-deed-checklist', 'total-cost-of-buying-property-in-turkey'],
  kicker: 'GUIDE · URBAN RENEWAL', title: 'Urban Renewal in Kadıköy and Erenköy, Istanbul: How It Works for Building Owners', h1: 'Urban renewal in Kadıköy <span>and Erenköy.</span>',
  desc: 'How urban renewal (kentsel dönüşüm, Law No. 6306) works for building owners in Kadıköy and Erenköy, Istanbul: risky-building assessment, owners’ decision, flat-for-land contract, demolition, permit, construction and handover.',
  lead: 'Kadıköy is one of the Istanbul districts where urban renewal is most intense. From Erenköy to Göztepe, Suadiye and Caddebostan, much of the apartment stock was built before today’s earthquake regulations. This guide explains the steps an owner goes through, in plain English.',
  answer: 'Urban renewal of a single building in Kadıköy usually runs under Law No. 6306: one owner applies for a risky-building assessment by a Ministry-licensed institution, the result is annotated on the title deed and notified to the owners (who can object within the legal period), the owners decide on the new project by the majority set in the Law rather than unanimously, and a flat-for-land (kat karşılığı) contract is signed before a notary. The building is then vacated and demolished, a building permit is obtained, construction runs under a licensed building-inspection firm, and flats are handed over after the occupancy permit (iskân). In Kadıköy the economics depend mainly on the parcel’s zoning rights, existing built area, parking and setback rules, and whether neighbouring parcels can be merged.',
  body: `
<h2>What shapes urban renewal in Kadıköy</h2>
<ul>
<li><b>Zoning and floor-area ratio:</b> the size of the new building is set by the parcel’s floor-area ratio (emsal, KAKS) and plan notes. Two parcels on the same street can have different rights.</li>
<li><b>Existing built area:</b> many Kadıköy buildings were built above today’s floor-area ratio. How existing rights are treated directly affects what each owner receives.</li>
<li><b>Parking and setbacks:</b> current parking requirements and garden setbacks make design harder, especially on narrow parcels.</li>
<li><b>Merging parcels:</b> joining a neighbouring parcel can mean a more efficient design, better parking and more valuable flats.</li>
</ul>
<h2>Erenköy</h2>
<p>Erenköy combines garden mansions (köşk), tree-lined streets and quiet apartment blocks close to Bağdat Avenue. Renewal there works best with a restrained façade language that respects the street, a careful reading of each parcel’s zoning rights and plan notes, and flat layouts balanced against parking and garden setbacks.</p>
<h2>The process step by step</h2>
<ol>
<li><b>Preliminary review.</b> Zoning status, floor-area ratio, plan notes, setbacks and parking conditions are checked from the address or block/parcel number to estimate the size of the new building.</li>
<li><b>Risky-building assessment.</b> Under Law No. 6306 the process starts when the building is found to be “risky”. The assessment is carried out by institutions licensed by the Ministry of Environment, Urbanisation and Climate Change. One owner can apply; the others do not need to agree.</li>
<li><b>Annotation and notification.</b> Once the report is approved, a risky-building annotation is entered on the title deed and the owners are notified. Owners can object to the report within the legal period.</li>
<li><b>Owners’ decision.</b> For risky buildings, owners decide on the new project by the majority set in the Law; unanimity is not required. Confirm the current majority and the procedure for minority shares with your lawyer before the meeting.</li>
<li><b>Flat-for-land contract.</b> The agreement is made official by a flat-for-land construction contract signed before a notary (düzenleme şeklinde). It should state delivery dates, late-delivery penalties, guarantees, a specification list, the allocation of flats and at which stages land shares are transferred. See our <a href="/en/guides/choosing-an-urban-renewal-contractor/">contractor checklist</a>.</li>
<li><b>Vacating and demolition.</b> The building is vacated, utility subscriptions are closed and it is demolished with a demolition permit. Eligible owners and tenants can apply for rent assistance under the Ministry’s rules.</li>
<li><b>Project and building permit.</b> Soil survey and architectural, structural, mechanical and electrical projects are prepared and the municipality issues the building permit.</li>
<li><b>Construction.</b> Works are supervised by a licensed building-inspection firm under Law No. 4708; owners can ask for site reports.</li>
<li><b>Occupancy permit and handover.</b> When the building is complete, the occupancy permit (iskân) is obtained, the property moves to condominium ownership under Law No. 634, and the new flats are handed over.</li>
</ol>
<h2>How long does it take?</h2>
<p>The total time depends on the assessment, how quickly owners agree and the permit process. In practice, the most time is usually lost at the agreement stage; a transparent allocation table and a clear contract shorten it noticeably.</p>
<h2>Costs and VAT</h2>
<p>For new homes delivered in urban-renewal projects within the scope of Law No. 6306, a reduced VAT rate applies to the first 150 m² net; details and the other purchase costs are in our <a href="/en/guides/total-cost-of-buying-property-in-turkey/">total-cost guide</a>.</p>
<h2>NEXERA in Erenköy</h2>
<p>NEXERA İnşaat develops residential and urban-renewal projects on Istanbul’s Asian side. Its urban-renewal project is in Erenköy, Kadıköy, where NEXERA is a <b>partner</b>. The parcel area is <b>999.03 m²</b>; the planned building has <b>28 independent units</b> on 2 basements + ground + 8 floors. The project is at the <b>pre-construction</b> stage and the risky-building process under Law No. 6306 is ongoing. <b>No units are on sale</b>; prices, unit types and a delivery date have not been announced.</p>
<p>If you own a building in Kadıköy or Erenköy, you can ask for a free preliminary review of its zoning status, floor-area ratio and renewal options using the form below.</p>`,
  sources: [
    ['Law No. 6306 on the Transformation of Areas under Disaster Risk (Turkish)', MEV(6306)],
    ['Law No. 4708 on Building Inspection (Turkish)', MEV(4708)],
    ['Law No. 634 on Condominium (Turkish)', MEV(634)],
    ['Ministry of Environment, Urbanisation and Climate Change', 'https://www.csb.gov.tr/']
  ]
};
