const toDateString = (date) => {
  if (!date) return null
  const dateObj = new Date(date)
  const year = dateObj.getFullYear()
  const month = String(dateObj.getMonth() + 1).padStart(2, '0')
  const day = String(dateObj.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const formatDisplayDate = (date, monthFormat = 'long') => {
  return new Date(date).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: monthFormat,
    day: 'numeric'
  })
}

const formatDateWithDay = date => {
  return new Date(date).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })
}

export { toDateString, formatDisplayDate, formatDateWithDay }
