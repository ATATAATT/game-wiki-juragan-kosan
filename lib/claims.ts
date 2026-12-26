export type ClaimStatus = 'confirmed' | 'cross-checked' | 'community-reported' | 'inference' | 'unverified'

export type ClaimRecord = {
  id: string
  statement: string
  status: ClaimStatus
  sourceIds: string[]
  verifiedAt: string
  platform?: string
  version?: string
  volatile?: boolean
  routes: string[]
}

export const claimRegistry: Record<string, ClaimRecord> = {
  'jk-identity': {
    id: 'jk-identity',
    statement: 'Juragan Kosan is a free-to-play Roblox Simulation and Tycoon experience created by Nacong Studios (Group ID 402605831), Universe ID 10778968252, Place ID 100047252348429, localized in Indonesian as Bos Kos-kosan.',
    status: 'confirmed',
    sourceIds: ['roblox-api-game', 'roblox-group-nacong'],
    verifiedAt: '2026-12-18',
    platform: 'Roblox',
    version: 'Dec 2026 Build',
    routes: ['/', '/about/', '/platforms/juragan-kosan-roblox-vs-mobile/', '/updates/juragan-kosan-updates-and-changelog/'],
  },
  'jk-core-loop': {
    id: 'jk-core-loop',
    statement: 'Players convert an old house into an Indonesian boarding house (kosan) by renovating rooms, choosing furniture, finding tenants, collecting rent, handling late payments and maintenance requests, hiring staff, and expanding the building.',
    status: 'confirmed',
    sourceIds: ['roblox-api-game'],
    verifiedAt: '2026-12-18',
    platform: 'Roblox',
    version: 'Dec 2026 Build',
    routes: ['/', '/guides/juragan-kosan-beginner-guide/', '/guides/juragan-kosan-rent-and-money-guide/', '/guides/juragan-kosan-tenants-and-drama/', '/guides/juragan-kosan-expansion-and-staff/'],
  },
  'jk-servers': {
    id: 'jk-servers',
    statement: 'Juragan Kosan supports up to 6 players per server with MorphToR15 avatars; private VIP servers are currently disabled (createVipServersAllowed: false).',
    status: 'confirmed',
    sourceIds: ['roblox-api-game'],
    verifiedAt: '2026-12-18',
    platform: 'Roblox',
    version: 'Dec 2026 Build',
    volatile: true,
    routes: ['/platforms/juragan-kosan-multiplayer-and-servers/', '/platforms/juragan-kosan-controls-and-devices/'],
  },
  'jk-passes-economy': {
    id: 'jk-passes-economy',
    statement: 'Economy and convenience Game Passes include Tagih Otomatis (49 Robux), Salin Furnitur Kamar (50 Robux), Sewa x2 (79 Robux), Instant Delivery (100 Robux), and VIP Juragan (149 Robux, which includes +20% rent, Copy Room Furniture, gold VIP badge, VIP Gold facade paint, and +1 prospective tenant patience).',
    status: 'confirmed',
    sourceIds: ['roblox-api-passes'],
    verifiedAt: '2026-12-18',
    platform: 'Roblox',
    version: 'Dec 2026 Build',
    volatile: true,
    routes: ['/gameplay/juragan-kosan-game-passes/', '/guides/juragan-kosan-rent-and-money-guide/', '/gameplay/juragan-kosan-room-design-and-furniture/', '/reviews/juragan-kosan-worth-playing/'],
  },
  'jk-passes-facilities': {
    id: 'jk-passes-facilities',
    statement: 'All four shared facilities (Laundry, Gym, Living Room/Lobby, and Rooftop Lounge) can be built and used without spending Robux; optional luxury packs (39-59 Robux each, or 129 Robux in Paket Fasilitas Lengkap) reduce wear, speed wash cycles, or boost tenant satisfaction.',
    status: 'confirmed',
    sourceIds: ['roblox-api-passes'],
    verifiedAt: '2026-12-18',
    platform: 'Roblox',
    version: 'Dec 2026 Build',
    volatile: true,
    routes: ['/gameplay/juragan-kosan-facilities-guide/', '/gameplay/juragan-kosan-game-passes/', '/reviews/juragan-kosan-worth-playing/'],
  },
  'jk-codes-status': {
    id: 'jk-codes-status',
    statement: 'No official Roblox redeem codes have been published by Nacong Studios for Juragan Kosan as of December 26, 2026; third-party redeem code lists typically target unrelated mobile kosan apps.',
    status: 'confirmed',
    sourceIds: ['roblox-api-game', 'roblox-group-nacong'],
    verifiedAt: '2026-12-26',
    platform: 'Roblox',
    version: 'ADMIN ABUSE! Event (Dec 26, 2026)',
    volatile: true,
    routes: ['/gameplay/juragan-kosan-codes/', '/platforms/juragan-kosan-roblox-vs-mobile/'],
  },
  'jk-timeline': {
    id: 'jk-timeline',
    statement: 'Juragan Kosan was created on November 25, 2026, received Copy Room Furniture and Instant Delivery passes in mid-December 2026, updated on December 25, 2026 (surpassing 3.12M+ visits and 360K+ group members), and scheduled the live ADMIN ABUSE! community event for December 26, 2026 at 20:00 WIB (13:00 UTC).',
    status: 'confirmed',
    sourceIds: ['roblox-api-game', 'roblox-api-passes'],
    verifiedAt: '2026-12-26',
    platform: 'Roblox',
    version: 'ADMIN ABUSE! Event (Dec 26, 2026)',
    volatile: true,
    routes: ['/updates/juragan-kosan-updates-and-changelog/', '/reviews/juragan-kosan-worth-playing/'],
  },
}

export function claimsFor(ids: string[]) {
  return ids.map(id => claimRegistry[id]).filter((claim): claim is ClaimRecord => Boolean(claim))
}
