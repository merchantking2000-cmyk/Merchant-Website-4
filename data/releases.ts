export type ReleaseStatus = 'out' | 'upcoming'

export interface Release {
  slug:         string
  num:          string
  title:        string
  feat:         string | null
  date:         string
  dateISO:      string
  status:       ReleaseStatus
  artwork:      string
  theme:        string
  // Per-release streaming links (ONErpm from Merchant_Links.pdf; others from Press Kit Memo)
  onerpm:       string
  spotify:      string
  apple:        string
  youtube:      string
  youtubeEmbed: string | null
  tidal:        string
  audiomack:    string
  amazon:       string
  deezer:       string
  soundcloud:   string
  short:        string
  long:         string
  sync:         string
  schemaDesc:   string
}

// Base platform URLs — all verified against Merchant_Links.pdf and Press Kit Memo
const YT      = 'https://www.youtube.com/@MusicalyMerchant'
const SPOTIFY = 'https://open.spotify.com/artist/75szoNxRkd98jdp3S59vSB'
const TIDAL   = 'https://tidal.com/@musicalymerchant'
const AUDIO   = 'https://audiomack.com/musicalymerchant'
const DEEZER  = 'https://www.deezer.com/search/Merchant%20%28reggae%20artist%29'
const AMAZON  = 'https://www.amazon.com/music/player/artists/B092DS4W9Y/merchant'
const SC      = 'https://soundcloud.com/musicalymerchant'

export const RELEASES: Release[] = [
  {
    slug:         'found-love',
    num:          '01',
    title:        'Found Love',
    feat:         null,
    date:         '17 April 2026',
    dateISO:      '2026-04-17',
    status:       'out',
    artwork:      '/assets/artwork/found-love.jpg',
    theme:        'Romantic · Adult Contemporary · Reggae',
    // Found Love — verified ONErpm smart link from Merchant_Links.pdf
    onerpm:       'https://onerpm.link/merchant-FoundLove',
    spotify:      SPOTIFY,
    // Apple Music single URL confirmed in Press Kit Memo
    apple:        'https://music.apple.com/us/album/found-love-single/1890242889',
    youtube:      YT,
    youtubeEmbed: '24BM4S_-7sk',   // Confirmed: Merchant_Links.pdf + Press Kit Memo
    tidal:        TIDAL,
    audiomack:    AUDIO,
    amazon:       AMAZON,
    deezer:    DEEZER,
    soundcloud:   SC,
    short:   'A song about returning to love after love has failed catastrophically. Built from memory, not melody — the chorus repeats because she needs to hear it more than once.',
    long:    "Merchant opens the 2026 campaign not with declaration but with recovery. Found Love addresses a woman damaged by past betrayal — someone who, in the lyric's most unguarded moment, admits to having contemplated ending her life. He enters this wreckage with complete emotional transparency, offering the vow: let me give you special treatment and fulfill all your needs. The repetition of the chorus functions not as a pop hook but as a psychological tether — slowly coaxing a traumatized partner back into trust. Recorded at Penthouse Studio Kingston, mixed and mastered at Anchors by Shane Brown.",
    sync:    'Tourism, hospitality, premium travel, summer-romance trailers, fashion edits. Adult-contemporary tempo with reggae phrasing.',
    schemaDesc: "Found Love is the first single of Merchant's 2026 campaign — an adult-contemporary reggae record about emotional recovery and returning to trust after betrayal.",
  },
  {
    slug:         'repatriation',
    num:          '02',
    title:        'Repatriation',
    feat:         null,
    date:         '01 May 2026',
    dateISO:      '2026-05-01',
    status:       'out',
    artwork:      '/assets/artwork/repatriation.png',
    theme:        'Roots · Historical Justice · Heritage',
    onerpm:       'https://onerpm.link/Merchant-Repatriation',
    spotify:      SPOTIFY,
    apple:        'https://music.apple.com/us/artist/merchant/1890242889',
    youtube:      YT,
    youtubeEmbed: null,
    tidal:        TIDAL,
    audiomack:    AUDIO,
    amazon:       AMAZON,
    deezer:    DEEZER,
    soundcloud:   SC,
    short:   'A roots-forward indictment built on the demand for compensation owed. Pulls Garvey, Marley, Mandela, Martin Luther King, Malcolm X, Steve Biko, and Rosa Parks into a single covenantal lineage.',
    long:    "The second single does not address private grief. It addresses a generational wound. Opening with the demand — what happen to di compensation we dem fi give we back — Merchant eschews metaphor for direct indictment. He invokes Marcus Garvey, Bob Marley, Nelson Mandela, Martin Luther King, Malcolm X, Steve Biko, and Rosa Parks as a single unbroken covenantal line. The bridge pivots into eschatological certainty: di heights of di wicked a go fall. Controlled, righteous fury that refuses self-pity or false comfort.",
    sync:    'Pan-African documentary, heritage programming, civil rights retrospective, diaspora cultural broadcast.',
    schemaDesc: "Repatriation is a roots-reggae indictment demanding historical justice, invoking Garvey, Marley, Mandela, King, Malcolm X, and Biko in a single covenantal lineage.",
  },
  {
    slug:         'brighter-days',
    num:          '03',
    title:        'Brighter Days',
    feat:         null,
    date:         '19 May 2026',
    dateISO:      '2026-05-19',
    status:       'upcoming',
    artwork:      '/assets/artwork/brighter-days.png',
    theme:        'Resilience · Sync · Aspirational',
    onerpm:       'https://onerpm.link/Merchant-BrighterDays',
    spotify:      SPOTIFY,
    apple:        'https://music.apple.com/us/artist/merchant/1890242889',
    youtube:      YT,
    youtubeEmbed: null,
    tidal:        TIDAL,
    audiomack:    AUDIO,
    amazon:       AMAZON,
    deezer:    DEEZER,
    soundcloud:   SC,
    short:   "The hustle record stripped of luxury branding. Locates its argument inside self-doubt rather than success. The pre-chorus delivers the diagnosis: without confidence you're twice defeated.",
    long:    "Brighter Days occupies the difficult, unglamorous middle ground of any artist's journey — the period characterized by sluggish progress and the creeping temptation of surrender. Merchant provides an acute diagnosis: without confidence you're twice defeated. The track acknowledges the reality of specific, lived ridicule — dem a think say you not good enough — before delivering the quiet, matter-of-fact reversal: people looking up. A hustle anthem stripped of luxury branding, focused entirely on the internal mechanism of resilience.",
    sync:    'Athletic campaigns, comeback stories, financial services advertising, working-life brand narratives. Performs as ambient confidence under voiceover.',
    schemaDesc: "Brighter Days is a reggae resilience anthem built around the internal mechanism of perseverance — stripped of luxury branding and focused on self-doubt overcome.",
  },
  {
    slug:         'vision-this-morning',
    num:          '04',
    title:        'Vision This Morning',
    feat:         'Yetem',
    date:         '22 May 2026',
    dateISO:      '2026-05-22',
    status:       'upcoming',
    artwork:      '/assets/artwork/vision-this-morning.png',
    theme:        'Pan-African · Rastafari · Cultural',
    onerpm:       'https://onerpm.link/Merchant-VisionThisMorning',
    spotify:      SPOTIFY,
    apple:        'https://music.apple.com/us/artist/merchant/1890242889',
    youtube:      YT,
    youtubeEmbed: null,
    tidal:        TIDAL,
    audiomack:    AUDIO,
    amazon:       AMAZON,
    deezer:    DEEZER,
    soundcloud:   SC,
    short:   "Written as prophecy received at dawn. Yetem's verse opens the record geographically — Ghana, Ethiopia, Tanzania, Egypt, Sudan — turning it into a Pan-African roll call rather than abstraction.",
    long:    "This collaboration is framed as literal prophecy, received at dawn. Merchant holds the Rastafari grammar throughout. Yetem's verse opens the song's geography — Ghana, Ethiopia, Tanzania, Egypt, Sudan — turning the record into a Pan-African roll call that carries the music past its Caribbean origin. The bridge poses the song's question directly: how can you be contented, when Africa keeps calling you? A sincere geographic and spiritual statement, not a marketing collaboration.",
    sync:    "Pan-African documentary, Afro-Caribbean storytelling, travel programming, cultural broadcast, heritage and identity series. Yetem's verse opens African-territory placement opportunities.",
    schemaDesc: "Vision This Morning is a prophecy-framed reggae collaboration with Yetem, building a Pan-African covenantal geography from Ghana and Ethiopia through the Caribbean.",
  },
  {
    slug:         'jah-is-king',
    num:          '05',
    title:        'Jah Is King',
    feat:         null,
    date:         '17 July 2026',
    dateISO:      '2026-07-17',
    status:       'upcoming',
    artwork:      '/assets/artwork/jah-is-king.png',
    theme:        'Faith · Roots · Heritage',
    onerpm:       'https://onerpm.link/Merchant-JahIsKing',
    spotify:      SPOTIFY,
    apple:        'https://music.apple.com/us/artist/merchant/1890242889',
    youtube:      YT,
    youtubeEmbed: null,
    tidal:        TIDAL,
    audiomack:    AUDIO,
    amazon:       AMAZON,
    deezer:    DEEZER,
    soundcloud:   SC,
    short:   "The roots-reggae thesis statement of the campaign. Opens with the diagnosis: people don't knowledge of the past, they just junk culture. Testimony from inside the tradition.",
    long:    "Jah Is King is the record that most clearly answers where Merchant has arrived. It opens with an unsparing diagnosis of cultural amnesia — people don't knowledge of the past, they just junk culture — and builds from there into testimony. The chorus becomes the heart: hear Jah children calling, Babylon keep on falling. Patience and prophecy becoming one. This is Rastafari grammar spoken by a man who grew up inside it — through his uncle Derrick Parker's household, through Water House, through the conscious circle of Portmore.",
    sync:    'Faith-adjacent documentary, Rastafari cultural programming, Ethiopian and Caribbean public broadcasting, heritage and identity series.',
    schemaDesc: "Jah Is King is Merchant's roots-reggae thesis statement — a Rastafari-grounded record diagnosing cultural amnesia and speaking testimony from inside the tradition.",
  },
  {
    slug:         'through-the-ghetto',
    num:          '06',
    title:        'Through The Ghetto',
    feat:         null,
    date:         '21 August 2026',
    dateISO:      '2026-08-21',
    status:       'upcoming',
    artwork:      '/assets/artwork/through-the-ghetto.png',
    theme:        'Documentary · Social Realism · Kingston',
    onerpm:       'https://onerpm.link/Merchant-ThroughTheGhetto',
    spotify:      SPOTIFY,
    apple:        'https://music.apple.com/us/artist/merchant/1890242889',
    youtube:      YT,
    youtubeEmbed: null,
    tidal:        TIDAL,
    audiomack:    AUDIO,
    amazon:       AMAZON,
    deezer:    DEEZER,
    soundcloud:   SC,
    short:   'Names specific Kingston communities — Tivoli, Craig Town, August Town, Papine, Waterhouse, Riverton, Hundred Lane — and refuses the poverty-porn register. Documentary witness without self-pity.',
    long:    "Through The Ghetto is Merchant at his most reportorial. The song names specific Kingston communities — Tivoli, Craig Town, August Town, Papine, Waterhouse, Seaview, Riverton, Hundred Lane — nine specific communities named because the political machinery treats them as invisible. The spoken intro stops the room: hey you leaders, why your die-hearted supporters living in tenements? This is a man documenting the geography that made him, with the precision that comes from having lived it.",
    sync:    'Documentary cold-opens, urban-set drama, social-issue reportage, NGO and journalism vehicles, music documentary B-roll.',
    schemaDesc: "Through The Ghetto is a documentary reggae record naming specific Kingston communities with reportorial precision and without poverty-porn aesthetics.",
  },
  {
    slug:         'struggle-is-real',
    num:          '07',
    title:        'The Struggle Is Real',
    feat:         'WASP',
    date:         '18 September 2026',
    dateISO:      '2026-09-18',
    status:       'upcoming',
    artwork:      '/assets/artwork/struggle-is-real.jpg',
    theme:        'Survival · Household · Economic Realism',
    onerpm:       'https://onerpm.link/Merchant-TheStruggleIsReal',
    spotify:      SPOTIFY,
    apple:        'https://music.apple.com/us/artist/merchant/1890242889',
    youtube:      YT,
    youtubeEmbed: null,
    tidal:        TIDAL,
    audiomack:    AUDIO,
    amazon:       AMAZON,
    deezer:    DEEZER,
    soundcloud:   SC,
    short:   'Names the empty bank book and the hungry son. Survival literature with a reggae riddim. The record that earns the right to every aspirational lyric on every other track.',
    long:    "By September, the campaign has built enough room to place its most unguarded record. The Struggle Is Real, featuring WASP, names the board house, the empty bank book, the son watching his mother go hungry. The bridge vow: me rather die trying, cause me nah dead fi hungry. No abstraction. Just survival literature dropped onto a reggae riddim. This is the record that earns the right to every aspirational lyric on every other track in the sequence. Merchant has been in the valley. The record proves it.",
    sync:    'Working-life advertising, social impact campaigns, non-profit and NGO brand narratives, resilience storytelling.',
    schemaDesc: "The Struggle Is Real is a reggae survival record featuring WASP — naming household economic hardship with documentary precision as survival literature.",
  },
  {
    slug:         'strange-philosophy',
    num:          '08',
    title:        'Strange Philosophy',
    feat:         null,
    date:         '16 October 2026',
    dateISO:      '2026-10-16',
    status:       'upcoming',
    artwork:      '/assets/artwork/strange-philosophy.png',
    theme:        'Existential · Philosophical · Album Title Track',
    onerpm:       'https://onerpm.link/Merchant-StrangePhilosophy',
    spotify:      SPOTIFY,
    apple:        'https://music.apple.com/us/artist/merchant/1890242889',
    youtube:      YT,
    youtubeEmbed: null,
    tidal:        TIDAL,
    audiomack:    AUDIO,
    amazon:       AMAZON,
    deezer:    DEEZER,
    soundcloud:   SC,
    short:   "The album's title track and philosophical center of the campaign. The existential heart. A man asking what kind of philosophy demands you pour yourself into people who do not pour back.",
    long:    "Strange Philosophy is the record that holds the center. Every other track in the sequence has named something specific — a betrayal, a historical debt, a Kingston community, an empty bank account. This one names the philosophical posture underneath all of it. The chorus is direct: me love don't love me, and who I want don't want me. The verse-2 pivot from dem a think say you not good enough to the present-tense people looking up. The bridge turns prayer: give me a divine intervention to sort out my love relation. Not heartbreak — disorientation. Spiritual longing refusing to admit defeat.",
    sync:    'Prestige drama, philosophical documentary, faith-adjacent cultural programming, brand campaigns with long-form narrative ambition.',
    schemaDesc: "Strange Philosophy is the title track from Merchant's debut LP — the philosophical center of the 2026 campaign.",
  },
  {
    slug:         'stop-the-world',
    num:          '09',
    title:        'Stop The World',
    feat:         null,
    date:         '13 November 2026',
    dateISO:      '2026-11-13',
    status:       'upcoming',
    artwork:      '/assets/artwork/stop-the-world.png',
    theme:        'Cinematic · Sync Priority · Global Indictment',
    onerpm:       'https://onerpm.link/Merchant-StopTheWorld',
    spotify:      SPOTIFY,
    apple:        'https://music.apple.com/us/artist/merchant/1890242889',
    youtube:      YT,
    youtubeEmbed: null,
    tidal:        TIDAL,
    audiomack:    AUDIO,
    amazon:       AMAZON,
    deezer:    DEEZER,
    soundcloud:   SC,
    short:   'The cinematic centerpiece of the campaign. Slow-build dramatic structure designed for film trailer, prestige drama, end-credit, or season-finale use. Global indictment with reggae patience.',
    long:    "Stop The World closes the nine-single sequence cinematically. The defiance is just plain: me straight and me nah compromise with it — a whole philosophy of survival in a single line. Not protest. Verdict. The slow-build dramatic structure was built from the first note with sync use cases in mind — film trailer, prestige drama, end-credit, season-finale. The record's production architecture — unhurried, bass-forward, with Dean Fraser's horn arrangement arriving like a verdict — makes it the most deployable record in the campaign for picture.",
    sync:    'Film trailers, prestige drama, end-credits, season finales. The intentional sync centerpiece of the 2026 campaign. Clean stems and one-stop clearance via Anthera Music.',
    schemaDesc: "Stop The World is the closing single of Merchant's 2026 campaign — a cinematic slow-build global indictment designed as the sync priority record of the year.",
  },
]

export const RELEASE_SLUGS = RELEASES.map((r) => r.slug)

export function getReleaseBySlug(slug: string): Release | undefined {
  return RELEASES.find((r) => r.slug === slug)
}

export function getAdjacentReleases(slug: string): {
  prev: Release | null
  next: Release | null
} {
  const idx = RELEASES.findIndex((r) => r.slug === slug)
  return {
    prev: idx > 0 ? RELEASES[idx - 1] : null,
    next: idx < RELEASES.length - 1 ? RELEASES[idx + 1] : null,
  }
}

// Full historical catalog — sourced from Premium Press Kit §08, Wikipedia, and Major Label Bio
export const CATALOG_ERAS = [
  {
    era: 'Era One · 2010–2013',
    subtitle: 'The Independent Run',
    desc: 'Self-released. The decade where the dancehall pen was sharpened in real time — domestic truth, street observation, and the breakthrough record that announced the writer to the Caribbean.',
    tracks: [
      { year: '2010', title: 'Rock Wid A Lady' },
      { year: '2011', title: 'Dance the Time Away' },
      { year: '2011', title: 'Badness Nuh Pay' },
      { year: '2011', title: 'Rise Up Mi People' },
      { year: '2011', title: 'Broke Out' },
      { year: '2012', title: 'Wicked So' },
      { year: '2012', title: 'Nah Trust Friends' },
      { year: '2012', title: 'Jah Is by My Side' },
      { year: '2012', title: 'Hard Way' },
      { year: '2012', title: "I Don't Want To Live This Way" },
      { year: 'DEC 2012', title: 'Move Out Mi Tings', note: 'Breakthrough · Caribbean-wide rotation · Jamaica Star feature Jan 2013' },
      { year: '2013', title: 'Safe Sex' },
      { year: '2013', title: 'Jingle Bell' },
      { year: '2013', title: 'Joe Grind' },
      { year: '2013', title: 'Summer Time', feat: 'Spugy B' },
      { year: '2013', title: 'Bubble Up', feat: 'Kirk Davis' },
    ],
  },
  {
    era: 'Era Two · 2013–2015',
    subtitle: 'The Imprint Years',
    desc: 'Catalog moves through NVUS Records, with parallel work via KVL Records and JAFRICA Records. The writing stretches — collaborations with Beenie Man\'s brother Kirk Davis, with Spugy B and Gud Gyal — and the conscious pivot begins to surface.',
    tracks: [
      { year: '2013', title: 'Dem Nuh Wah Wi Rise', feat: 'Spugy B' },
      { year: '2013', title: 'Better Must Come One Day' },
      { year: '2013', title: 'Never Walk Away' },
      { year: '2013', title: 'Gud Gud Gud' },
      { year: '2013', title: 'Mr. Bad Mine' },
      { year: '2013', title: 'Party & Love Me Self' },
      { year: '2013', title: 'Come on Lets Dance Me' },
      { year: '2013', title: 'When Jah Rain' },
      { year: '2013', title: 'Why Did You Have to Go Away', feat: 'Derrick Parker', note: "Uncle. Conscious-reggae pillar." },
      { year: '2015', title: 'Everything' },
      { year: '2015', title: 'Everything Yuh Get', feat: 'Gud Gyal' },
      { year: '2015', title: 'Property Fi Lock' },
      { year: '2015', title: 'Woman A Mi Life' },
      { year: '2015', title: 'Bun A Fire', note: 'NVUS Records' },
      { year: '2015', title: 'Freedom Fighter', feat: 'Kirk Davis', note: 'NVUS Records' },
      { year: '2015', title: 'I Wish', note: 'NVUS Records' },
    ],
  },
]
