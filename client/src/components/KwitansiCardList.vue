<template>
  <div class="kwitansi-card-list">
    <div class="filters">
      <IconField>
        <InputText
          v-model="guestName"
          placeholder="Cari nama tamu"
          fluid
          @keypress.enter="emitFilters"
        />
        <InputIcon
          v-if="guestName"
          class="cursor-pointer"
          @click="clearGuestName"
        >
          <i class="pi pi-times" />
        </InputIcon>
      </IconField>

      <DatePicker
        v-model="createdDate"
        placeholder="Cari tanggal pembuatan"
        showIcon
        showClear
        fluid
        @update:modelValue="emitFilters"
      />

      <Select
        v-model="sortOption"
        :options="SORT_OPTIONS"
        optionLabel="label"
        aria-label="Urutkan kwitansi"
        fluid
        @change="emitSort"
      >
        <template #value="{ value }">
          Urutkan: {{ value.label }}
        </template>
      </Select>
    </div>

    <p
      v-if="!receiptList.length"
      class="empty-message"
    >
      Tidak ada data
    </p>

    <article
      v-for="receipt in receiptList"
      :key="receipt.id"
      class="receipt-card"
      role="button"
      tabindex="0"
      @click="emit('on-row-click', receipt)"
      @keydown.enter.self="emit('on-row-click', receipt)"
    >
      <div class="receipt-card__top">
        <span class="receipt-number">{{ formatReceiptNumber(receipt.id) }}</span>
        <KwitansiStatusTag
          :voided-at="receipt.voided_at"
          :replaced-by-id="receipt.replaced_by_id"
        />
      </div>

      <div class="receipt-card__info">
        <span class="guest-name">{{ receipt.guest_name }}</span>
        <span class="created-date">{{ formatDateWithDay(receipt.created_date) }}</span>
      </div>

      <div
        v-if="!receipt.voided_at"
        class="receipt-card__actions"
      >
        <Button
          label="Batalkan"
          icon="pi pi-ban"
          variant="text"
          severity="danger"
          size="small"
          @click.stop="emit('on-void-click', receipt)"
        />
        <Button
          label="Koreksi"
          icon="pi pi-pencil"
          variant="text"
          severity="info"
          size="small"
          @click.stop="emit('on-correct-click', receipt)"
        />
      </div>
    </article>
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  import { storeToRefs } from 'pinia'
  import { useReceiptStore } from '@/stores/receiptStore'
  import { formatDateWithDay, toDateString } from '@/utils/time-formats'
  import { formatReceiptNumber } from '@/utils/receipt-formats'

  import Button from 'primevue/button'
  import DatePicker from 'primevue/datepicker'
  import InputText from 'primevue/inputtext'
  import IconField from 'primevue/iconfield'
  import InputIcon from 'primevue/inputicon'
  import Select from 'primevue/select'
  import KwitansiStatusTag from './KwitansiStatusTag.vue'

  const SORT_OPTIONS = [
    { label: 'Terbaru', sort: 'created_date', order: 'desc' },
    { label: 'Terlama', sort: 'created_date', order: 'asc' },
    { label: 'Nama tamu (A-Z)', sort: 'guest_name', order: 'asc' },
    { label: 'Nama tamu (Z-A)', sort: 'guest_name', order: 'desc' }
  ]

  const { receiptList } = storeToRefs(useReceiptStore())

  const emit = defineEmits([
    'on-filter-change',
    'on-sort-change',
    'on-void-click',
    'on-correct-click',
    'on-row-click'
  ])

  const guestName = ref('')
  const createdDate = ref(null)
  const sortOption = ref(SORT_OPTIONS[0])

  const emitFilters = () => {
    const filters = {}

    if (guestName.value) {
      filters.guestName = guestName.value
    }
    if (createdDate.value) {
      filters.createdDate = toDateString(createdDate.value)
    }

    emit('on-filter-change', filters)
  }

  const clearGuestName = () => {
    guestName.value = ''
    emitFilters()
  }

  const emitSort = () => {
    emit('on-sort-change', {
      sort: sortOption.value.sort,
      order: sortOption.value.order
    })
  }
</script>

<style lang="scss" scoped>
  .kwitansi-card-list {
    @include flex-layout(column, 12px);
  }

  .filters {
    @include flex-layout(column, 8px);
    margin-bottom: 4px;
  }

  .empty-message {
    margin: 0;
    padding: 24px 0;
    color: #64748B;
    text-align: center;
  }

  .receipt-card {
    @include flex-layout(column, 12px);
    padding: 16px;
    border: 1px solid #E2E8F0;
    border-radius: 8px;
    background-color: white;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid #2563EB;
      outline-offset: 2px;
    }

    &__top {
      @include flex-layout();
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    &__info {
      @include flex-layout(column, 2px);
    }

    &__actions {
      @include flex-layout(row, 8px);
      justify-content: flex-end;
      padding-top: 8px;
      border-top: 1px solid #E2E8F0;
    }
  }

  .receipt-number {
    @include font('body-bold');
  }

  .guest-name {
    @include font('body-medium');
  }

  .created-date {
    color: #64748B;
    @include font('small-regular');
  }

  .cursor-pointer {
    cursor: pointer;
  }
</style>
