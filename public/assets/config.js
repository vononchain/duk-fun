// Fill links with complete https:// URLs. Empty values stay off the page.
// Set SITE to the public origin (https://your-domain.example) for absolute social images.
window.DUCK_CONFIG = {
  CA: '',
  X: '',
  X_LIST: '', // x list of members curated by @justduckfun; hidden when empty
  POND: '', // community site (on hold). when set, the pond tab and [data-pond-only] sections appear
  CULT_API: '', // pond read api (on hold); nothing on the site reads it yet
  DUCK_HOUR_UTC: '21:00', // daily ritual; header countdown flips to "duck hour. say duck." for 10 minutes
  PUMP: '',
  DEX: '',
  SITE: 'https://duck.fun',
  KEEPER_URL: '', // public keeper origin; /log supplies pool totals and burn transactions.
  memes: [
    { src: 'assets/memes/duck.png', title: 'just duck.', alt: 'a red chart falls. duck is already on the floor.' },
    { src: 'assets/memes/pfp.png', title: 'the face.', alt: 'duck staring blankly. huge orange bill. no thoughts.' }
  ]
};
