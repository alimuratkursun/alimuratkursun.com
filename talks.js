// Talks and media, newest first (sorted automatically).
// type: paper = conference paper, seminar, lecture, panel, workshop, media = podcast / TV / interview
// date: 'YYYY-MM-DD' or 'YYYY-MM'; venue: event, host, city; url can be left out
// lang: 'tr' for talks given in Turkish (en = English translation of the title, tr = original Turkish title)
// den: optional one-line description; kind: label shown instead of the type's (e.g. 'Television' for a media item)
window.TALKS = [
{date:'2026-12-30',type:'panel',kind:'Panel (moderator)',venue:'Middle East: Order from Within, SETA',url:'https://www.youtube.com/watch?v=n7zpryrRqIQ',
 en:'Gulf Security Beyond Exclusive Dependence'},
{date:'2026-12-19',type:'paper',lang:'tr',venue:'International Conference on Israel and Jewish Studies',
 en:'Israel as a Spoiler and the Search for Regional Order in the Middle East', tr:'Bir Düzen Bozucu Aktör Olarak İsrail ve Ortadoğu’da Bölgesel Düzen Arayışları'},
{date:'2026-12-16',type:'paper',lang:'tr',venue:'2nd Marmara Political Science Congress',
 en:'Türkiye as a Non-Neutral Mediator', tr:'Tarafsız Olmayan Bir Arabulucu Olarak Türkiye'},
{date:'2026-12-11',type:'workshop',venue:'Istanbul Regional Security Forum',
 en:'Gaza and the Quest for Lasting Peace'},
{date:'2026-11-22',type:'paper',lang:'tr',venue:'5th International Hitit Security Studies Congress',
 en:'Moments that Shook the We-Image in Türkiye’s Security Memory and the Defence Industry', tr:'Türkiye’nin Güvenlik Hafızasında Biz-İmajını Sarsan Anlar ve Savunma Sanayii'},
{date:'2026-11-26',type:'seminar',lang:'tr',venue:'Filistin Okulu III, FSMVÜ ORDAM, Istanbul',
 en:'Israel’s Diplomatic Isolation from the International System', tr:'İsrail’in Uluslararası Sistemden Diplomatik İzolasyonu'},
{date:'2026-11-18',type:'panel',kind:'Panel (moderator)',venue:'Middle East: Order from Within, SETA',url:'https://www.youtube.com/watch?v=cELArG-wDHc',
 en:'Iran’s Postwar Strategy: Deterrence, Hormuz and Regional Order'},
{date:'2026-11-07',type:'workshop',venue:'TRT World Forum',
 en:'The Day After the War: Towards a New Security Architecture?'},
{date:'2026-11-03',type:'panel',kind:'Panel (moderator)',venue:'Middle East: Order from Within, SETA',url:'https://www.youtube.com/watch?v=RxVZqtAzMFE',
 en:'The Makkah Agreement and the Future of Collective Defence'},
{date:'2026-10-31',type:'paper',url:'https://www.bisav.org.tr/userfiles/yayinlar/e_kitap_371.pdf#page=17',lang:'tr',venue:'Symposium on Conservative Futures: Continuity, Crisis and Reconstruction in Political Thought, BİSAV',
 en:'Imagining the World beyond Western-Centrism: The Contributions of Turkish Nationalist-Conservatism to the Ontology of International Relations',
 tr:'Batı Merkezciliğin Ötesinde Bir Dünya Tahayyülü: Türk Milliyetçi-Muhafazakârlığının Uluslararası İlişkiler Ontolojisine Katkıları'},
{date:'2026-04-06',type:'media',lang:'tr',venue:'TALKS podcast, Türkiye Araştırmaları Vakfı',url:'https://open.spotify.com/episode/1YbOeAgAcQdpAflGlMgyQG',
 en:'From Romantic Discourse to Pragmatic Reality: The Organization of Turkic States', tr:'Romantik Söylemden Pragmatik Gerçekliğe: Türk Devletleri Teşkilatı',
 den:'A conversation on the Organization of Turkic States’ 2040 Vision and its turn towards a more pragmatic approach.'},
{date:'2026-01-15',type:'media',kind:'Television',lang:'tr',venue:'Küresel Bakış, Ekotürk TV',url:'https://www.youtube.com/watch?v=VlPykMM8IZM',
 en:'How Are Regional Equations Taking Shape?', tr:'Bölgesel Denklemler Nasıl Şekilleniyor?'},
{date:'2026-10-28',type:'panel',kind:'Panel (moderator)',venue:'Middle East: Order from Within, SETA',url:'https://www.youtube.com/watch?v=pmjZiFf6eAM',
 en:'A New Security Moment in the Middle East'},
{date:'2026-10-20',type:'media',venue:'The Insider, War on the Rocks',url:'https://warontherocks.com/episode/the-insider/48162/after-assad-the-turkey-israel-collision-course/',
 en:'After Assad: The Turkey-Israel Collision Course',
 den:'A conversation on the argument of “Shrinking Buffers”.'}
];
TALKS.sort((a,b)=>b.date.localeCompare(a.date));
// [plural, singular, link name (/talks/#papers)]
window.TTYPE = {
  paper:['Conference papers','Conference paper','papers'],
  seminar:['Seminars','Seminar','seminars'],
  lecture:['Lectures','Lecture','lectures'],
  panel:['Panels','Panel','panels'],
  workshop:['Workshops','Workshop','workshops'],
  media:['Media','Podcast','media']
};
window.tRow = t => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const k = t.kind || (TTYPE[t.type] || [t.type, t.type])[1];
  const p = t.date ? t.date.split('-').map(Number) : [];
  const me = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const d = p.length === 3 ? `${p[2]} ${me[p[1]-1]} ${p[0]}` : p.length === 2 ? `${me[p[1]-1]} ${p[0]}` : '';
  const ttl = s => t.url ? `<a href="${esc(t.url)}">${esc(s)}</a>` : esc(s);
  const head = `<h3>${ttl(t.en)}</h3>` + (t.lang === 'tr' ? `<p class="orig"><i lang="tr">${esc(t.tr)}</i> · In Turkish</p>` : '');
  return `<article class="row"><div class="m">${k}${d ? ' · ' + d : ''}</div>
<div>${head}<p class="ven">${esc(t.venue)}${t.url ? ' ↗' : ''}</p>${t.den ? `<p>${esc(t.den)}</p>` : ''}</div></article>`;
};
