// "Mrs. Dennis Schulist" -> "DS", "Nicholas Runolfsdottir V" -> "NR", "Leanne Graham" -> "LG"
const TITLES = new Set(['mr', 'mrs', 'ms', 'miss', 'dr', 'prof'])
const SUFFIXES = new Set(['jr', 'sr', 'ii', 'iii', 'iv', 'v'])

export function getInitials(fullName) {
  const words = fullName
    .split(/\s+/)
    .filter(Boolean)
    .filter((word, index, all) => {
      const clean = word.replace(/\./g, '').toLowerCase()
      const isTitle = index === 0 && all.length > 1 && TITLES.has(clean)
      const isSuffix = index === all.length - 1 && all.length > 1 && SUFFIXES.has(clean)
      return !isTitle && !isSuffix
    })

  if (words.length === 0) return '?'
  const first = words[0][0]
  const last = words.length > 1 ? words[words.length - 1][0] : ''
  return (first + last).toUpperCase()
}
