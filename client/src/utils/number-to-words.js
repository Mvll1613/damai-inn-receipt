const BASIC_NUMBERS = [
  '', 'satu', 'dua', 'tiga', 'empat', 'lima',
  'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'
]

const SCALES = [
  { value: 1_000_000_000_000, name: 'triliun' },
  { value: 1_000_000_000, name: 'miliar' },
  { value: 1_000_000, name: 'juta' },
  { value: 1_000, name: 'ribu' },
  { value: 100, name: 'ratus' },
  { value: 10, name: 'puluh' }
]

const spellNumber = number => {
  if (number < BASIC_NUMBERS.length) return BASIC_NUMBERS[number]
  if (number < 20) return `${BASIC_NUMBERS[number - 10]} belas`
  if (number >= 100 && number < 200) return `seratus ${spellNumber(number - 100)}`
  if (number >= 1000 && number < 2000) return `seribu ${spellNumber(number - 1000)}`

  const { value, name } = SCALES.find(scale => number >= scale.value)
  return `${spellNumber(Math.floor(number / value))} ${name} ${spellNumber(number % value)}`
}

export const formatRupiahInWords = amount => {
  const words = `${spellNumber(amount) || 'nol'} rupiah`.replace(/\s+/g, ' ')
  return words.charAt(0).toUpperCase() + words.slice(1)
}
