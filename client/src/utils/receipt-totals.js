export const EXTRA_BED_PRICE = 70000
const TAX_RATE = 0.1

export const countRoomPrice = ({ pricePerNight, stayDuration }) => {
  return parseInt(pricePerNight) * parseInt(stayDuration)
}

const sumBy = (receiptData, getValue) => {
  return receiptData?.reduce((total, item) => total + getValue(item), 0) || 0
}

export const calculateReceiptTotals = receiptData => {
  const roomPrice = sumBy(receiptData, countRoomPrice)
  const extraBeds = sumBy(receiptData, item => parseInt(item.extraBeds))
  const extraBedPrice = extraBeds * EXTRA_BED_PRICE
  const priceBeforeTax = roomPrice + extraBedPrice
  const tax = Math.round(priceBeforeTax * TAX_RATE)

  return {
    roomPrice,
    extraBeds,
    extraBedPrice,
    priceBeforeTax,
    tax,
    grandTotal: priceBeforeTax + tax
  }
}
