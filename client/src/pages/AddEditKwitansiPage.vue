<template>
  <div class="add-edit-kwitansi-page">
    <div class="add-edit-kwitansi-page__header">
      <div class="title-section">
        <span class="page-title">{{ pageTitle }}</span>
        <KwitansiStatusTag
          v-if="isViewMode && loadedReceipt"
          :voided-at="loadedReceipt.voidedAt"
          :replaced-by-id="loadedReceipt.replacedById"
        />
      </div>
      <div
        v-if="!isViewMode"
        class="button-section"
      >
        <Button
          v-for="button in buttonList"
          class="button-section__button"
          raised
          :class="{'disabled': isButtonDisabled(button)}"
          :key="button.id"
          :label="button.label"
          :severity="button.severity"
          :variant="button.variant"
          :disabled="isButtonDisabled(button)"
          @click="handleBtnClick(button)"
        />
      </div>
    </div>

    <AddEditKwitansiForm
      :form-data="formData"
      :disabled="isViewMode"
    />
  </div>

  <ConfirmationModal
    :visible-modal="visibleModal"
    :modal-type="modalType"
    @on-close="toggleConfirmationModal"
    @on-confirm="handleConfirm"
  />
</template>

<script setup>
  import { computed, onMounted, reactive, ref } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { useReceiptStore } from '@/stores/receiptStore'
  import { toDateString } from '@/utils/time-formats'
  import { formatReceiptNumber } from '@/utils/receipt-formats'
  import constants from '@/constants'

  import Button from 'primevue/button'
  import AddEditKwitansiForm from '@/components/AddEditKwitansiForm.vue'
  import KwitansiStatusTag from '@/components/KwitansiStatusTag.vue'
  import ConfirmationModal from '@/components/base/ConfirmationModal.vue'

  const buttonList = constants.addEditButtonList

  const route = useRoute()
  const router = useRouter()
  const { addReceipt, correctReceipt, getReceiptDetail } = useReceiptStore()

  const receiptId = computed(() => route.params.id)
  const isCorrectionMode = computed(() => route.meta.mode === 'correct')
  const isViewMode = computed(() => route.meta.mode === 'view')
  const pageTitle = computed(() => {
    const receiptNumber = formatReceiptNumber(receiptId.value)

    if (isCorrectionMode.value) return `Koreksi Kwitansi ${receiptNumber}`
    if (isViewMode.value) return `Kwitansi ${receiptNumber}`
    return 'Buat Kwitansi'
  })

  const loadedReceipt = ref(null)
  const visibleModal = ref(false)
  const modalType = ref('')
  const formData = reactive({
    createdDate: '',
    guestName: '',
    receiptData: [
      {
        roomNumber: '',
        roomType: '',
        checkIn: '',
        checkOut: '',
        pricePerNight: '',
        stayDuration: 0,
        extraBeds: ''
      }
    ]
  })

  const isButtonDisabled = button => button.id !== 'cancel' && isFormDataIncomplete()

  const isFormDataIncomplete = () => {
    let isReceiptDataEmpty = formData.receiptData.some(receipt => isReceiptIncomplete(receipt))
    return !formData.createdDate || !formData.guestName || isReceiptDataEmpty
  }

  const isReceiptIncomplete = receipt => Object.values(receipt).some(v => v === '' || v == null)

  const getModalType = btnId => {
    if (btnId === 'save' && isCorrectionMode.value) return 'correct'
    return btnId
  }

  const handleBtnClick = button => {
    let btnId = button.id

    if (btnId === 'save' || btnId === 'cancel') {
      modalType.value = getModalType(btnId)
      toggleConfirmationModal()
    }
  }

  const toggleConfirmationModal = () => {
    visibleModal.value = !visibleModal.value
  }

  // Dates go out as plain YYYY-MM-DD so the server doesn't shift them to the previous day via UTC
  const toReceiptPayload = data => ({
    createdDate: toDateString(data.createdDate),
    guestName: data.guestName,
    receiptData: data.receiptData.map(item => ({
      ...item,
      checkIn: toDateString(item.checkIn),
      checkOut: toDateString(item.checkOut)
    }))
  })

  const fillForm = receipt => {
    formData.createdDate = new Date(receipt.createdDate)
    formData.guestName = receipt.guestName
    formData.receiptData = receipt.receiptData.map(item => ({
      ...item,
      checkIn: new Date(item.checkIn),
      checkOut: new Date(item.checkOut),
      pricePerNight: Number(item.pricePerNight)
    }))
  }

  const goToListPage = () => {
    router.replace({ name: 'KwitansiListPage' })
  }

  const saveReceipt = async payload => {
    if (!isCorrectionMode.value) {
      await addReceipt(payload)
      return
    }

    const res = await correctReceipt(receiptId.value, payload)
    if (res?.success) {
      goToListPage()
    }
  }

  const handleConfirm = async () => {
    try {
      await saveReceipt(toReceiptPayload(formData))
    } catch (error) {
      console.error(error)
    } finally {
      toggleConfirmationModal()
    }
  }

  const canOpenReceipt = receipt => {
    if (!receipt) return false
    return isViewMode.value || !receipt.voidedAt
  }

  onMounted(async () => {
    if (!isCorrectionMode.value && !isViewMode.value) return

    const receipt = await getReceiptDetail(receiptId.value)
    if (!canOpenReceipt(receipt)) {
      goToListPage()
      return
    }

    loadedReceipt.value = receipt
    fillForm(receipt)
  })
</script>

<style lang="scss" scoped>
  .add-edit-kwitansi-page {
    @include flex-layout(column, 32px);

    &__header {
      @include flex-layout();
      justify-content: space-between;
      align-items: center;

      .title-section {
        @include flex-layout(row, 16px);
        align-items: center;
      }

      .page-title {
        @include font('heading-1');
      }

      .button-section {
        @include flex-layout(row, 24px);
  
        &__button {
          width: 144px;
          height: 48px;
        }

        .disabled {
          cursor: not-allowed
        }
      }
    }
  }
</style>
