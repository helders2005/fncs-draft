const POIS = [
  { id: "stark", name: "Stark Industries", chapter: "Chapter 2", tier: "S", perfMod: 1.4, elimBonus: 1, riskLabel: "High Contest Risk", note: "Unibeam Mythics, vault & Stark robot loot", x: 64, y: 39 },
  { id: "agency", name: "The Agency", chapter: "Chapter 2", tier: "S", perfMod: 1.3, elimBonus: 1, riskLabel: "High Contest Risk", note: "Dead-center map control + Midas Drum Gun", x: 46, y: 48 },
  { id: "tilted", name: "Tilted Towers", chapter: "Chapter 1", tier: "S", perfMod: 1.2, elimBonus: 1, riskLabel: "High Contest Risk", note: "Center map, max mats & high early elim potential", x: 35, y: 50 },
  { id: "lavish", name: "Lavish Lair", chapter: "Chapter 5", tier: "S", perfMod: 1.1, elimBonus: 1, riskLabel: "High Contest Risk", note: "Medallion + Oscar's Frenzy Auto Shotgun", x: 52, y: 19 },
  { id: "crime_city", name: "Crime City", chapter: "Chapter 6", tier: "S", perfMod: 1.1, elimBonus: 1, riskLabel: "High Contest Risk", note: "Vaults, black market loot & dense chests", x: 25, y: 78 },
  { id: "reality_reign", name: "Reality's Reign", chapter: "Chapter 7", tier: "S", perfMod: 1.1, elimBonus: 1, riskLabel: "High Contest Risk", note: "Geno/Eggman fortress with Override Console & mythic AR", x: 54, y: 76 },
  { id: "rig_shark", name: "The Shark", chapter: "Chapter 2", tier: "S", perfMod: 1.0, elimBonus: 1, riskLabel: "High Contest Risk", note: "Skye's Assault Rifle & Grappler mobility", x: 18, y: 16 },
  { id: "slappy", name: "Slappy Shores", chapter: "Chapter 4", tier: "A", perfMod: 1.0, elimBonus: 0, riskLabel: "Moderate Risk", note: "Slap barrels & elite endgame rotation stamina", x: 22, y: 47 },
  { id: "mega_city", name: "Mega City", chapter: "Chapter 4", tier: "A", perfMod: 1.0, elimBonus: 0, riskLabel: "Moderate Risk", note: "Grind rails, vaults & high chest count", x: 61, y: 65 },
  { id: "lazy_lake", name: "Lazy Lake", chapter: "Chapter 2", tier: "A", perfMod: 0.9, elimBonus: 0, riskLabel: "Moderate Risk", note: "Clean splits, high chest density & central rotations", x: 36, y: 78 },
  { id: "sweaty_sands", name: "Sweaty Sands", chapter: "Chapter 2", tier: "A", perfMod: 0.9, elimBonus: 0, riskLabel: "Moderate Risk", note: "Massive loot pool & gold/upgrade economy", x: 28, y: 36 },
  { id: "lonewolf", name: "Lonewolf Lair", chapter: "Chapter 6", tier: "A", perfMod: 0.9, elimBonus: 0, riskLabel: "Moderate Risk", note: "Fletcher Kane boss loot & medallion", x: 54, y: 36 },
  { id: "green_hill", name: "Green Hill Zone", chapter: "Chapter 7", tier: "A", perfMod: 0.9, elimBonus: 0, riskLabel: "Moderate Risk", note: "Boost pads/loops for fast early-game rotates & boss loot", x: 50, y: 64 },
  { id: "pleasant", name: "Pleasant Park", chapter: "Chapter 2", tier: "B", perfMod: 0.5, elimBonus: 0, riskLabel: "Low Contest Risk", note: "Classic safe splits & predictable mid-map rotates", x: 64, y: 28 },
  { id: "retail", name: "Retail Row", chapter: "Chapter 1", tier: "B", perfMod: 0.5, elimBonus: 0, riskLabel: "Low Contest Risk", note: "Reliable loot & easy surge tags", x: 23, y: 62 },
  { id: "frenzy", name: "Frenzy Farms", chapter: "Chapter 2", tier: "B", perfMod: 0.4, elimBonus: 0, riskLabel: "Low Contest Risk", note: "Open sightlines for surge & central position", x: 78, y: 47 },
  { id: "coney", name: "Coney Crossroads", chapter: "Chapter 3", tier: "B", perfMod: 0.4, elimBonus: 0, riskLabel: "Low Contest Risk", note: "Solid mid-map hub with vehicle spawns", x: 63, y: 54 },
  { id: "anvil", name: "Anvil Square", chapter: "Chapter 4", tier: "B", perfMod: 0.4, elimBonus: 0, riskLabel: "Low Contest Risk", note: "Good cover & balanced chest count", x: 42, y: 34 },
  { id: "stone_sanctum", name: "Stone Sanctum", chapter: "Chapter 7", tier: "B", perfMod: 0.3, elimBonus: 0, riskLabel: "Low Contest Risk", note: "Quiet drop with shifting temple walls", x: 73, y: 68 },
  { id: "coral", name: "Coral Castle", chapter: "Chapter 2", tier: "C", perfMod: -1.2, elimBonus: 0, riskLabel: "Almost Always Uncon", note: "Low-ground pit, poor mats & brutal uphill rotations", x: 76, y: 21 },
  { id: "junk", name: "Junk Junction", chapter: "Chapter 1", tier: "C", perfMod: -1.0, elimBonus: 0, riskLabel: "Almost Always Uncon", note: "Far corner scrapyard & sparse chest count", x: 70, y: 84 },
  { id: "stealthy", name: "Stealthy Stronghold", chapter: "Chapter 2", tier: "C", perfMod: -0.9, elimBonus: 0, riskLabel: "Almost Always Uncon", note: "Walled-in choke points & slow zone pulls", x: 46, y: 83 },
  { id: "haunted", name: "Haunted Hills", chapter: "Chapter 1", tier: "C", perfMod: -0.9, elimBonus: 0, riskLabel: "Almost Always Uncon", note: "Edge-map isolation & weak upgrade/heal economy", x: 18, y: 31 },
  { id: "sleepy", name: "Sleepy Sound", chapter: "Chapter 3", tier: "C", perfMod: -0.7, elimBonus: 0, riskLabel: "Almost Always Uncon", note: "Edge bay rotates with limited mobility", x: 34, y: 23 },
  { id: "shifty", name: "Shifty Shafts", chapter: "Chapter 1", tier: "C", perfMod: -0.7, elimBonus: 0, riskLabel: "Almost Always Uncon", note: "Cramped tunnels & low trio loot capacity", x: 39, y: 65 }
];

const ERAS = [
  "Chapter 2 (2019-2021)",
  "Chapter 3 (2022)",
  "Chapter 4 (2023)",
  "Chapter 5 (2024)",
  "Chapter 6 (2025)",
  "Chapter 7 (2026)"
];

const PLAYERS = [
  {
    id: "peterbot", name: "Peterbot",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "Fragger", overall: 78, stats: { igling: 64, mechanics: 87, clutch: 76 }, note: "Raw mechanical rookie; 4th at 2021 NAE Grand Royale" },
      "Chapter 3 (2022)": { region: "NAE", role: "Fragger", overall: 87, stats: { igling: 71, mechanics: 94, clutch: 85 }, note: "First FNCS title in C3S2 with Bylah" },
      "Chapter 4 (2023)": { region: "NAC", role: "Fragger", overall: 90, stats: { igling: 74, mechanics: 96, clutch: 88 }, note: "C4 Major 3 Grand Finalist & 2023 Copenhagen LAN qualifier" },
      "Chapter 5 (2024)": { region: "NAC", role: "Fragger", overall: 99, stats: { igling: 86, mechanics: 99, clutch: 99 }, note: "Major 2, Major 3 & 2024 Global LAN Champion" },
      "Chapter 6 (2025)": { region: "NAC", role: "Fragger", overall: 95, stats: { igling: 85, mechanics: 98, clutch: 94 }, note: "Won C6 Major 1 NAC with Mero & Dukez" },
      "Chapter 7 (2026)": { region: "NAC", role: "Fragger", overall: 91, stats: { igling: 84, mechanics: 96, clutch: 90 }, note: "Summit qualifier; 23rd at Antwerp Global LAN" }
    }
  },
  {
    id: "queasy", name: "Queasy",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "IGL", overall: 88, stats: { igling: 91, mechanics: 85, clutch: 89 }, note: "Breakout C2S6 EU Champion with TruleX & Jur3ky" },
      "Chapter 3 (2022)": { region: "EU", role: "IGL", overall: 93, stats: { igling: 96, mechanics: 88, clutch: 94 }, note: "C3S1 EU Champion & 2nd at 2022 Invitational LAN" },
      "Chapter 4 (2023)": { region: "EU", role: "IGL", overall: 96, stats: { igling: 98, mechanics: 89, clutch: 96 }, note: "C4 Major 2 Winner & 2nd at Copenhagen Global LAN" },
      "Chapter 5 (2024)": { region: "EU", role: "IGL", overall: 90, stats: { igling: 94, mechanics: 86, clutch: 90 }, note: "Consistent EU Grand Finals contender" },
      "Chapter 6 (2025)": { region: "EU", role: "IGL", overall: 97, stats: { igling: 99, mechanics: 90, clutch: 97 }, note: "2025 Lyon Global Champion with SwizzY & Merstach" },
      "Chapter 7 (2026)": { region: "NAC", role: "IGL", overall: 86, stats: { igling: 91, mechanics: 83, clutch: 86 }, note: "Competed across NAC & EU Majors" }
    }
  },
  {
    id: "tayson", name: "TaySon",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "IGL", overall: 96, stats: { igling: 96, mechanics: 94, clutch: 96 }, note: "Won Solo, Trio (C2S4), All-Star & Grand Royale titles" },
      "Chapter 3 (2022)": { region: "EU", role: "IGL", overall: 91, stats: { igling: 93, mechanics: 89, clutch: 91 }, note: "Consistent EU Grand Finals top-5 finisher" },
      "Chapter 4 (2023)": { region: "EU", role: "IGL", overall: 94, stats: { igling: 96, mechanics: 90, clutch: 94 }, note: "5th FNCS title in C4 Major 1 with Merstach" },
      "Chapter 5 (2024)": { region: "EU", role: "IGL", overall: 85, stats: { igling: 89, mechanics: 82, clutch: 85 }, note: "Veteran IGL in EU Majors" },
      "Chapter 6 (2025)": { region: "EU", role: "IGL", overall: 83, stats: { igling: 88, mechanics: 80, clutch: 83 }, note: "C6 Major 2 EU Grand Finalist" }
    }
  },
  {
    id: "swizzy", name: "SwizzY",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "ASIA", role: "Fragger", overall: 77, stats: { igling: 67, mechanics: 83, clutch: 76 }, note: "Breakout C2S8 Asia FNCS Champion" },
      "Chapter 3 (2022)": { region: "EU", role: "Fragger", overall: 82, stats: { igling: 71, mechanics: 88, clutch: 81 }, note: "Transitioned to EU Grand Finals lobbies" },
      "Chapter 4 (2023)": { region: "EU", role: "Fragger", overall: 91, stats: { igling: 77, mechanics: 96, clutch: 90 }, note: "C4 Major 3 EU Champion with Putrick" },
      "Chapter 5 (2024)": { region: "EU", role: "Fragger", overall: 93, stats: { igling: 80, mechanics: 97, clutch: 92 }, note: "Back-to-back C5 Major 1 & Major 2 EU Champion" },
      "Chapter 6 (2025)": { region: "EU", role: "Fragger", overall: 95, stats: { igling: 83, mechanics: 97, clutch: 95 }, note: "2025 Lyon Global Champion with Queasy & Merstach" },
      "Chapter 7 (2026)": { region: "EU", role: "Fragger", overall: 95, stats: { igling: 84, mechanics: 97, clutch: 95 }, note: "Back-to-Back 2026 Antwerp Global Champion with Pixie" }
    }
  },
  {
    id: "mero", name: "Mero",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "Fragger", overall: 95, stats: { igling: 78, mechanics: 97, clutch: 95 }, note: "4x NAE Trio FNCS Champion" },
      "Chapter 3 (2022)": { region: "NAE", role: "Fragger", overall: 92, stats: { igling: 79, mechanics: 95, clutch: 92 }, note: "2x NAE Duo FNCS Champion (C3S1 & C3S3)" },
      "Chapter 4 (2023)": { region: "NAC", role: "Fragger", overall: 96, stats: { igling: 82, mechanics: 97, clutch: 96 }, note: "2023 Copenhagen FNCS Global Champion with Cooper" }
    }
  },
  {
    id: "pollo", name: "Pollo",
    seasons: {
      "Chapter 3 (2022)": { region: "NAE", role: "Support", overall: 77, stats: { igling: 73, mechanics: 81, clutch: 78 }, note: "Early cash cup & qualifier appearances" },
      "Chapter 4 (2023)": { region: "NAC", role: "Support", overall: 85, stats: { igling: 81, mechanics: 88, clutch: 86 }, note: "Breakout NAC Grand Finals year; 16th at LAN" },
      "Chapter 5 (2024)": { region: "NAC", role: "Support", overall: 96, stats: { igling: 90, mechanics: 96, clutch: 98 }, note: "Major 2, Major 3 & 2024 Global LAN Champion" },
      "Chapter 6 (2025)": { region: "NAC", role: "Support", overall: 92, stats: { igling: 88, mechanics: 93, clutch: 93 }, note: "C6 Major 1 NAC Champion with Acorn & Ajerss" },
      "Chapter 7 (2026)": { region: "NAC", role: "Support", overall: 89, stats: { igling: 87, mechanics: 90, clutch: 90 }, note: "Major 1 Summit qualifier; 23rd at Antwerp LAN" }
    }
  },
  {
    id: "merstach", name: "Merstach",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "Support", overall: 79, stats: { igling: 75, mechanics: 83, clutch: 80 }, note: "Up-and-coming EU mechanical prospect" },
      "Chapter 3 (2022)": { region: "EU", role: "Support", overall: 87, stats: { igling: 82, mechanics: 90, clutch: 88 }, note: "Breakout EU Grand Finals year alongside Malibuca" },
      "Chapter 4 (2023)": { region: "EU", role: "Support", overall: 92, stats: { igling: 86, mechanics: 94, clutch: 93 }, note: "C4 Major 1 EU Champion with TaySon" },
      "Chapter 5 (2024)": { region: "EU", role: "Support", overall: 92, stats: { igling: 87, mechanics: 93, clutch: 93 }, note: "C5 Major 1 EU Champion with Malibuca" },
      "Chapter 6 (2025)": { region: "EU", role: "Support", overall: 95, stats: { igling: 90, mechanics: 95, clutch: 97 }, note: "2025 Lyon Global Champion with Queasy & SwizzY" }
    }
  },
  {
    id: "bugha", name: "Bugha",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "IGL", overall: 96, stats: { igling: 97, mechanics: 92, clutch: 96 }, note: "Back-to-back C2S8 & 2021 Grand Royale Champion" },
      "Chapter 3 (2022)": { region: "NAE", role: "IGL", overall: 93, stats: { igling: 95, mechanics: 89, clutch: 93 }, note: "3-peat FNCS streak capped off in C3S1 with Mero" },
      "Chapter 4 (2023)": { region: "NAC", role: "IGL", overall: 87, stats: { igling: 92, mechanics: 83, clutch: 87 }, note: "Consistent NAC Grand Finals IGL" },
      "Chapter 5 (2024)": { region: "NAC", role: "IGL", overall: 84, stats: { igling: 90, mechanics: 80, clutch: 84 }, note: "Qualified for 2024 Global Championship" }
    }
  },
  {
    id: "veno", name: "Veno",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "Fragger", overall: 81, stats: { igling: 71, mechanics: 87, clutch: 80 }, note: "Breakout EU solo/trio cash cup grinder" },
      "Chapter 3 (2022)": { region: "EU", role: "Fragger", overall: 92, stats: { igling: 79, mechanics: 95, clutch: 91 }, note: "C3S2 EU FNCS Champion with Aqua" },
      "Chapter 4 (2023)": { region: "EU", role: "Fragger", overall: 95, stats: { igling: 83, mechanics: 97, clutch: 95 }, note: "C4 Major 2 Winner & 2nd at Copenhagen Global LAN" },
      "Chapter 5 (2024)": { region: "EU", role: "IGL", overall: 89, stats: { igling: 89, mechanics: 92, clutch: 90 }, note: "Transitioned to IGL; 11th at 2024 Global Championship" },
      "Chapter 6 (2025)": { region: "EU", role: "IGL", overall: 93, stats: { igling: 92, mechanics: 95, clutch: 94 }, note: "C6 Major 1 EU Champion with vic0 & Flickzy" },
      "Chapter 7 (2026)": { region: "NAC", role: "IGL", overall: 91, stats: { igling: 91, mechanics: 94, clutch: 92 }, note: "C7 Major 1 NA Champion with Curve" }
    }
  },
  {
    id: "acorn", name: "Acorn",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "IGL", overall: 90, stats: { igling: 94, mechanics: 84, clutch: 91 }, note: "C2S5 NAE FNCS Champion with Slackes & Jahq" },
      "Chapter 3 (2022)": { region: "NAE", role: "IGL", overall: 91, stats: { igling: 95, mechanics: 85, clutch: 92 }, note: "C3S2 NAE FNCS Champion with Edgey" },
      "Chapter 4 (2023)": { region: "NAC", role: "IGL", overall: 94, stats: { igling: 97, mechanics: 86, clutch: 94 }, note: "C4 Major 1 & Major 2 Champion with Cold" },
      "Chapter 5 (2024)": { region: "NAC", role: "IGL", overall: 93, stats: { igling: 97, mechanics: 86, clutch: 93 }, note: "C5 Major 2 NAC Champion with Cold" },
      "Chapter 6 (2025)": { region: "NAC", role: "IGL", overall: 93, stats: { igling: 97, mechanics: 86, clutch: 93 }, note: "Won C6 Major 1 NAC & 2nd in Major 3 with Pollo & Ajerss" },
      "Chapter 7 (2026)": { region: "NAC", role: "IGL", overall: 92, stats: { igling: 96, mechanics: 86, clutch: 92 }, note: "C7 Season 3 NAC Winner & 12th at Antwerp LAN" }
    }
  },
  {
    id: "cold", name: "Cold",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "Fragger", overall: 76, stats: { igling: 67, mechanics: 83, clutch: 75 }, note: "Early NAE console-to-PC transition era" },
      "Chapter 3 (2022)": { region: "NAE", role: "Fragger", overall: 85, stats: { igling: 74, mechanics: 91, clutch: 84 }, note: "Breakout NAE Grand Finals fragger" },
      "Chapter 4 (2023)": { region: "NAC", role: "Fragger", overall: 93, stats: { igling: 80, mechanics: 96, clutch: 93 }, note: "C4 Major 1 & Major 2 NAC Champion with Acorn" },
      "Chapter 5 (2024)": { region: "NAC", role: "Fragger", overall: 92, stats: { igling: 81, mechanics: 95, clutch: 92 }, note: "C5 Major 2 NAC Champion with Acorn" },
      "Chapter 6 (2025)": { region: "NAC", role: "Fragger", overall: 93, stats: { igling: 82, mechanics: 96, clutch: 93 }, note: "2nd in C6 Major 1 & Major 3 NAC with Peterbot & Ritual" },
      "Chapter 7 (2026)": { region: "NAC", role: "Fragger", overall: 90, stats: { igling: 82, mechanics: 94, clutch: 90 }, note: "11th at 2026 Antwerp Global Championship" }
    }
  },
  {
    id: "pixie", name: "Pixie",
    seasons: {
      "Chapter 3 (2022)": { region: "EU", role: "Support", overall: 78, stats: { igling: 75, mechanics: 81, clutch: 79 }, note: "Early EU qualifier appearances" },
      "Chapter 4 (2023)": { region: "EU", role: "Support", overall: 89, stats: { igling: 85, mechanics: 90, clutch: 91 }, note: "4th place at 2023 Copenhagen Global LAN" },
      "Chapter 5 (2024)": { region: "EU", role: "Support", overall: 88, stats: { igling: 85, mechanics: 89, clutch: 89 }, note: "15th at 2024 Global Championship" },
      "Chapter 6 (2025)": { region: "EU", role: "Support", overall: 94, stats: { igling: 90, mechanics: 94, clutch: 96 }, note: "C6 Major 2 EU Champion & 2nd at Lyon LAN" },
      "Chapter 7 (2026)": { region: "EU", role: "Support", overall: 95, stats: { igling: 92, mechanics: 95, clutch: 97 }, note: "2026 Antwerp FNCS Global Champion with SwizzY" }
    }
  },
  {
    id: "vic0", name: "vic0",
    seasons: {
      "Chapter 3 (2022)": { region: "EU", role: "Support", overall: 78, stats: { igling: 75, mechanics: 80, clutch: 79 }, note: "Early EU Grand Finals qualifier" },
      "Chapter 4 (2023)": { region: "EU", role: "Support", overall: 88, stats: { igling: 85, mechanics: 89, clutch: 89 }, note: "10th at 2023 Copenhagen Global Championship" },
      "Chapter 5 (2024)": { region: "EU", role: "Support", overall: 94, stats: { igling: 91, mechanics: 94, clutch: 95 }, note: "C5 Major 3 EU Champion & 4th at 2024 LAN" },
      "Chapter 6 (2025)": { region: "EU", role: "Support", overall: 94, stats: { igling: 92, mechanics: 94, clutch: 95 }, note: "C6 Major 1 EU Champion with Veno & Flickzy" },
      "Chapter 7 (2026)": { region: "EU", role: "Support", overall: 92, stats: { igling: 91, mechanics: 92, clutch: 93 }, note: "3rd at 2026 Antwerp Global LAN with Malibuca" }
    }
  },
  {
    id: "flickzy", name: "Flickzy",
    seasons: {
      "Chapter 3 (2022)": { region: "EU", role: "Fragger", overall: 77, stats: { igling: 67, mechanics: 84, clutch: 76 }, note: "Rookie EU cash cup standout" },
      "Chapter 4 (2023)": { region: "EU", role: "Fragger", overall: 88, stats: { igling: 76, mechanics: 94, clutch: 87 }, note: "12th at 2023 Copenhagen Global Championship" },
      "Chapter 5 (2024)": { region: "EU", role: "Fragger", overall: 93, stats: { igling: 80, mechanics: 96, clutch: 92 }, note: "C5 Major 3 EU Champion & 4th at 2024 LAN" },
      "Chapter 6 (2025)": { region: "EU", role: "Fragger", overall: 93, stats: { igling: 81, mechanics: 96, clutch: 93 }, note: "C6 Major 1 EU Champion with Veno & vic0" },
      "Chapter 7 (2026)": { region: "EU", role: "Fragger", overall: 88, stats: { igling: 80, mechanics: 92, clutch: 87 }, note: "Summit qualifier; 21st at Antwerp LAN" }
    }
  },
  {
    id: "malibuca", name: "Malibuca",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "IGL", overall: 82, stats: { igling: 84, mechanics: 81, clutch: 82 }, note: "Breakout late-Chapter 2 EU Grand Finalist" },
      "Chapter 3 (2022)": { region: "EU", role: "IGL", overall: 90, stats: { igling: 92, mechanics: 89, clutch: 90 }, note: "Gamers8 LAN winner & EU Major podium" },
      "Chapter 4 (2023)": { region: "EU", role: "IGL", overall: 89, stats: { igling: 92, mechanics: 88, clutch: 89 }, note: "Multiple EU Major top-3 finishes" },
      "Chapter 5 (2024)": { region: "EU", role: "IGL", overall: 92, stats: { igling: 95, mechanics: 90, clutch: 92 }, note: "C5 Major 1 EU Champion with Merstach" },
      "Chapter 6 (2025)": { region: "EU", role: "IGL", overall: 91, stats: { igling: 94, mechanics: 89, clutch: 91 }, note: "8th at 2025 Lyon Global Championship" },
      "Chapter 7 (2026)": { region: "EU", role: "IGL", overall: 93, stats: { igling: 96, mechanics: 90, clutch: 93 }, note: "3rd at 2026 Antwerp Global LAN with vic0" }
    }
  },
  {
    id: "kami", name: "Kami",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "IGL", overall: 91, stats: { igling: 90, mechanics: 88, clutch: 95 }, note: "C2S8 EU FNCS Champion with Setty & Teeq" },
      "Chapter 3 (2022)": { region: "EU", role: "IGL", overall: 95, stats: { igling: 93, mechanics: 90, clutch: 98 }, note: "2022 FNCS Invitational LAN Champion with Setty" },
      "Chapter 4 (2023)": { region: "EU", role: "IGL", overall: 93, stats: { igling: 92, mechanics: 89, clutch: 96 }, note: "2nd at 2023 Copenhagen Global Championship" },
      "Chapter 5 (2024)": { region: "EU", role: "IGL", overall: 85, stats: { igling: 88, mechanics: 82, clutch: 87 }, note: "23rd at 2024 Global Championship" },
      "Chapter 6 (2025)": { region: "EU", role: "IGL", overall: 90, stats: { igling: 90, mechanics: 87, clutch: 93 }, note: "4th at 2025 Lyon Global Championship" },
      "Chapter 7 (2026)": { region: "EU", role: "IGL", overall: 85, stats: { igling: 87, mechanics: 82, clutch: 87 }, note: "28th at 2026 Antwerp Global Championship" }
    }
  },
  {
    id: "setty", name: "Setty",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "IGL", overall: 91, stats: { igling: 94, mechanics: 87, clutch: 92 }, note: "C2S8 EU FNCS Champion with Kami & Teeq" },
      "Chapter 3 (2022)": { region: "EU", role: "IGL", overall: 95, stats: { igling: 97, mechanics: 89, clutch: 96 }, note: "2022 FNCS Invitational LAN Champion with Kami" },
      "Chapter 4 (2023)": { region: "EU", role: "IGL", overall: 93, stats: { igling: 96, mechanics: 88, clutch: 94 }, note: "2nd at 2023 Copenhagen Global Championship" },
      "Chapter 5 (2024)": { region: "EU", role: "IGL", overall: 84, stats: { igling: 89, mechanics: 80, clutch: 85 }, note: "EU Grand Finals IGL" },
      "Chapter 6 (2025)": { region: "EU", role: "IGL", overall: 91, stats: { igling: 95, mechanics: 87, clutch: 92 }, note: "3rd at 2025 Lyon Global Championship" }
    }
  },
  {
    id: "clix", name: "Clix",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "Fragger", overall: 85, stats: { igling: 75, mechanics: 91, clutch: 84 }, note: "Consistent NAE Trio Grand Finalist" },
      "Chapter 3 (2022)": { region: "NAE", role: "Fragger", overall: 81, stats: { igling: 73, mechanics: 87, clutch: 80 }, note: "Mixed NAE Duo results" },
      "Chapter 4 (2023)": { region: "NAC", role: "Fragger", overall: 82, stats: { igling: 75, mechanics: 87, clutch: 81 }, note: "Qualified for Copenhagen LAN" },
      "Chapter 5 (2024)": { region: "NAC", role: "Fragger", overall: 88, stats: { igling: 80, mechanics: 92, clutch: 88 }, note: "Resurgence year; 11th at 2024 Global LAN" },
      "Chapter 6 (2025)": { region: "NAC", role: "Fragger", overall: 87, stats: { igling: 80, mechanics: 91, clutch: 87 }, note: "18th at 2025 Lyon Global LAN" },
      "Chapter 7 (2026)": { region: "NAC", role: "Fragger", overall: 91, stats: { igling: 83, mechanics: 94, clutch: 91 }, note: "Career-best 4th place at 2026 Antwerp LAN with Rapid" }
    }
  },
  {
    id: "khanada", name: "Khanada",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "Support", overall: 88, stats: { igling: 84, mechanics: 90, clutch: 90 }, note: "Top NAE Grand Finals support & clutch player" },
      "Chapter 3 (2022)": { region: "NAE", role: "Support", overall: 86, stats: { igling: 83, mechanics: 88, clutch: 88 }, note: "Consistent NAE Duo finalist" },
      "Chapter 4 (2023)": { region: "NAC", role: "Support", overall: 91, stats: { igling: 88, mechanics: 92, clutch: 93 }, note: "C4 Major 3 NAC Champion with Ajerss" },
      "Chapter 5 (2024)": { region: "NAC", role: "Support", overall: 86, stats: { igling: 84, mechanics: 87, clutch: 88 }, note: "20th at 2024 Global Championship" },
      "Chapter 6 (2025)": { region: "NAC", role: "Support", overall: 90, stats: { igling: 88, mechanics: 90, clutch: 92 }, note: "5th at 2025 Lyon Global LAN with Rapid & Boltz" },
      "Chapter 7 (2026)": { region: "NAW", role: "Support", overall: 87, stats: { igling: 85, mechanics: 88, clutch: 89 }, note: "C7 Major 1 NAW Champion with VicterV" }
    }
  },
  {
    id: "cooper", name: "Cooper",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "Support", overall: 78, stats: { igling: 75, mechanics: 80, clutch: 79 }, note: "Early NAE Grand Finals appearances" },
      "Chapter 3 (2022)": { region: "NAE", role: "Support", overall: 85, stats: { igling: 82, mechanics: 86, clutch: 86 }, note: "Breakout NAE Duo contender" },
      "Chapter 4 (2023)": { region: "NAC", role: "Support", overall: 95, stats: { igling: 90, mechanics: 94, clutch: 97 }, note: "2023 Copenhagen FNCS Global Champion with Mero" },
      "Chapter 5 (2024)": { region: "NAC", role: "Support", overall: 86, stats: { igling: 84, mechanics: 86, clutch: 87 }, note: "20th at 2024 Global Championship" },
      "Chapter 6 (2025)": { region: "NAC", role: "Support", overall: 88, stats: { igling: 86, mechanics: 88, clutch: 89 }, note: "13th at 2025 Lyon Global Championship" },
      "Chapter 7 (2026)": { region: "NAC", role: "Support", overall: 85, stats: { igling: 84, mechanics: 85, clutch: 86 }, note: "Summit qualifier with Reet" }
    }
  },
  {
    id: "boltz", name: "Boltz",
    seasons: {
      "Chapter 3 (2022)": { region: "NAW", role: "Fragger", overall: 82, stats: { igling: 75, mechanics: 86, clutch: 81 }, note: "Rising NAW Grand Finals competitor" },
      "Chapter 4 (2023)": { region: "NAW", role: "Fragger", overall: 86, stats: { igling: 78, mechanics: 90, clutch: 86 }, note: "C4 Major 1 NAW Champion with Thorik" },
      "Chapter 5 (2024)": { region: "NAC", role: "Fragger", overall: 90, stats: { igling: 81, mechanics: 94, clutch: 90 }, note: "7th at 2024 Global Championship" },
      "Chapter 6 (2025)": { region: "NAC", role: "Fragger", overall: 91, stats: { igling: 82, mechanics: 95, clutch: 91 }, note: "5th at 2025 Lyon Global LAN with Rapid & Khanada" },
      "Chapter 7 (2026)": { region: "NAC", role: "Fragger", overall: 91, stats: { igling: 82, mechanics: 95, clutch: 91 }, note: "C7 Season 3 NAC Winner & 12th at Antwerp LAN" }
    }
  },
  {
    id: "rapid", name: "Rapid",
    seasons: {
      "Chapter 3 (2022)": { region: "NAE", role: "IGL", overall: 77, stats: { igling: 80, mechanics: 76, clutch: 77 }, note: "Early NAE qualifier runs" },
      "Chapter 4 (2023)": { region: "NAC", role: "IGL", overall: 86, stats: { igling: 89, mechanics: 83, clutch: 86 }, note: "14th at 2023 Copenhagen Global Championship" },
      "Chapter 5 (2024)": { region: "NAC", role: "IGL", overall: 89, stats: { igling: 92, mechanics: 85, clutch: 89 }, note: "9th at 2024 Global Championship" },
      "Chapter 6 (2025)": { region: "NAC", role: "IGL", overall: 91, stats: { igling: 94, mechanics: 87, clutch: 91 }, note: "5th at 2025 Lyon Global Championship" },
      "Chapter 7 (2026)": { region: "NAC", role: "IGL", overall: 92, stats: { igling: 95, mechanics: 88, clutch: 92 }, note: "4th at 2026 Antwerp Global LAN with Clix" }
    }
  },
  {
    id: "reet", name: "Reet",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAW", role: "Fragger", overall: 88, stats: { igling: 76, mechanics: 93, clutch: 88 }, note: "C2S8 NAW Champion; dominant controller fragger" },
      "Chapter 3 (2022)": { region: "NAW", role: "Fragger", overall: 88, stats: { igling: 77, mechanics: 92, clutch: 88 }, note: "C3S1 & C3S3 NAW FNCS Champion" },
      "Chapter 4 (2023)": { region: "NAC", role: "Fragger", overall: 89, stats: { igling: 79, mechanics: 93, clutch: 89 }, note: "9th at 2023 Copenhagen Global Championship" },
      "Chapter 5 (2024)": { region: "NAC", role: "Fragger", overall: 88, stats: { igling: 79, mechanics: 92, clutch: 88 }, note: "12th at 2024 Global Championship" },
      "Chapter 6 (2025)": { region: "NAC", role: "Fragger", overall: 88, stats: { igling: 80, mechanics: 91, clutch: 88 }, note: "13th at 2025 Lyon Global Championship" },
      "Chapter 7 (2026)": { region: "NAC", role: "Fragger", overall: 85, stats: { igling: 79, mechanics: 88, clutch: 85 }, note: "Summit qualifier with Cooper" }
    }
  },
  {
    id: "epikwhale", name: "EpikWhale",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAW", role: "IGL", overall: 90, stats: { igling: 93, mechanics: 87, clutch: 91 }, note: "Won 6 NAW FNCS titles across Chapter 2" },
      "Chapter 3 (2022)": { region: "NAW", role: "IGL", overall: 88, stats: { igling: 91, mechanics: 85, clutch: 88 }, note: "C3S1 NAW Champion with Reet" },
      "Chapter 4 (2023)": { region: "NAC", role: "IGL", overall: 85, stats: { igling: 90, mechanics: 81, clutch: 85 }, note: "Transitioned to NA Central Majors" },
      "Chapter 5 (2024)": { region: "NAC", role: "IGL", overall: 84, stats: { igling: 89, mechanics: 80, clutch: 84 }, note: "27th at 2024 Global Championship" },
      "Chapter 6 (2025)": { region: "NAW", role: "IGL", overall: 84, stats: { igling: 88, mechanics: 80, clutch: 84 }, note: "Returned to NAW Majors" },
      "Chapter 7 (2026)": { region: "NAW", role: "IGL", overall: 87, stats: { igling: 91, mechanics: 83, clutch: 87 }, note: "7th career FNCS title in C7 Season 3 NAW" }
    }
  },
  {
    id: "mongraal", name: "Mongraal",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "Fragger", overall: 93, stats: { igling: 76, mechanics: 97, clutch: 91 }, note: "Dominant C2S4 EU FNCS Champion with Mitr0 & TaySon" },
      "Chapter 3 (2022)": { region: "EU", role: "Fragger", overall: 77, stats: { igling: 70, mechanics: 82, clutch: 76 }, note: "Semi-active competitive era" },
      "Chapter 5 (2024)": { region: "EU", role: "Fragger", overall: 79, stats: { igling: 72, mechanics: 84, clutch: 78 }, note: "Comeback run qualifying for C5 Major 1 Finals" }
    }
  },
  {
    id: "vadeal", name: "Vadeal",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "Fragger", overall: 91, stats: { igling: 78, mechanics: 96, clutch: 90 }, note: "Iconic EU Trio boxfighter alongside Rezon & Noahreyli" },
      "Chapter 3 (2022)": { region: "EU", role: "Fragger", overall: 92, stats: { igling: 79, mechanics: 96, clutch: 91 }, note: "C3S3 EU FNCS Champion with JannisZ" },
      "Chapter 4 (2023)": { region: "EU", role: "Fragger", overall: 86, stats: { igling: 77, mechanics: 91, clutch: 85 }, note: "Qualified for 2023 Copenhagen Global LAN" }
    }
  },
  {
    id: "vanyak3k", name: "Vanyak3k",
    seasons: {
      "Chapter 3 (2022)": { region: "EU", role: "IGL", overall: 78, stats: { igling: 81, mechanics: 78, clutch: 77 }, note: "Emerging EU IGL & mechanical talent" },
      "Chapter 4 (2023)": { region: "EU", role: "IGL", overall: 86, stats: { igling: 88, mechanics: 86, clutch: 85 }, note: "Breakout EU Grand Finals IGL" },
      "Chapter 5 (2024)": { region: "EU", role: "IGL", overall: 92, stats: { igling: 94, mechanics: 91, clutch: 92 }, note: "Back-to-back C5 Major 1 & Major 2 EU Champion" },
      "Chapter 6 (2025)": { region: "EU", role: "IGL", overall: 94, stats: { igling: 96, mechanics: 93, clutch: 94 }, note: "C6 Major 2 EU Champion & 2nd at Lyon LAN" }
    }
  },
  {
    id: "sky", name: "Sky",
    seasons: {
      "Chapter 5 (2024)": { region: "EU", role: "IGL", overall: 79, stats: { igling: 82, mechanics: 77, clutch: 79 }, note: "Rising EU Grand Finals IGL" },
      "Chapter 6 (2025)": { region: "EU", role: "IGL", overall: 87, stats: { igling: 90, mechanics: 84, clutch: 87 }, note: "Consistent EU Major top-10 IGL" },
      "Chapter 7 (2026)": { region: "EU", role: "IGL", overall: 94, stats: { igling: 97, mechanics: 90, clutch: 95 }, note: "Dominant C7 Major 1 & Season 3 EU Champion; 5th at LAN" }
    }
  },
  {
    id: "scroll", name: "Scroll",
    seasons: {
      "Chapter 5 (2024)": { region: "EU", role: "Fragger", overall: 78, stats: { igling: 69, mechanics: 84, clutch: 77 }, note: "Early EU Grand Finals qualifier" },
      "Chapter 6 (2025)": { region: "EU", role: "Fragger", overall: 87, stats: { igling: 76, mechanics: 93, clutch: 86 }, note: "Breakout EU Trio fragger" },
      "Chapter 7 (2026)": { region: "EU", role: "Fragger", overall: 94, stats: { igling: 81, mechanics: 98, clutch: 93 }, note: "Dominant C7 Major 1 & Season 3 EU Champion; 5th at LAN" }
    }
  },
  {
    id: "shxrk", name: "Shxrk",
    seasons: {
      "Chapter 4 (2023)": { region: "EU", role: "Fragger", overall: 79, stats: { igling: 70, mechanics: 85, clutch: 78 }, note: "Emerging EU Grand Finals fragger" },
      "Chapter 6 (2025)": { region: "EU", role: "Fragger", overall: 89, stats: { igling: 79, mechanics: 93, clutch: 89 }, note: "Top EU Major contender" },
      "Chapter 7 (2026)": { region: "EU", role: "Fragger", overall: 95, stats: { igling: 84, mechanics: 98, clutch: 96 }, note: "2nd at 2026 Antwerp Global LAN (2 pts off 1st)" }
    }
  },
  {
    id: "t3eny", name: "T3eny",
    seasons: {
      "Chapter 4 (2023)": { region: "EU", role: "IGL", overall: 78, stats: { igling: 81, mechanics: 77, clutch: 78 }, note: "Early EU qualifier appearances" },
      "Chapter 5 (2024)": { region: "EU", role: "IGL", overall: 85, stats: { igling: 88, mechanics: 82, clutch: 85 }, note: "Breakout EU Major finalist" },
      "Chapter 6 (2025)": { region: "EU", role: "IGL", overall: 88, stats: { igling: 91, mechanics: 85, clutch: 88 }, note: "EU Major top-10 IGL" },
      "Chapter 7 (2026)": { region: "EU", role: "IGL", overall: 93, stats: { igling: 96, mechanics: 90, clutch: 94 }, note: "2nd at 2026 Antwerp Global LAN with Shxrk" }
    }
  },
  {
    id: "tjino", name: "Tjino",
    seasons: {
      "Chapter 5 (2024)": { region: "EU", role: "Fragger", overall: 82, stats: { igling: 73, mechanics: 87, clutch: 81 }, note: "Rising EU mechanical talent" },
      "Chapter 6 (2025)": { region: "EU", role: "Fragger", overall: 90, stats: { igling: 79, mechanics: 95, clutch: 90 }, note: "C6 Major 3 EU Champion with PabloWingu & Fredoxie" },
      "Chapter 7 (2026)": { region: "EU", role: "Fragger", overall: 93, stats: { igling: 82, mechanics: 97, clutch: 93 }, note: "7th at Antwerp LAN (#1 elims) & C7S4 EU Solo Champ" }
    }
  },
  {
    id: "ritual", name: "Ritual",
    seasons: {
      "Chapter 3 (2022)": { region: "NAE", role: "Support", overall: 77, stats: { igling: 75, mechanics: 79, clutch: 78 }, note: "Early NAE qualifier runs" },
      "Chapter 4 (2023)": { region: "NAC", role: "Support", overall: 86, stats: { igling: 84, mechanics: 86, clutch: 88 }, note: "9th at 2023 Copenhagen Global Championship" },
      "Chapter 5 (2024)": { region: "NAC", role: "Support", overall: 87, stats: { igling: 85, mechanics: 87, clutch: 89 }, note: "12th at 2024 Fort Worth Global Championship" },
      "Chapter 6 (2025)": { region: "NAC", role: "Support", overall: 90, stats: { igling: 87, mechanics: 90, clutch: 92 }, note: "Top NAC Major Trio finalist with Peterbot & Cold" },
      "Chapter 7 (2026)": { region: "NAC", role: "Support", overall: 89, stats: { igling: 87, mechanics: 89, clutch: 91 }, note: "11th at 2026 Antwerp Global LAN with Cold" }
    }
  },
  {
    id: "ajerss", name: "Ajerss",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "Support", overall: 83, stats: { igling: 81, mechanics: 84, clutch: 84 }, note: "Consistent NAE Grand Finals support" },
      "Chapter 3 (2022)": { region: "NAE", role: "Support", overall: 86, stats: { igling: 84, mechanics: 86, clutch: 88 }, note: "Top NAE Duo Grand Finalist" },
      "Chapter 4 (2023)": { region: "NAC", role: "Support", overall: 90, stats: { igling: 87, mechanics: 90, clutch: 92 }, note: "C4 Major 3 NAC Champion with Khanada" },
      "Chapter 5 (2024)": { region: "NAC", role: "Support", overall: 86, stats: { igling: 85, mechanics: 86, clutch: 87 }, note: "16th at 2024 Global Championship" },
      "Chapter 6 (2025)": { region: "NAC", role: "Support", overall: 90, stats: { igling: 88, mechanics: 90, clutch: 92 }, note: "C6 Major 1 NAC Champion with Acorn & Pollo" },
      "Chapter 7 (2026)": { region: "NAC", role: "Support", overall: 88, stats: { igling: 86, mechanics: 88, clutch: 90 }, note: "C7S4 NAC Solo FNCS Champion; qualified for Antwerp LAN" }
    }
  },
  {
    id: "dukez", name: "Dukez",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "Support", overall: 88, stats: { igling: 84, mechanics: 89, clutch: 90 }, note: "C2S7 NAE FNCS Champion with Justice & Userz" },
      "Chapter 3 (2022)": { region: "NAE", role: "Support", overall: 88, stats: { igling: 84, mechanics: 89, clutch: 90 }, note: "C3S3 NAE FNCS Champion with Mero" },
      "Chapter 4 (2023)": { region: "NAC", role: "Support", overall: 89, stats: { igling: 85, mechanics: 90, clutch: 91 }, note: "C4 Major 2 NAC Champion with Edgey" },
      "Chapter 5 (2024)": { region: "NAC", role: "Support", overall: 90, stats: { igling: 86, mechanics: 91, clutch: 92 }, note: "C5 Major 1 NAC Champion with Mero" },
      "Chapter 6 (2025)": { region: "NAC", role: "Support", overall: 91, stats: { igling: 87, mechanics: 92, clutch: 93 }, note: "C6 Major 1 NAC Champion with Peterbot & Mero" }
    }
  },
  {
    id: "koyota", name: "Koyota",
    seasons: {
      "Chapter 3 (2022)": { region: "ASIA", role: "Fragger", overall: 72, stats: { igling: 63, mechanics: 78, clutch: 71 }, note: "Rookie Asia cash cup standout" },
      "Chapter 4 (2023)": { region: "ASIA", role: "Fragger", overall: 77, stats: { igling: 68, mechanics: 82, clutch: 76 }, note: "Breakout Asia Grand Finals year" },
      "Chapter 5 (2024)": { region: "ASIA", role: "Fragger", overall: 82, stats: { igling: 73, mechanics: 86, clutch: 81 }, note: "C5 Major 3 Asia Champion with xMipoli" },
      "Chapter 6 (2025)": { region: "ASIA", role: "Fragger", overall: 84, stats: { igling: 75, mechanics: 88, clutch: 83 }, note: "2x C6 Asia Major Champion with Yuma & Rise" },
      "Chapter 7 (2026)": { region: "ASIA", role: "Fragger", overall: 85, stats: { igling: 76, mechanics: 89, clutch: 84 }, note: "2x C7 Asia Champion & 8th at Antwerp LAN" }
    }
  },
  {
    id: "yuma", name: "Yuma",
    seasons: {
      "Chapter 3 (2022)": { region: "ASIA", role: "IGL", overall: 73, stats: { igling: 76, mechanics: 72, clutch: 73 }, note: "Early Asia Grand Finals qualifier" },
      "Chapter 4 (2023)": { region: "ASIA", role: "IGL", overall: 80, stats: { igling: 83, mechanics: 77, clutch: 80 }, note: "C4 Major 2 Asia Champion with Jaemon" },
      "Chapter 5 (2024)": { region: "ASIA", role: "IGL", overall: 79, stats: { igling: 82, mechanics: 77, clutch: 79 }, note: "Top Asia Major finalist" },
      "Chapter 6 (2025)": { region: "ASIA", role: "IGL", overall: 83, stats: { igling: 86, mechanics: 80, clutch: 83 }, note: "2x C6 Asia Major Champion with Koyota & Rise" },
      "Chapter 7 (2026)": { region: "ASIA", role: "IGL", overall: 85, stats: { igling: 88, mechanics: 82, clutch: 85 }, note: "2x C7 Asia Champion & 8th at Antwerp LAN" }
    }
  },
  {
    id: "muz", name: "Muz",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "OCE", role: "Fragger", overall: 86, stats: { igling: 76, mechanics: 89, clutch: 86 }, note: "Won C2S5/S6 OCE, then won C2S8 NAE with Bugha & Mero" },
      "Chapter 3 (2022)": { region: "NAE", role: "Fragger", overall: 86, stats: { igling: 79, mechanics: 89, clutch: 86 }, note: "Full-time NAE Grand Finals competitor" },
      "Chapter 4 (2023)": { region: "NAC", role: "Fragger", overall: 85, stats: { igling: 80, mechanics: 88, clutch: 85 }, note: "30th at 2023 Copenhagen Global Championship" },
      "Chapter 5 (2024)": { region: "NAC", role: "Fragger", overall: 85, stats: { igling: 81, mechanics: 87, clutch: 85 }, note: "27th at 2024 Global Championship" },
      "Chapter 6 (2025)": { region: "NAC", role: "Fragger", overall: 88, stats: { igling: 83, mechanics: 90, clutch: 88 }, note: "10th at 2025 Lyon Global Championship" },
      "Chapter 7 (2026)": { region: "NAC", role: "Fragger", overall: 85, stats: { igling: 81, mechanics: 87, clutch: 85 }, note: "Qualified for 2026 Antwerp Global LAN" }
    }
  },
  {
    id: "k1ng", name: "K1nG",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "BR", role: "Fragger", overall: 85, stats: { igling: 75, mechanics: 88, clutch: 85 }, note: "3x Brazil FNCS Champion (C2S3, C2S5, C2S6)" },
      "Chapter 3 (2022)": { region: "BR", role: "Fragger", overall: 81, stats: { igling: 74, mechanics: 84, clutch: 81 }, note: "Top Brazil Grand Finals contender" },
      "Chapter 4 (2023)": { region: "BR", role: "Fragger", overall: 85, stats: { igling: 77, mechanics: 88, clutch: 85 }, note: "Back-to-back C4 Major 2 & Major 3 BR Champion" },
      "Chapter 5 (2024)": { region: "BR", role: "Fragger", overall: 84, stats: { igling: 77, mechanics: 87, clutch: 84 }, note: "C5 Major 3 Brazil Champion with Fazer" },
      "Chapter 6 (2025)": { region: "BR", role: "Fragger", overall: 83, stats: { igling: 77, mechanics: 85, clutch: 83 }, note: "C6 Major 1 Brazil Champion with Fazer & Phzin" }
    }
  },
  {
    id: "fks", name: "FKS",
    seasons: {
      "Chapter 3 (2022)": { region: "ME", role: "IGL", overall: 80, stats: { igling: 83, mechanics: 77, clutch: 80 }, note: "C3S1 Middle East FNCS Champion with Bleed" },
      "Chapter 4 (2023)": { region: "ME", role: "IGL", overall: 80, stats: { igling: 83, mechanics: 77, clutch: 80 }, note: "Top ME Grand Finals IGL" },
      "Chapter 5 (2024)": { region: "ME", role: "IGL", overall: 82, stats: { igling: 85, mechanics: 79, clutch: 82 }, note: "C5 Major 2 Middle East Champion with Adapter" },
      "Chapter 6 (2025)": { region: "ME", role: "IGL", overall: 84, stats: { igling: 87, mechanics: 81, clutch: 84 }, note: "Multi-time Middle East FNCS Champion" },
      "Chapter 7 (2026)": { region: "ME", role: "IGL", overall: 83, stats: { igling: 86, mechanics: 80, clutch: 83 }, note: "C7 Major 1 Middle East Champion with Hero" }
    }
  },
  {
    id: "th0mashd", name: "Th0masHD",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "Support", overall: 91, stats: { igling: 84, mechanics: 92, clutch: 94 }, note: "Perennial EU Grand Finals podium finisher & sniper specialist" },
      "Chapter 3 (2022)": { region: "EU", role: "Support", overall: 94, stats: { igling: 87, mechanics: 94, clutch: 96 }, note: "2nd at 2022 FNCS Invitational LAN alongside Anas" },
      "Chapter 4 (2023)": { region: "EU", role: "Support", overall: 95, stats: { igling: 88, mechanics: 95, clutch: 97 }, note: "Multiple EU Major podiums & elite LAN clutch anchor" },
      "Chapter 5 (2024)": { region: "EU", role: "Support", overall: 92, stats: { igling: 86, mechanics: 92, clutch: 95 }, note: "Top-5 finisher at 2024 Global Championship with Queasy" },
      "Chapter 6 (2025)": { region: "EU", role: "Support", overall: 86, stats: { igling: 83, mechanics: 86, clutch: 88 }, note: "Veteran EU Trio Grand Finalist" },
      "Chapter 7 (2026)": { region: "EU", role: "Support", overall: 88, stats: { igling: 85, mechanics: 88, clutch: 90 }, note: "22nd at 2026 Antwerp Global LAN with FoCuS" }
    }
  },
  {
    id: "jannisz", name: "JannisZ",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "IGL", overall: 94, stats: { igling: 95, mechanics: 91, clutch: 95 }, note: "C2S2 Solo Champion & C2S5 Trio Champion with Hen & Chapix" },
      "Chapter 3 (2022)": { region: "EU", role: "IGL", overall: 93, stats: { igling: 94, mechanics: 90, clutch: 94 }, note: "C3S3 EU FNCS Champion alongside Vadeal" },
      "Chapter 4 (2023)": { region: "EU", role: "IGL", overall: 87, stats: { igling: 90, mechanics: 84, clutch: 88 }, note: "Consistent EU Major Grand Finals IGL" },
      "Chapter 5 (2024)": { region: "EU", role: "IGL", overall: 84, stats: { igling: 88, mechanics: 81, clutch: 85 }, note: "Veteran EU Major finalist" },
      "Chapter 7 (2026)": { region: "EU", role: "IGL", overall: 89, stats: { igling: 92, mechanics: 86, clutch: 90 }, note: "13th at 2026 Antwerp Global LAN with Rax" }
    }
  },
  {
    id: "aqua", name: "Aqua",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "IGL", overall: 93, stats: { igling: 95, mechanics: 90, clutch: 94 }, note: "World Cup winner & dominant Chapter 2 EU Trio IGL" },
      "Chapter 3 (2022)": { region: "EU", role: "IGL", overall: 94, stats: { igling: 96, mechanics: 90, clutch: 95 }, note: "C3S2 EU FNCS Champion alongside Veno" }
    }
  },
  {
    id: "hen", name: "Hen",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "Fragger", overall: 93, stats: { igling: 78, mechanics: 96, clutch: 93 }, note: "C2S5 EU Trio FNCS Champion with JannisZ & Chapix" },
      "Chapter 3 (2022)": { region: "EU", role: "Fragger", overall: 94, stats: { igling: 79, mechanics: 97, clutch: 94 }, note: "Back-to-back FNCS title in C3S1 with Queasy" }
    }
  },
  {
    id: "chapix", name: "chapix",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "Support", overall: 92, stats: { igling: 86, mechanics: 92, clutch: 94 }, note: "C2S5 EU Trio FNCS Champion with Hen & JannisZ" },
      "Chapter 3 (2022)": { region: "EU", role: "Support", overall: 93, stats: { igling: 87, mechanics: 93, clutch: 95 }, note: "C3S1 EU FNCS Champion with Queasy & Hen" }
    }
  },
  {
    id: "rezonay", name: "Rezon ay",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "Fragger", overall: 93, stats: { igling: 77, mechanics: 97, clutch: 91 }, note: "Iconic Chapter 2 boxfighter alongside Vadeal & Noahreyli" },
      "Chapter 3 (2022)": { region: "EU", role: "Fragger", overall: 89, stats: { igling: 76, mechanics: 93, clutch: 88 }, note: "Consistent EU Duo Grand Finalist" },
      "Chapter 4 (2023)": { region: "EU", role: "Fragger", overall: 86, stats: { igling: 76, mechanics: 90, clutch: 85 }, note: "EU Major Grand Finalist" },
      "Chapter 6 (2025)": { region: "EU", role: "Fragger", overall: 89, stats: { igling: 79, mechanics: 92, clutch: 89 }, note: "Resurgence year in C6 EU Trio Majors" }
    }
  },
  {
    id: "noahreyli", name: "Noahreyli",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "IGL", overall: 92, stats: { igling: 94, mechanics: 90, clutch: 92 }, note: "Led iconic Chapter 2 EU Trio with Vadeal & Rezon ay" },
      "Chapter 3 (2022)": { region: "EU", role: "IGL", overall: 88, stats: { igling: 91, mechanics: 86, clutch: 88 }, note: "2022 Invitational LAN qualifier & EU Major finalist" },
      "Chapter 4 (2023)": { region: "EU", role: "IGL", overall: 84, stats: { igling: 88, mechanics: 81, clutch: 84 }, note: "Veteran EU Major IGL" }
    }
  },
  {
    id: "mrsavage", name: "MrSavage",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "IGL", overall: 88, stats: { igling: 90, mechanics: 87, clutch: 88 }, note: "DreamHack Anaheim winner & perennial EU Trio finalist" },
      "Chapter 3 (2022)": { region: "EU", role: "IGL", overall: 85, stats: { igling: 88, mechanics: 84, clutch: 85 }, note: "2022 FNCS Invitational LAN competitor" },
      "Chapter 4 (2023)": { region: "EU", role: "IGL", overall: 83, stats: { igling: 87, mechanics: 81, clutch: 83 }, note: "EU Major Grand Finalist" },
      "Chapter 6 (2025)": { region: "EU", role: "IGL", overall: 89, stats: { igling: 91, mechanics: 86, clutch: 90 }, note: "Qualified for 2025 Lyon Global LAN via C6 Major 3" }
    }
  },
  {
    id: "andilex", name: "Andilex",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "EU", role: "IGL", overall: 91, stats: { igling: 93, mechanics: 88, clutch: 91 }, note: "C2S2 EU runner-up & dominant French Trio IGL" },
      "Chapter 3 (2022)": { region: "EU", role: "IGL", overall: 87, stats: { igling: 90, mechanics: 84, clutch: 87 }, note: "2022 FNCS Invitational LAN qualifier" },
      "Chapter 4 (2023)": { region: "EU", role: "IGL", overall: 84, stats: { igling: 88, mechanics: 81, clutch: 84 }, note: "Consistent EU Major Grand Finalist" }
    }
  },
  {
    id: "pablowingu", name: "PabloWingu",
    seasons: {
      "Chapter 6 (2025)": { region: "EU", role: "Support", overall: 91, stats: { igling: 87, mechanics: 91, clutch: 93 }, note: "C6 Major 3 EU Champion with Tjino & Fredoxie" },
      "Chapter 7 (2026)": { region: "EU", role: "Support", overall: 92, stats: { igling: 89, mechanics: 92, clutch: 94 }, note: "7th at 2026 Antwerp Global LAN alongside Tjino" }
    }
  },
  {
    id: "fredoxie", name: "Fredoxie",
    seasons: {
      "Chapter 6 (2025)": { region: "EU", role: "IGL", overall: 92, stats: { igling: 94, mechanics: 89, clutch: 92 }, note: "C6 Major 3 EU Champion with Tjino & PabloWingu" },
      "Chapter 7 (2026)": { region: "EU", role: "IGL", overall: 89, stats: { igling: 92, mechanics: 86, clutch: 89 }, note: "Top EU Major & Antwerp LAN IGL" }
    }
  },
  {
    id: "mariuscow", name: "MariusCOW",
    seasons: {
      "Chapter 5 (2024)": { region: "EU", role: "Fragger", overall: 86, stats: { igling: 76, mechanics: 91, clutch: 85 }, note: "Breakout EU Major fragger" },
      "Chapter 6 (2025)": { region: "EU", role: "Fragger", overall: 93, stats: { igling: 81, mechanics: 96, clutch: 93 }, note: "2nd at 2025 Lyon Global LAN with Vanyak3k & Pixie" }
    }
  },
  {
    id: "charyy", name: "charyy",
    seasons: {
      "Chapter 4 (2023)": { region: "EU", role: "Fragger", overall: 84, stats: { igling: 74, mechanics: 89, clutch: 83 }, note: "Emerging EU Major fragger" },
      "Chapter 5 (2024)": { region: "EU", role: "Fragger", overall: 85, stats: { igling: 75, mechanics: 90, clutch: 84 }, note: "Consistent EU Grand Finals fragger" },
      "Chapter 6 (2025)": { region: "EU", role: "Fragger", overall: 91, stats: { igling: 80, mechanics: 94, clutch: 91 }, note: "4th at 2025 Lyon Global LAN with Kami & IDrop" },
      "Chapter 7 (2026)": { region: "EU", role: "Fragger", overall: 86, stats: { igling: 77, mechanics: 90, clutch: 85 }, note: "28th at 2026 Antwerp Global Championship" }
    }
  },
  {
    id: "idrop", name: "IDrop",
    seasons: {
      "Chapter 5 (2024)": { region: "EU", role: "IGL", overall: 84, stats: { igling: 88, mechanics: 81, clutch: 84 }, note: "Consistent EU Major IGL" },
      "Chapter 6 (2025)": { region: "EU", role: "IGL", overall: 91, stats: { igling: 94, mechanics: 88, clutch: 91 }, note: "4th at 2025 Lyon Global LAN with Kami & charyy" },
      "Chapter 7 (2026)": { region: "EU", role: "IGL", overall: 87, stats: { igling: 90, mechanics: 84, clutch: 87 }, note: "24th at 2026 Antwerp Global LAN with Ghonzo" }
    }
  },
  {
    id: "japko", name: "Japko",
    seasons: {
      "Chapter 4 (2023)": { region: "EU", role: "Support", overall: 84, stats: { igling: 81, mechanics: 85, clutch: 85 }, note: "Breakout EU Major support" },
      "Chapter 5 (2024)": { region: "EU", role: "Support", overall: 86, stats: { igling: 83, mechanics: 87, clutch: 87 }, note: "Top-10 EU Major support player" },
      "Chapter 6 (2025)": { region: "EU", role: "Support", overall: 91, stats: { igling: 88, mechanics: 91, clutch: 93 }, note: "3rd at 2025 Lyon Global LAN with Setty & panzer" }
    }
  },
  {
    id: "panzer", name: "panzer",
    seasons: {
      "Chapter 5 (2024)": { region: "EU", role: "Fragger", overall: 85, stats: { igling: 75, mechanics: 90, clutch: 84 }, note: "Rising EU mechanical fragger" },
      "Chapter 6 (2025)": { region: "EU", role: "Fragger", overall: 92, stats: { igling: 80, mechanics: 95, clutch: 91 }, note: "3rd at 2025 Lyon Global LAN with Setty & Japko" }
    }
  },
  {
    id: "darm", name: "Darm",
    seasons: {
      "Chapter 6 (2025)": { region: "EU", role: "Fragger", overall: 89, stats: { igling: 78, mechanics: 93, clutch: 89 }, note: "Top EU Major Trio fragger" },
      "Chapter 7 (2026)": { region: "EU", role: "Fragger", overall: 91, stats: { igling: 80, mechanics: 95, clutch: 90 }, note: "9th at 2026 Antwerp Global LAN with Demus" }
    }
  },
  {
    id: "demus", name: "Demus",
    seasons: {
      "Chapter 6 (2025)": { region: "EU", role: "IGL", overall: 89, stats: { igling: 92, mechanics: 86, clutch: 89 }, note: "Consistent EU Major Grand Finals IGL" },
      "Chapter 7 (2026)": { region: "EU", role: "IGL", overall: 90, stats: { igling: 93, mechanics: 87, clutch: 90 }, note: "9th at 2026 Antwerp Global LAN with Darm" }
    }
  },
  {
    id: "cr1nge", name: "Cr1nge",
    seasons: {
      "Chapter 6 (2025)": { region: "EU", role: "Fragger", overall: 84, stats: { igling: 74, mechanics: 89, clutch: 83 }, note: "Emerging EU mechanical fragger" },
      "Chapter 7 (2026)": { region: "EU", role: "Fragger", overall: 92, stats: { igling: 80, mechanics: 96, clutch: 91 }, note: "6th at 2026 Antwerp Global LAN with Twi" }
    }
  },
  {
    id: "twi", name: "Twi",
    seasons: {
      "Chapter 6 (2025)": { region: "EU", role: "IGL", overall: 84, stats: { igling: 87, mechanics: 81, clutch: 84 }, note: "Up-and-coming EU Grand Finals IGL" },
      "Chapter 7 (2026)": { region: "EU", role: "IGL", overall: 91, stats: { igling: 94, mechanics: 88, clutch: 91 }, note: "6th at 2026 Antwerp Global LAN with Cr1nge" }
    }
  },
  {
    id: "cented", name: "Cented",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "IGL", overall: 93, stats: { igling: 95, mechanics: 90, clutch: 94 }, note: "4x consecutive 2nd-place NAE FNCS finisher with Edgey & Commandment" },
      "Chapter 3 (2022)": { region: "NAE", role: "IGL", overall: 89, stats: { igling: 92, mechanics: 86, clutch: 89 }, note: "Consistent NAE Duo Grand Finals IGL" }
    }
  },
  {
    id: "edgey", name: "Edgey",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "Support", overall: 91, stats: { igling: 87, mechanics: 91, clutch: 93 }, note: "4x NAE FNCS runner-up with Cented & Commandment" },
      "Chapter 3 (2022)": { region: "NAE", role: "Support", overall: 91, stats: { igling: 88, mechanics: 91, clutch: 93 }, note: "C3S2 NAE FNCS Champion alongside Acorn" },
      "Chapter 4 (2023)": { region: "NAC", role: "Support", overall: 90, stats: { igling: 87, mechanics: 90, clutch: 92 }, note: "C4 Major 2 NAC Champion alongside Dukez" }
    }
  },
  {
    id: "commandment", name: "Commandment",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "Fragger", overall: 92, stats: { igling: 80, mechanics: 95, clutch: 92 }, note: "Chapter 2 NAE Trio powerhouse with Cented & Edgey" },
      "Chapter 3 (2022)": { region: "NAE", role: "Fragger", overall: 88, stats: { igling: 79, mechanics: 91, clutch: 88 }, note: "2022 FNCS Invitational LAN qualifier" },
      "Chapter 4 (2023)": { region: "NAC", role: "Fragger", overall: 85, stats: { igling: 78, mechanics: 88, clutch: 85 }, note: "Consistent NAC Major Grand Finalist" }
    }
  },
  {
    id: "deyy", name: "Deyy",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "Fragger", overall: 94, stats: { igling: 76, mechanics: 97, clutch: 94 }, note: "3x NAE Trio FNCS Champion with Mero & Reverse2k" },
      "Chapter 3 (2022)": { region: "NAE", role: "Fragger", overall: 89, stats: { igling: 75, mechanics: 93, clutch: 89 }, note: "Top NAE controller fragger & Grand Finalist" }
    }
  },
  {
    id: "reverse2k", name: "Reverse2k",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "IGL", overall: 92, stats: { igling: 95, mechanics: 86, clutch: 93 }, note: "3x NAE Trio FNCS Champion leading Mero & Deyy" },
      "Chapter 3 (2022)": { region: "NAE", role: "IGL", overall: 86, stats: { igling: 90, mechanics: 81, clutch: 87 }, note: "Veteran NAE Grand Finals IGL" }
    }
  },
  {
    id: "stretch", name: "Stretch",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "IGL", overall: 92, stats: { igling: 94, mechanics: 89, clutch: 92 }, note: "C2S4 NAE Trio FNCS Champion with Zayt & Saf" },
      "Chapter 3 (2022)": { region: "NAE", role: "IGL", overall: 87, stats: { igling: 90, mechanics: 84, clutch: 87 }, note: "Consistent NAE Grand Finals IGL" }
    }
  },
  {
    id: "zayt", name: "Zayt",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "IGL", overall: 91, stats: { igling: 95, mechanics: 86, clutch: 92 }, note: "C2S4 NAE Trio FNCS Champion alongside Saf & Stretch" }
    }
  },
  {
    id: "saf", name: "Saf",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAE", role: "Support", overall: 90, stats: { igling: 87, mechanics: 90, clutch: 92 }, note: "C2S4 NAE Trio FNCS Champion with Zayt & Stretch" },
      "Chapter 3 (2022)": { region: "NAE", role: "Support", overall: 87, stats: { igling: 85, mechanics: 86, clutch: 89 }, note: "Veteran NAE Grand Finals support" }
    }
  },
  {
    id: "arkhram", name: "Arkhram",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAW", role: "Fragger", overall: 94, stats: { igling: 79, mechanics: 96, clutch: 95 }, note: "6x NAW FNCS Champion with EpikWhale & Rehx" },
      "Chapter 3 (2022)": { region: "NAW", role: "Fragger", overall: 87, stats: { igling: 77, mechanics: 90, clutch: 87 }, note: "2022 FNCS Invitational LAN qualifier" }
    }
  },
  {
    id: "ark", name: "Ark",
    seasons: {
      "Chapter 6 (2025)": { region: "NAW", role: "Fragger", overall: 85, stats: { igling: 89, mechanics: 81, clutch: 85 }, note: "C6 Major 2 NAW Champion with Sxhool & Salko" },
      "Chapter 7 (2026)": { region: "NAW", role: "Fragger", overall: 84, stats: { igling: 88, mechanics: 80, clutch: 84 }, note: "2026 Antwerp Global LAN qualifier with Khanada" }
    }
  },
  {
    id: "rehx", name: "Rehx",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "NAW", role: "Support", overall: 89, stats: { igling: 85, mechanics: 90, clutch: 91 }, note: "Multi-time NAW Trio FNCS Champion with EpikWhale & Arkhram" },
      "Chapter 3 (2022)": { region: "NAW", role: "Support", overall: 86, stats: { igling: 83, mechanics: 87, clutch: 87 }, note: "Top NAW Grand Finals support player" }
    }
  },
  {
    id: "eomzo", name: "Eomzo",
    seasons: {
      "Chapter 4 (2023)": { region: "NAC", role: "Fragger", overall: 88, stats: { igling: 77, mechanics: 92, clutch: 88 }, note: "Breakout NAC Major fragger & Copenhagen LAN qualifier" },
      "Chapter 5 (2024)": { region: "NAC", role: "Fragger", overall: 87, stats: { igling: 77, mechanics: 91, clutch: 87 }, note: "Consistent NAC Grand Finals fragger" },
      "Chapter 6 (2025)": { region: "NAC", role: "IGL", overall: 89, stats: { igling: 92, mechanics: 86, clutch: 89 }, note: "Transitioned to IGL; C6 Major 2 finalist with Clix & Higgs" },
      "Chapter 7 (2026)": { region: "NAC", role: "IGL", overall: 86, stats: { igling: 90, mechanics: 83, clutch: 86 }, note: "2026 Antwerp Global Championship IGL" }
    }
  },
  {
    id: "higgs", name: "Higgs",
    seasons: {
      "Chapter 4 (2023)": { region: "NAC", role: "Support", overall: 85, stats: { igling: 83, mechanics: 86, clutch: 87 }, note: "Emerging NAC Major support player" },
      "Chapter 5 (2024)": { region: "NAC", role: "Support", overall: 88, stats: { igling: 85, mechanics: 88, clutch: 90 }, note: "9th at 2024 Fort Worth Global Championship" },
      "Chapter 6 (2025)": { region: "NAC", role: "Support", overall: 88, stats: { igling: 86, mechanics: 88, clutch: 90 }, note: "C6 Major 2 NAC finalist with Clix & Eomzo" },
      "Chapter 7 (2026)": { region: "NAC", role: "IGL", overall: 90, stats: { igling: 93, mechanics: 87, clutch: 90 }, note: "Transitioned to IGL; 10th at 2026 Antwerp LAN with Curve" }
    }
  },
  {
    id: "curve", name: "Curve",
    seasons: {
      "Chapter 6 (2025)": { region: "NAC", role: "Fragger", overall: 85, stats: { igling: 76, mechanics: 90, clutch: 85 }, note: "Breakout NAC mechanical fragger" },
      "Chapter 7 (2026)": { region: "NAC", role: "Fragger", overall: 91, stats: { igling: 81, mechanics: 95, clutch: 91 }, note: "C7 Major 1 NA Champion with Veno & 10th at Antwerp LAN" }
    }
  },
  {
    id: "rise_asia", name: "Rise (Asia)",
    seasons: {
      "Chapter 4 (2023)": { region: "ASIA", role: "Support", overall: 80, stats: { igling: 78, mechanics: 81, clutch: 81 }, note: "Consistent Asia Grand Finals support player" },
      "Chapter 5 (2024)": { region: "ASIA", role: "Support", overall: 82, stats: { igling: 80, mechanics: 83, clutch: 83 }, note: "Top Asia Major finalist" },
      "Chapter 6 (2025)": { region: "ASIA", role: "Support", overall: 84, stats: { igling: 82, mechanics: 84, clutch: 85 }, note: "2x C6 Asia Major Champion with Koyota & Yuma" }
    }
  },
  {
    id: "rise_na", name: "Rise (NA)",
    seasons: {
      "Chapter 3 (2022)": { region: "NAE", role: "IGL", overall: 83, stats: { igling: 86, mechanics: 80, clutch: 83 }, note: "Emerging NAE Grand Finals IGL" },
      "Chapter 4 (2023)": { region: "NAC", role: "IGL", overall: 85, stats: { igling: 88, mechanics: 82, clutch: 85 }, note: "Consistent NAC Major Grand Finals IGL" },
      "Chapter 5 (2024)": { region: "NAC", role: "IGL", overall: 85, stats: { igling: 88, mechanics: 82, clutch: 85 }, note: "Veteran NAC Major IGL" },
      "Chapter 6 (2025)": { region: "NAC", role: "IGL", overall: 84, stats: { igling: 87, mechanics: 81, clutch: 84 }, note: "NAC Trio Major finalist" },
      "Chapter 7 (2026)": { region: "NAC", role: "IGL", overall: 85, stats: { igling: 88, mechanics: 82, clutch: 85 }, note: "Competed at 2026 Antwerp Global LAN alongside Muz" }
    }
  },
  {
    id: "pxmp", name: "PXMP",
    seasons: {
      "Chapter 5 (2024)": { region: "NAW", role: "Fragger", overall: 83, stats: { igling: 74, mechanics: 88, clutch: 82 }, note: "Rising NAW mechanical fragger" },
      "Chapter 6 (2025)": { region: "NAW", role: "Fragger", overall: 86, stats: { igling: 76, mechanics: 90, clutch: 85 }, note: "C6 Major 1 NAW Champion" },
      "Chapter 7 (2026)": { region: "NAW", role: "Fragger", overall: 85, stats: { igling: 76, mechanics: 89, clutch: 84 }, note: "2026 Antwerp Global LAN qualifier with EpikWhale" }
    }
  },
  {
    id: "fazer", name: "Fazer",
    seasons: {
      "Chapter 3 (2022)": { region: "BR", role: "IGL", overall: 81, stats: { igling: 84, mechanics: 78, clutch: 81 }, note: "Top Brazil Grand Finals IGL" },
      "Chapter 4 (2023)": { region: "BR", role: "IGL", overall: 84, stats: { igling: 87, mechanics: 81, clutch: 84 }, note: "Multi-time Brazil FNCS Major Champion" },
      "Chapter 5 (2024)": { region: "BR", role: "IGL", overall: 84, stats: { igling: 87, mechanics: 81, clutch: 84 }, note: "C5 Major 3 Brazil Champion alongside K1nG" },
      "Chapter 6 (2025)": { region: "BR", role: "IGL", overall: 85, stats: { igling: 88, mechanics: 82, clutch: 85 }, note: "C6 Major 1 Brazil Champion with K1nG & Phzin" }
    }
  },
  {
    id: "phzin", name: "Phzin",
    seasons: {
      "Chapter 3 (2022)": { region: "BR", role: "Support", overall: 80, stats: { igling: 78, mechanics: 81, clutch: 81 }, note: "Consistent Brazil FNCS Grand Finalist" },
      "Chapter 4 (2023)": { region: "BR", role: "Support", overall: 83, stats: { igling: 81, mechanics: 84, clutch: 84 }, note: "Multi-time Brazil FNCS Champion" },
      "Chapter 5 (2024)": { region: "BR", role: "Support", overall: 83, stats: { igling: 81, mechanics: 84, clutch: 84 }, note: "2024 Global Championship qualifier" },
      "Chapter 6 (2025)": { region: "BR", role: "Support", overall: 84, stats: { igling: 82, mechanics: 85, clutch: 85 }, note: "C6 Major 1 Brazil Champion with K1nG & Fazer" }
    }
  },
  {
    id: "xmipoli", name: "xMipoli",
    seasons: {
      "Chapter 4 (2023)": { region: "ASIA", role: "Support", overall: 78, stats: { igling: 76, mechanics: 79, clutch: 79 }, note: "Consistent Asia Grand Finals support" },
      "Chapter 5 (2024)": { region: "ASIA", role: "Support", overall: 81, stats: { igling: 79, mechanics: 82, clutch: 82 }, note: "C5 Major 3 Asia Champion alongside Koyota" }
    }
  },
  {
    id: "minipiyo", name: "Minipiyo",
    seasons: {
      "Chapter 5 (2024)": { region: "ASIA", role: "Fragger", overall: 78, stats: { igling: 69, mechanics: 83, clutch: 77 }, note: "Rising Japanese mechanical fragger" },
      "Chapter 6 (2025)": { region: "ASIA", role: "Fragger", overall: 81, stats: { igling: 72, mechanics: 86, clutch: 80 }, note: "Top Asia Major Grand Finalist" },
      "Chapter 7 (2026)": { region: "ASIA", role: "Fragger", overall: 83, stats: { igling: 74, mechanics: 88, clutch: 82 }, note: "Qualified for 2026 Antwerp Global LAN" }
    }
  },
  {
    id: "adapter", name: "Adapter",
    seasons: {
      "Chapter 4 (2023)": { region: "ME", role: "Fragger", overall: 79, stats: { igling: 70, mechanics: 84, clutch: 78 }, note: "Top Middle East FNCS fragger" },
      "Chapter 5 (2024)": { region: "ME", role: "Fragger", overall: 81, stats: { igling: 72, mechanics: 86, clutch: 80 }, note: "C5 Major 2 Middle East Champion with FKS" },
      "Chapter 6 (2025)": { region: "ME", role: "Fragger", overall: 81, stats: { igling: 72, mechanics: 86, clutch: 80 }, note: "Multi-time Middle East Major finalist" }
    }
  },
  {
    id: "hero", name: "Hero",
    seasons: {
      "Chapter 6 (2025)": { region: "ME", role: "Support", overall: 82, stats: { igling: 80, mechanics: 82, clutch: 83 }, note: "C6 Major 1 Middle East Champion with FKS" },
      "Chapter 7 (2026)": { region: "ME", role: "Support", overall: 82, stats: { igling: 80, mechanics: 82, clutch: 83 }, note: "C7 Major 1 Middle East Champion with FKS" }
    }
  },
  {
    id: "alex", name: "Alex",
    seasons: {
      "Chapter 3 (2022)": { region: "OCE", role: "Fragger", overall: 78, stats: { igling: 69, mechanics: 83, clutch: 77 }, note: "Breakout OCE Grand Finals fragger" },
      "Chapter 4 (2023)": { region: "OCE", role: "Fragger", overall: 81, stats: { igling: 72, mechanics: 86, clutch: 80 }, note: "Dominant OCE FNCS Major Champion" },
      "Chapter 5 (2024)": { region: "OCE", role: "Fragger", overall: 82, stats: { igling: 73, mechanics: 87, clutch: 81 }, note: "Multi-time OCE Champion & Global LAN regular" },
      "Chapter 6 (2025)": { region: "OCE", role: "Fragger", overall: 82, stats: { igling: 73, mechanics: 87, clutch: 81 }, note: "Top OCE Trio fragger" }
    }
  },
  {
    id: "worthy", name: "WorthY",
    seasons: {
      "Chapter 2 (2019-2021)": { region: "OCE", role: "IGL", overall: 81, stats: { igling: 84, mechanics: 78, clutch: 81 }, note: "Multi-time Chapter 2 OCE FNCS Champion" },
      "Chapter 3 (2022)": { region: "OCE", role: "IGL", overall: 81, stats: { igling: 84, mechanics: 78, clutch: 81 }, note: "2022 FNCS Invitational LAN qualifier" },
      "Chapter 4 (2023)": { region: "OCE", role: "IGL", overall: 80, stats: { igling: 83, mechanics: 77, clutch: 80 }, note: "Veteran OCE Grand Finals IGL" }
    }
  }
];

const CHEMISTRY_PAIRS = [
  ["peterbot", "pollo"], ["peterbot", "cold"], ["peterbot", "ritual"], ["peterbot", "mero"], ["peterbot", "dukez"],
  ["queasy", "veno"], ["queasy", "merstach"], ["swizzy", "pixie"], ["swizzy", "vanyak3k"], ["swizzy", "merstach"],
  ["acorn", "cold"], ["acorn", "boltz"], ["acorn", "ajerss"], ["acorn", "pollo"], ["kami", "setty"],
  ["bugha", "mero"], ["bugha", "muz"], ["mero", "cooper"], ["mero", "dukez"], ["mero", "muz"],
  ["sky", "scroll"], ["clix", "rapid"], ["khanada", "boltz"], ["khanada", "ajerss"],
  ["shxrk", "t3eny"], ["koyota", "yuma"], ["k1ng", "fazer"],
  ["th0mashd", "queasy"], ["th0mashd", "malibuca"], ["th0mashd", "tayson"],
  ["jannisz", "vadeal"], ["jannisz", "hen"], ["jannisz", "chapix"],
  ["aqua", "veno"], ["hen", "queasy"], ["hen", "chapix"],
  ["rezonay", "vadeal"], ["rezonay", "noahreyli"], ["noahreyli", "vadeal"],
  ["mrsavage", "mongraal"], ["pablowingu", "tjino"], ["pablowingu", "fredoxie"], ["fredoxie", "tjino"],
  ["mariuscow", "vanyak3k"], ["mariuscow", "pixie"],
  ["charyy", "kami"], ["charyy", "idrop"], ["idrop", "kami"],
  ["japko", "setty"], ["japko", "panzer"], ["panzer", "setty"],
  ["darm", "demus"], ["cr1nge", "twi"],
  ["cented", "edgey"], ["cented", "commandment"], ["edgey", "commandment"], ["edgey", "acorn"], ["edgey", "dukez"],
  ["deyy", "mero"], ["deyy", "reverse2k"], ["reverse2k", "mero"],
  ["stretch", "zayt"], ["stretch", "saf"], ["zayt", "saf"],
  ["arkhram", "epikwhale"], ["arkhram", "rehx"], ["arkhram", "reet"], ["rehx", "epikwhale"],
  ["ark", "khanada"],
  ["eomzo", "clix"], ["eomzo", "higgs"], ["higgs", "clix"], ["higgs", "curve"], ["curve", "veno"],
  ["rise_asia", "koyota"], ["rise_asia", "yuma"],
  ["rise_na", "muz"], ["rise_na", "ajerss"],
  ["pxmp", "epikwhale"],
  ["fazer", "phzin"], ["phzin", "k1ng"],
  ["xmipoli", "koyota"],
  ["adapter", "fks"], ["hero", "fks"]
];
