<template>
  <div class="kwitansi-list-page">
    <div class="kwitansi-list-page__header">
      <span class="page-title">Daftar Kwitansi</span>
      <Button
        class="kwitansi-list-page__header__button"
        label="Buat Kwitansi"
        severity="info"
        icon="pi pi-plus"
        @click="handleCreateReceipt"
      />
    </div>

    <component
      :is="isCompactLayout ? KwitansiCardList : KwitansiList"
      @on-filter-change="onFilterChange"
      @on-sort-change="onSortChange"
      @on-void-click="openVoidModal"
      @on-correct-click="goToCorrectionPage"
      @on-row-click="openReceipt"
    />

    <Paginator
      v-if="receiptPagination?.totalRecords > 10"
      :first="firstRecordIndex"
      :rows="pagination.limit"
      :total-records="receiptPagination?.totalRecords"
      :rows-per-page-options="[10, 50, 100]"
      :template="PAGINATOR_TEMPLATE"
      current-page-report-template="Halaman {currentPage} dari {totalPages}"
      @page="onPageChange"
    />
  </div>

  <ConfirmationModal
    :visible-modal="visibleVoidModal"
    modal-type="void"
    @on-close="closeVoidModal"
    @on-confirm="handleVoidConfirm"
  />
</template>

<script setup>
  import { computed, onMounted, reactive, ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { storeToRefs } from 'pinia'
  import { useReceiptStore } from '@/stores/receiptStore'
  import { useCompactLayout } from '@/composables/useCompactLayout'

  import Button from 'primevue/button'
  import Paginator from 'primevue/paginator'
  import KwitansiList from '@/components/KwitansiList.vue'
  import KwitansiCardList from '@/components/KwitansiCardList.vue'
  import ConfirmationModal from '@/components/base/ConfirmationModal.vue'

  const PAGINATOR_TEMPLATE = {
    '1023px': 'PrevPageLink CurrentPageReport NextPageLink',
    default: 'FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown'
  }

  const router = useRouter()
  const isCompactLayout = useCompactLayout()
  const { getReceiptList, voidReceipt } = useReceiptStore()
  const { receiptPagination } = storeToRefs(useReceiptStore())

  const pagination = reactive({
    page: 1,
    limit: 10
  })
  const activeFilters = ref({})
  const activeSort = ref({})
  const visibleVoidModal = ref(false)
  const receiptToVoid = ref(null)

  const firstRecordIndex = computed(() => (pagination.page - 1) * pagination.limit)

  const handleCreateReceipt = () => {
    router.push('/kwitansi/add')
  }

  const fetchReceiptList = () => {
    getReceiptList({
      ...pagination,
      ...activeFilters.value,
      ...activeSort.value
    })
  }

  const onPageChange = (event) => {
    pagination.page = event.page + 1
    pagination.limit = event.rows
    fetchReceiptList()
  }

  const onFilterChange = (filters) => {
    activeFilters.value = filters
    pagination.page = 1
    fetchReceiptList()
  }

  const onSortChange = (sort) => {
    activeSort.value = sort
    pagination.page = 1
    fetchReceiptList()
  }

  const goToCorrectionPage = (receipt) => {
    router.push({ name: 'CorrectKwitansiPage', params: { id: receipt.id } })
  }

  const openReceipt = (receipt) => {
    if (!receipt.voided_at) {
      goToCorrectionPage(receipt)
      return
    }

    router.push({ name: 'KwitansiDetailPage', params: { id: receipt.id } })
  }

  const openVoidModal = (receipt) => {
    receiptToVoid.value = receipt
    visibleVoidModal.value = true
  }

  const closeVoidModal = () => {
    visibleVoidModal.value = false
    receiptToVoid.value = null
  }

  const handleVoidConfirm = async () => {
    await voidReceipt(receiptToVoid.value.id)
    closeVoidModal()
    fetchReceiptList()
  }

  onMounted(() => {
    fetchReceiptList()
  })
</script>

<style lang="scss" scoped>
  .kwitansi-list-page {
    @include flex-layout(column);
    min-height: 100vh;

    &__header {
      @include flex-layout();
      width: 100%;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 28px;

      & .page-title {
        @include font('heading-1')
      }

      &__button {
        height: 48px;
      }
    }

    @include compact-layout {
      &__header {
        flex-direction: column;
        align-items: stretch;
        gap: 16px;
        margin-bottom: 16px;

        & .page-title {
          @include font('heading-2');
        }
      }
    }
  }
</style>


