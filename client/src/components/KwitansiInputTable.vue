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
        <tr>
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
          <td id="room-number">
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
          <td id="room-type">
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
          <td id="check-in">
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
          <td id="check-out">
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
          <td id="stay-duration">
            {{ data.stayDuration }} malam
          </td>
          <td id="price-per-night">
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
          <td id="extra-beds">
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
            id="delete-btn"
          >
            <Button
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

      &:nth-child(8) {
        text-align: center;
      }
    }

    .btn-disabled {
      cursor: not-allowed;
    }
  }
</style>
