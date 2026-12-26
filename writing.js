// Publications list, newest first. Add a new item at its place by date; home page and Publications page update.
// type: b = book, j = research article, c = commentary, a = analysis, r = policy report
// date: 'YYYY-MM-DD', 'YYYY-MM' or 'YYYY'; period: 'Nov–Dec 2026' shows instead of the date; forthcoming: true for not-yet-published items
// role (books only): 'author' or 'editor'; url can be left out
// doi: shown under the summary for journal articles
// role: 'editor' or 'prepared' (yayına hazırlayan); isbn: for books
// lang: 'tr' for pieces published only in Turkish (title = original, titleEn = English translation)
// titleTr / urlTr: Turkish version of a piece also published in English (kept for reference, not shown)
// pieces published on this site: url:'/<slug>/' and no outlet (copy sample-article/ to a folder named after the title)
// en: one-sentence summary; with: co-authors (co-editors for edited books); authors: full author list in published order (used in the CV); inBook/editors/pages: for book chapters
window.WRITING = [
{date:'2027',type:'b',role:'author',forthcoming:true,outlet:'Bristol University Press',
 title:'The Ties that Bind and Break: Ottoman-Turkish Socialization in the Middle Eastern Regional Society',
 en:"A study of the Middle East as a regional society and of Türkiye's socialisation within it, developed from doctoral research at Aberystwyth University."},
{date:'',type:'b',role:'editor',forthcoming:true,lang:'tr',outlet:'',
 title:'Türk Dünya Tahayyülü: Milliyetçi Muhafazakâr Entelijansiyada Uluslararası Fikri',
 titleEn:'The Turkish World Imaginary: The Idea of the International among Nationalist-Conservative Intellectuals',
 url:'https://x.com/alimuratkursun/status/2134548938396979593',
 en:'An edited volume on how the nationalist-conservative intelligentsia in Türkiye has imagined the world and international order.'},
{date:'2026-12-07',type:'a',lang:'tr',outlet:'Ortadoğu Analiz 22(145)',
 title:'Bölgesel Sahiplenme ve Dönüşen Ortadoğu Düzeni',
 titleEn:'Regional Ownership and the Transforming Middle East Order',
 url:'https://orsam.org.tr/dergi/ortadogu-analiz-kasim-aralik-cilt22-sayi145/',
 en:'Regional ownership as the basis of a more inclusive Middle East order, in which regional states take responsibility for their own problems through negotiation rather than imposed solutions.'},
{date:'2026-09-07',type:'c',outlet:'War on the Rocks',
 title:'Shrinking Buffers: Why Turkey and Israel Are on a Collision Course',
 url:'https://warontherocks.com/shrinking-buffers-why-turkey-and-israel-are-on-a-collision-course/',
 en:'How the narrowing of regional buffers is bringing Türkiye and Israel into direct strategic competition.'},
{date:'2026-06-30',type:'r',outlet:'SETA',
 title:'European Security at a Crossroads: Diverging Threats, Military Realities, and NATO 2026',
 url:'https://www.setav.org/en/european-security-at-a-crossroads-diverging-threats-military-realities-and-nato-2026',
 with:'Mehmet Salah Devrim',
 en:"Europe's shared stance on Russia masks three distinct sub-regional security outlooks; capacity, not threat perception alone, shapes force structures as the continent moves toward a managed reduction of its dependence on the United States."},
{date:'2026-03-04',type:'c',lang:'tr',outlet:'SETA',
 title:'İran Müdahalesi Avrupa’yı ve Transatlantik İlişkileri Nasıl Dönüştürüyor?',
 titleEn:'How Is the Iran Intervention Transforming Europe and Transatlantic Relations?',
 url:'https://www.setav.org/iran-mudahalesi-avrupayi-ve-transatlantik-iliskileri-nasil-donusturuyor',
 en:"The US-Israeli strike on Iran exposed fault lines in the transatlantic alliance: European capitals largely fell in behind Washington and set aside their normative-power stance, while turning toward hard power amid continued fragmentation within the EU."},
{date:'2026-02-20',type:'c',outlet:'SETA',
 title:'In the Aftermath of Munich: Wrecking-Ball Politics and the New Reality',
 url:'https://www.setav.org/en/in-the-aftermath-of-munich-wrecking-ball-politics-and-the-new-reality',
 titleTr:'Münih’in Ardından: Yıkım Siyaseti ve Yeni Gerçeklik',
 urlTr:'https://www.setav.org/munihin-ardindan-yikim-siyaseti-ve-yeni-gerceklik',
 en:'The 62nd Munich Security Conference confirmed the passing of the post-war rules-based order and the rise of transactional politics, opening room for Türkiye and the Global South to act as independent players.'},
{date:'2026-02-06',type:'a',outlet:'SETA',
 title:"The Dissolution of the Rules-based Order: The Global Age of Normlessness and Türkiye's Strategic Role",
 url:'https://www.setav.org/en/the-dissolution-of-the-rules-based-order-the-global-age-of-normlessness-and-turkiyes-strategic-role',
 en:"As power politics displaces rules in world affairs, Türkiye's strategic autonomy and multi-directional diplomacy become a necessity, making Ankara one of the founding actors of the emerging order."},
{date:'2026-02-02',type:'c',outlet:'War on the Rocks',
 title:"The Middle East's Westphalian Moment? From Chaos to Realism",
 url:'https://warontherocks.com/the-middle-easts-westphalian-moment-from-chaos-to-realism/',
 en:"The collapse of externally imposed orders has opened a belated process of state formation in the Middle East; Western policymakers should engage the region's powers as independent actors rather than try to reshape the region."},
{date:'2026-01-07',type:'c',outlet:'TRT World',
 title:'As the world turns into a ‘diplomatic bazaar’, who will speak for the voiceless in 2026?',
 url:'https://www.trtworld.com/article/ccf6ca715385',
 en:'Frozen conflicts, moral fatigue and power politics are reshaping the world order; only courageous leadership and the rise of moral powers may give the voiceless a platform.'},
{date:'2025-12-18',type:'c',outlet:'Daily Sabah',
 title:'Strategic solitude: Why Europe cannot rescue liberal order',
 url:'https://www.dailysabah.com/opinion/op-ed/strategic-solitude-why-europe-cannot-rescue-liberal-order',
 en:"Europe's isolation is largely of its own making: with Washington stepping back from European security and the Global South wary of Europe's selective stance on Gaza, Ukraine and Syria, calls to rescue the liberal order are unlikely to succeed."},
{date:'2020',type:'j',outlet:'All Azimuth 9(1), 83–104',doi:'10.20991/allazimuth.541258',
 title:'Deconstructing the Sykes-Picot Myth: Frontiers, Boundaries, Borders and the Evolution of Ottoman Territoriality',
 url:'https://doi.org/10.20991/allazimuth.541258',
 en:"Questions the mythologised place of Sykes-Picot by tracing how Ottoman territoriality evolved through frontiers, boundaries and borders, and argues that the agreement was only one complementary part of a much longer process of Middle Eastern border formation."},
{date:'2019',type:'j',outlet:'International Politics 56(4), 477–494',doi:'10.1057/s41311-018-0153-1',authors:'Emel Parlar Dal, Ali Murat Kurşun and Hakan Mehmetcik',with:'Emel Parlar Dal and Hakan Mehmetcik',
 title:'Decoding Turkey’s institutional accommodation in the changing international order: the UN and G20 cases',
 url:'https://doi.org/10.1057/s41311-018-0153-1',
 en:"Draws on T.V. Paul's notion of institutional accommodation to assess how Türkiye has adjusted to US-led global governance in the UN and the G20."},
{date:'2018-09',type:'j',outlet:'Third World Quarterly 39(9), 1770–1790',doi:'10.1080/01436597.2018.1438182',authors:'Emel Parlar Dal and Ali Murat Kurşun',with:'Emel Parlar Dal',
 title:'Turkey’s global governance strategies at the UN compared to the BRICS (2008–2014): clarifying the motivation–contribution nexus',
 url:'https://doi.org/10.1080/01436597.2018.1438182',
 en:"Compares Türkiye's contribution to the UN system with that of the BRICS between 2008 and 2014 and identifies a gap between its global governance ambitions and its financial and personnel contributions."},
{date:'2018',type:'j',outlet:'Perceptions 23(1), 63–94',authors:'Emel Parlar Dal, Ali Murat Kurşun and Hakan Mehmetcik',with:'Emel Parlar Dal and Hakan Mehmetcik',
 title:'Assessing the Role of Trade in the Formation of Turkey’s Civilian Power in Africa',
 url:'https://dergipark.org.tr/en/pub/perception/article/624456',
 en:"Examines how trade has shaped the civilian character of Türkiye's power in sub-Saharan Africa since the 2000s."},
{date:'2018',type:'b',role:'editor',outlet:'Springer',authors:'Özden Zeynep Oktav, Emel Parlar Dal and Ali Murat Kurşun',with:'Özden Zeynep Oktav and Emel Parlar Dal',
 title:'Violent Non-state Actors and the Syrian Civil War: The ISIS and YPG Cases',
 url:'https://www.springer.com/gb/book/9783319675275',
 en:"An edited volume on the actorness, power and effectiveness of ISIS and the YPG in the Syrian civil war, and on how regional and global actors responded to them."},
{date:'2018',type:'ch',outlet:'Springer',with:'Özden Zeynep Oktav and Emel Parlar Dal',
 inBook:'Violent Non-state Actors and the Syrian Civil War: The ISIS and YPG Cases',pages:'1–31',authors:'Özden Zeynep Oktav, Emel Parlar Dal and Ali Murat Kurşun',
 title:'Reframing and Reassessing the VNSAs in Syrian Conflict: An Introduction',
 en:"Introduces the volume's framework for analysing ISIS and the YPG as new-generation violent non-state actors."},
{date:'2018',type:'ch',outlet:'Palgrave Macmillan',with:'Emel Parlar Dal',
 inBook:'Middle Powers in Global Governance: The Rise of Turkey',editors:'Emel Parlar Dal',pages:'115–132',authors:'Ali Murat Kurşun and Emel Parlar Dal',
 title:'Turkey in the UN Funding System: A Comparative Analysis with the BRICS Countries (2010–2013)',
 url:'https://link.springer.com/chapter/10.1007/978-3-319-72365-5_6',
 en:"Compares Türkiye's voluntary funding of UN agencies with that of the BRICS and highlights global health and humanitarian relief as its niche areas."},
{date:'2018',type:'ch',outlet:'Palgrave Macmillan',with:'Emel Parlar Dal',
 inBook:'Middle Powers in Global Governance: The Rise of Turkey',editors:'Emel Parlar Dal',pages:'163–184',authors:'Emel Parlar Dal and Ali Murat Kurşun',
 title:'Assessing Turkey’s New Global Governance Strategies: The G20 Example',
 url:'https://www.springerprofessional.de/en/assessing-turkey-s-new-global-governance-strategies-the-g20-exam/15731258',
 en:"Analyses Türkiye's changing priorities and preferences within the G20 and its role in the forum's institutional sub-system."},
{date:'2017',type:'j',outlet:'Global Policy 8(2), 191–201',doi:'10.1111/1758-5899.12405',authors:'Ali Murat Kurşun and Emel Parlar Dal',with:'Emel Parlar Dal',
 title:'An Analysis of Turkey’s and BRICS’ Voting Cohesion in the UN General Assembly during 2002–2014',
 url:'https://doi.org/10.1111/1758-5899.12405',
 en:"Analyses Türkiye's voting in the UN General Assembly between 2002 and 2014 in comparison with the BRICS, pointing to its in-between, dual foreign policy role."},
{date:'2017-05',type:'j',lang:'tr',outlet:'Marmara Üniversitesi Siyasal Bilimler Dergisi 5 (special issue), 17–31',authors:'Emel Parlar Dal and Ali Murat Kurşun',with:'Emel Parlar Dal',
 title:'Hazar Bölgesinde Rusya ve AB Ekonomi-Politik Çekişmesi ve “Ukrayna” Faktörü',
 titleEn:'The Russia–EU Political-Economic Rivalry in the Caspian Region and the “Ukraine” Factor',
 url:'https://dergipark.org.tr/en/pub/marusbd/article/316232',
 en:"Examines the political-economic rivalry between Russia and the EU in the Caspian region and its energy projects in light of the Ukraine crisis."},
{date:'2016',type:'j',outlet:'International Journal 71(4), 608–629',doi:'10.1177/0020702016686382',authors:'Emel Parlar Dal and Ali Murat Kurşun',with:'Emel Parlar Dal',
 title:'Assessing Turkey’s middle power foreign policy in MIKTA: Goals, means, and impact',
 url:'https://doi.org/10.1177/0020702016686382',
 en:"Assesses Türkiye's middle power capacity within MIKTA through an analytical triad of goals, means and impact."},
{date:'2016',type:'b',role:'editor',lang:'tr',outlet:'Taş Mektep Yayınları / ORDAF',authors:'Ali Okumuş and Ali Murat Kurşun',with:'Ali Okumuş',isbn:'978-605-65628-8-4',
 title:'Osmanlı’dan Cumhuriyet’e Toplum ve Siyaset',
 titleEn:'Society and Politics from the Ottoman Empire to the Republic',
 en:"An edited volume on society and politics in the passage from the Ottoman Empire to the Republic of Türkiye."},
{date:'2014',type:'b',role:'prepared',lang:'tr',outlet:'Taş Mektep Yayıncılık / ORDAF',
 title:'Osmanlı-İran Sınırından Anılar: Türk-İran Hudutlarında Neler Gördüm / 1913–1914 Türk-İran Sınır Çizimi',
 titleEn:'Memoirs from the Ottoman–Iranian Border: What I Saw on the Turkish–Iranian Frontier / The Turco-Persian Boundary Delimitation of 1913–1914',
 en:"An edition, with an introductory study, of the accounts by Aziz Samih İlter and C. H. D. Ryder of the delimitation of the Ottoman–Iranian border in 1913–1914."},
{date:'2026-08-24',type:'c',lang:'tr',outlet:'ORDAF',
 title:"Türkiye Nasıl Bir Ortadoğu Bölgesel Düzeni İstiyor?",
 titleEn:"What Kind of Regional Order Does Türkiye Want in the Middle East?",
 url:'https://ordaf.org/turkiye-nasil-bir-ortadogu-bolgesel-duzeni-istiyor/',
 en:"As the US-led regional order unravels, sets out the state-centred order Türkiye favours: a state monopoly on violence, regional ownership of security, the containment of Israel and a transactional relationship with the West."},
{date:'2026-03-17',type:'c',lang:'tr',outlet:'ORDAF',
 title:"İran Krizi ve Türkiye’nin Diplomatik Rasyonalitesi: Normsuzluk Çağında İtidal",
 titleEn:"The Iran Crisis and Türkiye’s Diplomatic Rationality: Restraint in an Age of Normlessness",
 url:'https://ordaf.org/iran-krizi-ve-turkiyenin-diplomatik-rasyonalitesi-normsuzluk-caginda-itidal/',
 en:"Reads the US and Israeli intervention in Iran as a sign of the turn to raw power politics, and presents Türkiye’s measured, multi-track diplomacy as the kind of responsible conduct a post-war settlement will need."},
{date:'2026-01-09',type:'c',lang:'tr',outlet:'ORDAF',
 title:"Tarih Neden Yaramazlığı Sever?",
 titleEn:"Why Does History Love Mischief?",
 url:'https://ordaf.org/tarih-neden-yaramazligi-sever/',
 en:"Argues that the post-1945 “age of law” is ending as diplomacy moves from written texts to images and direct appeals to publics, and that such upheavals have often moved history forward rather than into a dark age."},
{date:'2025-12-06',type:'c',lang:'tr',outlet:'ORDAF',
 title:"Washington’ın Yeni Kodları: Avrupa İçin Medeniyet Silinmesi, Türkiye İçin Fırsat",
 titleEn:"Washington’s New Codes: Civilisational Erasure for Europe, an Opportunity for Türkiye",
 url:'https://ordaf.org/washingtonin-yeni-kodlari-avrupa-icin-medeniyet-silinmesi-turkiye-icin-firsat/',
 en:"Reads the December 2025 US National Security Strategy as a turn from liberal internationalism to transactional interest, one that presses Europe while opening room for Türkiye’s independent foreign policy."},
{date:'2025-11-17',type:'c',lang:'tr',outlet:'ORDAF',
 title:"Uygarlık Zırhı Delindiğinde: Saraybosna’dan Gazze’ye “Öteki”nin Avı",
 titleEn:"When the Armour of Civilisation Is Pierced: Hunting the “Other” from Sarajevo to Gaza",
 url:'https://ordaf.org/uygarlik-zirhi-delindiginde-saraybosnadan-gazzeye-otekinin-avi/',
 en:"Links the reported Sarajevo “sniper safaris” to a longer pattern, from colonial human zoos to Gaza, in which Western elites’ civilised restraint applies to insiders and is withheld from the “Other”."},
{date:'2025-04-27',type:'c',lang:'tr',outlet:'ORDAF',
 title:"Türk Dünyası Bir Uluslararası Toplum Oluşturabilir mi?",
 titleEn:"Can the Turkic World Form an International Society?",
 url:'https://ordaf.org/turk-dunyasi-bir-uluslararasi-toplum-olusturabilir-mi/',
 en:"Argues that Turkic states need a shared sense of “we-ness”, not only political and technical cooperation, to build a Turkic international society."},
{date:'2025-03-03',type:'c',lang:'tr',outlet:'ORDAF',
 title:"Zelenski’nin Kılık Kıyafeti ve Uluslararası Toplumun Uygarlık Standardı",
 titleEn:"Zelensky’s Attire and International Society’s Standard of Civilisation",
 url:'https://ordaf.org/zelenskinin-kilik-kiyafeti-ve-uluslararasi-toplumun-uygarlik-standardi/',
 en:"Uses the row over Zelensky’s clothing at the White House to show how a selectively applied standard of civilisation still marks who belongs in international society."}
];
// Newest first, forthcoming items on top, whatever order they are entered in
WRITING.sort((a,b)=>(b.forthcoming?1:0)-(a.forthcoming?1:0)||b.date.localeCompare(a.date));
// Category order on the Publications page; [plural, singular, link name (/publications/#books)]
window.WTYPE = {
  b:['Books','Book','books'],
  j:['Research articles','Research article','articles'],
  ch:['Book chapters','Book chapter','chapters'],
  c:['Commentary','Commentary','commentary'],
  a:['Analysis','Analysis','analysis'],
  r:['Policy reports','Policy report','reports']
};
window.wRow = w => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const t = WTYPE[w.type];
  const p = w.date ? w.date.split('-').map(Number) : [];
  let d;
  if (w.period) d = w.period;
  else if (w.forthcoming) d = p[0] ? 'Forthcoming ' + p[0] : 'Forthcoming';
  else if (p.length < 3) d = String(p[0]);
  else d = p[2] + ' ' + ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][p[1]-1] + ' ' + p[0];
  const role = w.role === 'editor' ? ' (editor)' : w.role === 'prepared' ? ' (prepared for publication)' : '';
  const ext = /^https?:/.test(w.url || '');
  const out = w.outlet ? esc(w.outlet) + (ext ? ' ↗' : '') : '';
  const a = (u, s) => u ? `<a href="${esc(u)}">${esc(s)}</a>` : esc(s);
  // Turkish-only pieces: translated title, then the original with a language note
  const title = w.lang === 'tr'
    ? `<h3>${a(w.url, w.titleEn || w.title)}</h3><p class="orig"><i lang="tr">${esc(w.title)}</i> · In Turkish</p>`
    : `<h3>${a(w.url, w.title)}</h3>`;
  // co-authors (with) are kept in the data for the CV but not shown on the site
  const credit = (w.inBook ? `In <i>${esc(w.inBook)}</i>${w.editors ? ', ed. ' + esc(w.editors) : ''}${w.pages ? ', pp. ' + esc(w.pages) : ''}` : '');
  return `<article class="row"><div class="m">${t[1]}${role} · ${d}<b>${out}</b></div>
<div>${title}${credit ? `<p class="orig">${credit}</p>` : ''}<p>${esc(w.en)}</p>${w.doi ? `<p class="orig">DOI <a href="https://doi.org/${esc(w.doi)}">${esc(w.doi)}</a></p>` : ''}</div></article>`;
};
