const apiPath = {
  getReceipt: '/api/receipts/list',
  getReceiptDetail: id => `/api/receipts/detail/${id}`,
  addReceipt: '/api/receipts/add',
  correctReceipt: id => `/api/receipts/correct/${id}`,
  voidReceipt: id => `/api/receipts/void/${id}`
}

export default apiPath
