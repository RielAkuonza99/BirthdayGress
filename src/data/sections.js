import { siteConfig } from './siteConfig'

// Semua bagian sekarang tersedia. id harus sama dengan id elemen section-nya.
// Feature flag di siteConfig bisa menyembunyikan bagian opsional dari navigasi.
const featureFor = {
  gallery: 'gallery',
  game: 'game',
  christmas: 'christmas',
  letter: 'letter',
  poster: 'poster'
}

const allSections = [
  { id: 'opening', label: 'Awal', short: 'Awal' },
  { id: 'greeting', label: 'Kartu Ucapan', short: 'Kartu' },
  { id: 'cake', label: 'Kue Ulang Tahun', short: 'Kue' },
  { id: 'gallery', label: 'Kenangan', short: 'Kenangan' },
  { id: 'game', label: 'Balon Gummy', short: 'Balon' },
  { id: 'christmas', label: 'Berkat Natal', short: 'Natal' },
  { id: 'letter', label: 'Surat Rahasia', short: 'Surat' },
  { id: 'poster', label: 'Karya Spesial', short: 'Karya' },
  { id: 'final', label: 'Pesta Penutup', short: 'Penutup' }
]

export const sections = allSections.filter((section) => {
  const feature = featureFor[section.id]
  return !feature || siteConfig.features[feature] !== false
})
