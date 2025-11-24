// Mock data for development - replace with real CSV data later

export const mockTempoData = {
  allSongs: [
    { year: 2000, bpm: 118 },
    { year: 2002, bpm: 120 },
    { year: 2004, bpm: 119 },
    { year: 2006, bpm: 121 },
    { year: 2008, bpm: 122 },
    { year: 2010, bpm: 124 },
    { year: 2012, bpm: 125 },
    { year: 2014, bpm: 127 },
    { year: 2016, bpm: 128 },
    { year: 2018, bpm: 130 },
    { year: 2020, bpm: 131 },
    { year: 2022, bpm: 132 },
    { year: 2024, bpm: 133 },
  ],
  topSongs: [
    { year: 2000, bpm: 122 },
    { year: 2002, bpm: 124 },
    { year: 2004, bpm: 123 },
    { year: 2006, bpm: 125 },
    { year: 2008, bpm: 127 },
    { year: 2010, bpm: 129 },
    { year: 2012, bpm: 131 },
    { year: 2014, bpm: 133 },
    { year: 2016, bpm: 135 },
    { year: 2018, bpm: 137 },
    { year: 2020, bpm: 139 },
    { year: 2022, bpm: 140 },
    { year: 2024, bpm: 141 },
  ],
}

export const mockScatterData = {
  "2000s": Array.from({ length: 20 }, () => ({
    energy: 0.3 + Math.random() * 0.4,
    danceability: 0.3 + Math.random() * 0.4,
  })),
  "2010s": Array.from({ length: 20 }, () => ({
    energy: 0.5 + Math.random() * 0.4,
    danceability: 0.5 + Math.random() * 0.35,
  })),
  "2020s": Array.from({ length: 20 }, () => ({
    energy: 0.6 + Math.random() * 0.35,
    danceability: 0.6 + Math.random() * 0.35,
  })),
}

export const mockValenceData = [
  { year: 2000, valence: 0.68 },
  { year: 2002, valence: 0.66 },
  { year: 2004, valence: 0.65 },
  { year: 2006, valence: 0.64 },
  { year: 2008, valence: 0.62 },
  { year: 2010, valence: 0.61 },
  { year: 2012, valence: 0.59 },
  { year: 2014, valence: 0.58 },
  { year: 2016, valence: 0.57 },
  { year: 2018, valence: 0.56 },
  { year: 2020, valence: 0.54 },
  { year: 2022, valence: 0.53 },
  { year: 2024, valence: 0.52 },
]

export const mockGenreData = {
  pop: [
    { year: 2000, energy: 0.65, valence: 0.72, danceability: 0.68, acousticness: 0.28 },
    { year: 2005, energy: 0.68, valence: 0.68, danceability: 0.7, acousticness: 0.22 },
    { year: 2010, energy: 0.72, valence: 0.65, danceability: 0.73, acousticness: 0.18 },
    { year: 2015, energy: 0.75, valence: 0.62, danceability: 0.76, acousticness: 0.14 },
    { year: 2020, energy: 0.78, valence: 0.58, danceability: 0.79, acousticness: 0.1 },
    { year: 2024, energy: 0.82, valence: 0.55, danceability: 0.82, acousticness: 0.08 },
  ],
  hiphop: [
    { year: 2000, energy: 0.7, valence: 0.6, danceability: 0.75, acousticness: 0.12 },
    { year: 2005, energy: 0.72, valence: 0.58, danceability: 0.77, acousticness: 0.1 },
    { year: 2010, energy: 0.75, valence: 0.56, danceability: 0.8, acousticness: 0.08 },
    { year: 2015, energy: 0.78, valence: 0.54, danceability: 0.82, acousticness: 0.06 },
    { year: 2020, energy: 0.82, valence: 0.52, danceability: 0.85, acousticness: 0.05 },
    { year: 2024, energy: 0.85, valence: 0.5, danceability: 0.87, acousticness: 0.04 },
  ],
  rock: [
    { year: 2000, energy: 0.8, valence: 0.55, danceability: 0.5, acousticness: 0.25 },
    { year: 2005, energy: 0.78, valence: 0.53, danceability: 0.48, acousticness: 0.22 },
    { year: 2010, energy: 0.76, valence: 0.51, danceability: 0.46, acousticness: 0.2 },
    { year: 2015, energy: 0.74, valence: 0.49, danceability: 0.44, acousticness: 0.18 },
    { year: 2020, energy: 0.72, valence: 0.47, danceability: 0.42, acousticness: 0.16 },
    { year: 2024, energy: 0.7, valence: 0.45, danceability: 0.4, acousticness: 0.15 },
  ],
}

export const mockLoudnessData = [
  { year: 2000, loudness: -9.2 },
  { year: 2002, loudness: -8.8 },
  { year: 2004, loudness: -8.3 },
  { year: 2006, loudness: -7.9 },
  { year: 2008, loudness: -7.4 },
  { year: 2010, loudness: -6.8 },
  { year: 2012, loudness: -6.3 },
  { year: 2014, loudness: -5.8 },
  { year: 2016, loudness: -5.2 },
  { year: 2018, loudness: -4.7 },
  { year: 2020, loudness: -4.3 },
  { year: 2022, loudness: -4.0 },
  { year: 2024, loudness: -3.8 },
]

export const mockDurationData = [
  { year: 2000, duration: 250 },
  { year: 2002, duration: 248 },
  { year: 2004, duration: 245 },
  { year: 2006, duration: 242 },
  { year: 2008, duration: 238 },
  { year: 2010, duration: 235 },
  { year: 2012, duration: 230 },
  { year: 2014, duration: 225 },
  { year: 2016, duration: 220 },
  { year: 2018, duration: 215 },
  { year: 2020, duration: 205 },
  { year: 2022, duration: 195 },
  { year: 2024, duration: 185 },
]

export const mockAcousticData = [
  { year: 2000, acousticness: 0.35 },
  { year: 2002, acousticness: 0.32 },
  { year: 2004, acousticness: 0.29 },
  { year: 2006, acousticness: 0.26 },
  { year: 2008, acousticness: 0.23 },
  { year: 2010, acousticness: 0.2 },
  { year: 2012, acousticness: 0.17 },
  { year: 2014, acousticness: 0.14 },
  { year: 2016, acousticness: 0.11 },
  { year: 2018, acousticness: 0.09 },
  { year: 2020, acousticness: 0.07 },
  { year: 2022, acousticness: 0.06 },
  { year: 2024, acousticness: 0.05 },
]

export const mockHitFormulaData = [
  { year: 2000, energy: 0.6, danceability: 0.65, valence: 0.7, acousticness: 0.3, bpm: 118, loudness: -9.2 },
  { year: 2005, energy: 0.68, danceability: 0.7, valence: 0.65, acousticness: 0.22, bpm: 121, loudness: -8.0 },
  { year: 2010, energy: 0.72, danceability: 0.74, valence: 0.61, acousticness: 0.18, bpm: 124, loudness: -6.8 },
  { year: 2015, energy: 0.78, danceability: 0.78, valence: 0.58, acousticness: 0.12, bpm: 128, loudness: -5.5 },
  { year: 2020, energy: 0.84, danceability: 0.81, valence: 0.54, acousticness: 0.07, bpm: 131, loudness: -4.3 },
  { year: 2024, energy: 0.88, danceability: 0.82, valence: 0.52, acousticness: 0.05, bpm: 133, loudness: -3.8 },
]

export const mockDecadeComparison = {
  "2000s": {
    bpm: 119,
    energy: 0.62,
    valence: 0.67,
    loudness: -8.5,
    duration: 245,
  },
  "2010s": {
    bpm: 125,
    energy: 0.74,
    valence: 0.6,
    loudness: -6.2,
    duration: 228,
  },
  "2020s": {
    bpm: 132,
    energy: 0.85,
    valence: 0.53,
    loudness: -4.1,
    duration: 195,
  },
}
