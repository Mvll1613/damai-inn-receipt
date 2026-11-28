import { ref } from 'vue'
import { defineStore } from 'pinia'
import httpRequest from '@/api/http-methods'
import apiPath from '@/api/api-path'
import formatQuery from '@/utils/query'

export const useReceiptStore = defineStore('receipt', () => {
  const receiptList = ref([])
  const receiptPagination = ref({})

  const getReceiptList = async (query = {}) => {
    try {
      const res = await httpRequest.getDataViaApi(apiPath.getReceipt + formatQuery(query))
      receiptList.value = res?.data
      receiptPagination.value = res?.pagination
    } catch (error) {
      console.error(error)
    }
  }

  const getReceiptDetail = async (id) => {
    try {
      const res = await httpRequest.getDataViaApi(apiPath.getReceiptDetail(id))
      return res?.data
    } catch (error) {
      console.error(error)
    }
  }

  const addReceipt = async (data) => {
    try {
      const res = await httpRequest.postDataViaApi(apiPath.addReceipt, data)
      return res
    } catch (error) {
      console.error(error)
    }
  }

  const correctReceipt = async (id, data) => {
    try {
      const res = await httpRequest.postDataViaApi(apiPath.correctReceipt(id), data)
      return res
    } catch (error) {
      console.error(error)
    }
  }

  const voidReceipt = async (id) => {
    try {
      const res = await httpRequest.putDataViaApi(apiPath.voidReceipt(id))
      return res
    } catch (error) {
      console.error(error)
    }
  }

  return {
    getReceiptList,
    receiptList,
    receiptPagination,
    getReceiptDetail,
    addReceipt,
    correctReceipt,
    voidReceipt
  }
})
