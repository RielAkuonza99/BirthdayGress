import { siteConfig } from './siteConfig'

// Every section is available now. Keep the id in sync with the matching element id.
// Feature flags in siteConfig can hide optional sections from the navigation.
const featureFor = {
  gallery: 'gallery',
  game: 'game',
  christmas: 'christmas',
  letter: 'letter',
  poster: 'poster'
}

const allSections = [
  { id: 'opening', label: 'Opening', short: 'Start' },
  { id: 'greeting', label: 'Greeting Card', short: 'Greeting' },
  { id: 'cake', label: 'Birthday Cake', short: 'Cake' },
  { id: 'gallery', label: 'Gallery', short: 'Gallery' },
  { id: 'game', label: 'Balloon Game', short: 'Game' },
  { id: 'christmas', label: 'Christmas Blessings', short: 'Christmas' },
  { id: 'letter', label: 'Secret Letter', short: 'Letter' },
  { id: 'poster', label: 'Birthday Poster', short: 'Poster' },
  { id: 'final', label: 'Final Celebration', short: 'Finale' }
]

export const sections = allSections.filter((section) => {
  const feature = featureFor[section.id]
  return !feature || siteConfig.features[feature] !== false
})
