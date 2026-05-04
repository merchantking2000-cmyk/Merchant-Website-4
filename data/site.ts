export const SITE = {
  name: 'Merchant',
  fullName: 'Merchant — Reggae & Dancehall Artist · Anthera Music',
  url: 'https://musicalymerchant.com',
  description:
    'Official website for Merchant — Ricardo Renford Nicholson. Jamaican reggae and dancehall artist. Anthera Music. ONErpm worldwide distribution.',
  email: {
    primary: 'merchantking2000@gmail.com',
    label: 'antheramusichq@gmail.com',
  },
  label: 'Anthera Music',
  distribution: 'ONErpm',
  pro: 'ASCAP',
  spotifyArtistId: '75szoNxRkd98jdp3S59vSB',
}

export const SOCIAL = {
  instagram:    'https://www.instagram.com/musicalymerchant/',
  tiktok:       'https://www.tiktok.com/@musicalymerchant',
  facebook:     'https://www.facebook.com/merchanttunes',
  youtube:      'https://www.youtube.com/@MusicalyMerchant',
  twitter:      'https://twitter.com/musicalymerchant',
  linktree:     'https://linktr.ee/musicalymerchant',
  // Streaming — all URLs verified against Merchant_Links.pdf and Press Kit Memo
  spotify:      'https://open.spotify.com/artist/75szoNxRkd98jdp3S59vSB',
  apple:        'https://music.apple.com/us/artist/merchant/1890242889',
  tidal:        'https://tidal.com/@musicalymerchant',
  audiomack:    'https://audiomack.com/musicalymerchant',
  amazon:       'https://www.amazon.com/music/player/artists/B092DS4W9Y/merchant',
  deezer:       'https://www.deezer.com/search/Merchant%20%28reggae%20artist%29',
  soundcloud:   'https://soundcloud.com/musicalymerchant',
  // Support
  ko_fi:        'https://ko-fi.com/musicalymerchant',
  patreon:      'https://www.patreon.com/c/musicalymerchant',
  discord:      'https://discord.gg/wmXDMAmpU',
}

// Confirmed YouTube video IDs — sourced from Merchant_Links.pdf and Premium Press Kit
export const VIDEOS = {
  found_love:      '24BM4S_-7sk',   // Found Love — Official Audio (2026 lead single)
  move_out:        'cbiiRhXkAe0',   // Move Out Mi Tings — Official Video (2012 breakthrough)
  shots_offa_shots:'jos8DO1OCr8',   // Shots Offa Shots — Official Performance Video (catalog)
}

export const MAILERLITE = {
  accountId: '2311543',
  formId:    '186396971183899798',
  endpoint:  'https://assets.mailerlite.com/jsonp/2311543/forms/186396971183899798/subscribe',
}

// Bandsintown — Public Widget configuration
// The widget is rendered via https://widgetv3.bandsintown.com/main.min.js
// No API key is required for the public widget.
// "artistName" must match the slug of the claimed artist page on bandsintown.com.
// Update once the artist page is claimed at bandsintown.com/claim
export const BANDSINTOWN = {
  artistName: 'Merchant',
  artistUrl: 'https://www.bandsintown.com/a/Merchant',
  followUrl: 'https://www.bandsintown.com/a/Merchant?came_from=700',
}

export const NAV_LINKS = [
  { href: '/music',   label: 'Music'   },
  { href: '/videos',  label: 'Videos'  },
  { href: '/news',    label: 'News'    },
  { href: '/photos',  label: 'Photos'  },
  { href: '/tour',    label: 'Tour'    },
  { href: '/shop',    label: 'Shop'    },
  { href: '/history', label: 'History' },
  { href: '/bio',     label: 'Bio'     },
  { href: '/press',    label: 'Press'    },
  { href: '/bookings', label: 'Bookings' },
  { href: '/contact',  label: 'Contact'  },
]

// For fans of — editorial corridor
export const FANS_OF = [
  'Buju Banton',
  'Beres Hammond',
  'Chronixx',
  'Protoje',
  'Sizzla',
  'Capleton',
  'Koffee',
  'Kabaka Pyramid',
  'Jesse Royal',
  'Richie Spice',
  'Luciano',
  'Tarrus Riley',
  'Popcaan',
  'Vybz Kartel',
  'Masicka',
  'Shaggy',
]

// Verified press outlets from Premium Press Kit §27
export const PRESS_OUTLETS = [
  'Jamaica Star',
  'DancehallReggaeWorld',
  'Yardflex',
  'iDancehallReggae',
  'JAMCL',
  'JamaicaVibez876',
  'Wikipedia',
  'CVM HD',
  'TVJ',
  'Hype TV',
  'Swag TV',
  'Links TV',
]

// Touring and streaming markets from Premium Press Kit §20
export const MARKETS = [
  'Kingston',
  'Portmore',
  'Nassau',
  'Brooklyn',
  'Bronx',
  'Toronto',
  'Miami',
  'Atlanta',
  'North London',
  'Birmingham',
  'Lagos',
  'Accra',
  'Berlin',
]
