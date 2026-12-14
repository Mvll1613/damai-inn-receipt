<template>
  <div
    v-if="!disabled"
    class="add-row-btn"
  >
    <Button
      icon="pi pi-plus"
      size="small"
      label="Tambah"
      variant="outlined"
      raised
      @click="addTableRow"
    />
  </div>

  <div class="kwitansi-input-table">
    <table>
      <tbody>
        <tr class="header-row">
          <th class="required">No. Kamar</th>
          <th class="required">Tipe Kamar</th>
          <th class="required">Check-In</th>
          <th class="required">Check-Out</th>
          <th>Durasi Inap</th>
          <th class="required">Harga per malam</th>
          <th>
            <div class="extra-bed-header">
              <span class="required">Extra bed</span>
              <span
                v-tooltip.top="'Masukkan angka 0 jika pengunjung tidak memesan extra bed'"
                class="pi pi-info-circle"
                style="color: #737373;"
              />
            </div>
          </th>
          <th v-if="!disabled">Aksi</th>
        </tr>
  
        <!-- Input row -->
        <tr
          v-for="(data, index) in receiptData"
          :key="index"
        >
          <td class="room-title">Kamar {{ index + 1 }}</td>
          <td class="room-number">
            <span class="field-label required">No. kamar</span>
            <InputMessage>
              <template #input-field>
                <InputText
                  v-model="data.roomNumber"
                  placeholder="No. kamar"
                  fluid
                  :disabled="disabled"
                />
              </template>
            </InputMessage>
          </td>
          <td class="room-type">
            <span class="field-label required">Tipe kamar</span>
            <InputMessage>
              <template #input-field>
                <Select
                  v-model="data.roomType"
                  :options="roomTypeOptions"
                  optionLabel="label"
                  optionValue="value"
                  placeholder="Pilih tipe kamar"
                  fluid
                  :disabled="disabled"
                />
              </template>
            </InputMessage>
          </td>
          <td class="check-in">
            <span class="field-label required">Check-in</span>
            <InputMessage>
              <template #input-field>
                <DatePicker
                  v-model="data.checkIn"
                  showIcon
                  iconDisplay="input"
                  dateFormat="dd M yy"
                  placeholder="Pilih tanggal"
                  :disabled="disabled"
                />
              </template>
            </InputMessage>
          </td>
          <td class="check-out">
            <span class="field-label required">Check-out</span>
            <InputMessage>
              <template #input-field>
                <DatePicker
                  v-model="data.checkOut"
                  showIcon
                  iconDisplay="input"
                  dateFormat="dd M yy"
                  placeholder="Pilih tanggal"
                  :disabled="disabled"
                />
              </template>
            </InputMessage>
          </td>
          <td class="stay-duration">
            <span class="field-label">Durasi inap</span>
            {{ data.stayDuration }} malam
          </td>
          <td class="price-per-night">
            <span class="field-label required">Harga per malam</span>
            <InputMessage>
              <template #input-field>
                <InputNumber
                  v-model="data.pricePerNight"
                  placeholder="Masukkan harga"
                  fluid
                  mode="currency"
                  inputId="currency-indonesia"
                  currency="IDR"
                  locale="id-ID"
                  :disabled="disabled"
                />
              </template>
            </InputMessage>
          </td>
          <td class="extra-beds">
            <span class="field-label required">Extra bed</span>
            <InputMessage>
              <template #input-field>
                <InputNumber
                  v-model="data.extraBeds"
                  placeholder="Berapa extrabed?"
                  fluid
                  suffix=" pcs"
                  :disabled="disabled"
                />
              </template>
            </InputMessage>
          </td>
          <td
            v-if="!disabled"
            class="delete-btn"
          >
            <Button
              aria-label="Hapus kamar"
              icon="pi pi-trash"
              variant="text"
              severity="danger"
              rounded
              :disabled="isBtnDisabled"
              :class="{ 'btn-disabled': isBtnDisabled }"
              @click="deleteTableRow(index)"
            />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
  import { computed, toRef, watch } from 'vue'
  import constants from '@/constants'
  
  import Select from 'primevue/select'
  import DatePicker from 'primevue/datepicker'
  import InputText from 'primevue/inputtext'
  import InputNumber from 'primevue/inputnumber'
  import Button from 'primevue/button'

  import InputMessage from './base/InputMessage.vue'

  const roomTypeOptions = constants.roomTypeOptions

  const props = defineProps({
    receiptData: Object,
    disabled: Boolean
  })

  const receiptData = toRef(props, 'receiptData')

  const isBtnDisabled = computed(() => receiptData.value?.length === 1)

  const calculateStayDuration = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return 0
    
    const startDate = new Date(checkIn)
    const endDate = new Date(checkOut)
    
    const diffTime = endDate - startDate
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    return diffDays > 0 ? diffDays : 0
  }

  const addTableRow = () => {
    receiptData.value.push({
      roomNumber: '',
      roomType: '',
      checkIn: '',
      checkOut: '',
      pricePerNight: '',
      stayDuration: 0,
      extraBeds: ''
    })
  }

  const deleteTableRow = index => {
    receiptData.value.splice(index, 1)
  }

  watch(receiptData, (newData) => {
    if (!newData) return
    
    newData.forEach((item) => {
      if (item.checkIn && item.checkOut) {
        item.stayDuration = calculateStayDuration(item.checkIn, item.checkOut)
      }
    })
  }, { deep: true })
</script>

<style lang="scss" scoped>
  .add-row-btn {
    @include flex-layout(column);
    align-items: flex-end;
    margin-bottom: 8px;
  }

  .kwitansi-input-table {
    @include flex-layout(column, 8px);
    overflow-x: auto;

    table {
      min-width: 1384px;
      border-collapse: collapse;
    }

    th {
      @include font('small-bold');
      padding: 8px;
      background-color: #DBEAFE;
      text-align: left;

      &:nth-child(1) {
        width: 10%;
      }
      &:nth-child(2) {
        width: 13%;
      }
      &:nth-child(3) {
        width: 15%;
      }
      &:nth-child(4) {
        width: 15%;
      }
      &:nth-child(5) {
        width: 12%;
      }
      &:nth-child(6) {
        width: 17%;
      }
      &:nth-child(7) {
        width: 13%;
      }
      &:nth-child(8) {
        width: 5%;
        text-align: center;
      }

      & .extra-bed-header {
        @include flex-layout(row, 8px);
        align-items: center;
      }
    }

    .required::after {
      content: ' *';
      color: red;
    }

    td {
      padding: 16px 8px;
      border-bottom: 2px solid #D4D4D4;
    }

    .delete-btn {
      text-align: center;
    }

    .room-title,
    .field-label {
      display: none;
    }

    .btn-disabled {
      cursor: not-allowed;
    }

    @include compact-layout {
      overflow-x: visible;

      table,
      tbody {
        display: block;
        min-width: 0;
      }

      .header-row {
        display: none;
      }

      tr {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        grid-template-areas:
          'title delete'
          'room-number room-type'
          'check-in check-out'
          'price price'
          'duration extra-beds';
        gap: 12px;
        margin-bottom: 12px;
        padding: 16px;
        border: 1px solid #E2E8F0;
        border-radius: 8px;
        background-color: white;
      }

      td {
        padding: 0;
        border-bottom: none;
      }

      .room-title {
        display: block;
        grid-area: title;
        align-self: center;
        @include font('body-bold');
      }

      .field-label {
        display: block;
        margin-bottom: 6px;
        @include font('small-medium');
      }

      .room-number { grid-area: room-number; }
      .room-type { grid-area: room-type; }
      .check-in { grid-area: check-in; }
      .check-out { grid-area: check-out; }
      .price-per-night { grid-area: price; }
      .stay-duration { grid-area: duration; }
      .extra-beds { grid-area: extra-beds; }

      .delete-btn {
        grid-area: delete;
        justify-self: end;
      }

      :deep(.p-datepicker) {
        width: 100%;
      }

      :deep(.p-datepicker-input) {
        padding-left: 10px;
        padding-right: 30px;
      }

      :deep(.p-datepicker-input-icon-container) {
        inset-inline-end: 8px;
      }
    }
  }
</style>
