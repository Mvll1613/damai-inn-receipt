<template>
  <Teleport to="body">
    <div class="kwitansi-print">
      <section
        v-for="copyLabel in COPY_LABELS"
        :key="copyLabel"
        class="receipt"
      >
        <div class="receipt__header">
          <div>
            <img
              class="logo"
              src="/damai-inn-logo-full.png"
              alt="damai-inn-logo"
            >
            <div class="contact">
              Jl. Jend. Sudirman No. 19 Pangkalpinang - Bangka<br>
              Telp/Fax (0717) 421253 · www.damaiinn.com
            </div>
          </div>

          <div class="heading">
            <div class="heading__title">KWITANSI</div>
            <div class="heading__number">No. {{ formatReceiptNumber(receipt.id) }}</div>
            <div class="heading__copy">{{ copyLabel }}</div>
          </div>
        </div>

        <div class="receipt__recipient">
          <div>
            <span class="muted">Kepada Yth.</span>
            <span class="guest-name">{{ receipt.guestName }}</span>
          </div>
          <div class="issued-date">Pangkalpinang, {{ formatDisplayDate(receipt.createdDate) }}</div>
        </div>

        <table>
          <colgroup>
            <col style="width: 6%">
            <col style="width: 13%">
            <col style="width: 39%">
            <col style="width: 12%">
            <col style="width: 14%">
            <col style="width: 16%">
          </colgroup>
          <thead>
            <tr>
              <th>No.</th>
              <th>No. Kamar</th>
              <th>Keterangan</th>
              <th>Lama</th>
              <th class="amount">Harga</th>
              <th class="amount">Jumlah</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in receipt.receiptData"
              :key="index"
            >
              <td>{{ index + 1 }}</td>
              <td>{{ item.roomNumber }}</td>
              <td>
                {{ getRoomTypeLabel(item.roomType) }}
                <span class="muted">· {{ formatStayPeriod(item) }}</span>
              </td>
              <td>{{ item.stayDuration }} malam</td>
              <td class="amount">{{ formatPrice(item.pricePerNight) }}</td>
              <td class="amount">{{ formatPrice(countRoomPrice(item)) }}</td>
            </tr>
            <tr v-if="totals.extraBeds">
              <td />
              <td />
              <td>Extra bed</td>
              <td>{{ totals.extraBeds }} unit</td>
              <td class="amount">{{ formatPrice(EXTRA_BED_PRICE) }}</td>
              <td class="amount">{{ formatPrice(totals.extraBedPrice) }}</td>
            </tr>
          </tbody>
        </table>

        <div class="receipt__closing">
          <div class="summary">
            <div class="summary__item">
              <span class="muted">Subtotal</span>
              <span>{{ formatPrice(totals.priceBeforeTax) }}</span>
            </div>
            <div class="summary__item">
              <span class="muted">Pajak hotel 10%</span>
              <span>{{ formatPrice(totals.tax) }}</span>
            </div>
            <div class="summary__item grand-total">
              <span>Total</span>
              <span>Rp {{ formatPrice(totals.grandTotal) }}</span>
            </div>
          </div>

          <div class="amount-in-words">
            Terbilang: <b>{{ formatRupiahInWords(totals.grandTotal) }}</b>
          </div>

          <div class="signatures">
            <div class="signatures__item">Tanda terima,</div>
            <div class="signatures__item">Hormat kami,</div>
          </div>
        </div>
      </section>
    </div>
  </Teleport>
</template>

<script setup>
  import { computed } from 'vue'
  import { formatPrice } from '@/utils/price-formats'
  import { formatDisplayDate } from '@/utils/time-formats'
  import { formatReceiptNumber } from '@/utils/receipt-formats'
  import { formatRupiahInWords } from '@/utils/number-to-words'
  import { calculateReceiptTotals, countRoomPrice, EXTRA_BED_PRICE } from '@/utils/receipt-totals'
  import constants from '@/constants'

  const COPY_LABELS = ['Lembar tamu', 'Arsip']

  const props = defineProps({
    receipt: Object
  })

  const totals = computed(() => calculateReceiptTotals(props.receipt.receiptData))

  const getRoomTypeLabel = roomType => {
    return constants.roomTypeOptions.find(option => option.value === roomType)?.label || roomType
  }

  const formatStayPeriod = ({ checkIn, checkOut }) => {
    return `${formatDisplayDate(checkIn, 'short')} – ${formatDisplayDate(checkOut, 'short')}`
  }
</script>

<style lang="scss">
  .kwitansi-print {
    display: none;
  }

  @page kwitansi {
    size: A4 portrait;
    margin: 0;
  }

  @media print {
    body:has(> .kwitansi-print) {
      background-color: white;

      > *:not(.kwitansi-print) {
        display: none !important;
      }
    }

    .kwitansi-print {
      display: block;
      page: kwitansi;
    }
  }
</style>

<style lang="scss" scoped>
  $brand-color: #1B7FAE;
  $brand-text-color: #14648A;

  .kwitansi-print {
    color: #262626;
    font-size: 9pt;
    line-height: 1.4;
    print-color-adjust: exact;
  }

  .receipt {
    @include flex-layout(column);
    box-sizing: border-box;
    width: 210mm;
    // Two copies fill one A4 page; a longer receipt pushes the second copy to its own page
    min-height: 148mm;
    padding: 9mm 13mm 7mm;
    break-inside: avoid;

    & + & {
      border-top: 0.3mm dashed #A3A3A3;
    }

    &__header,
    &__recipient {
      @include flex-layout();
      justify-content: space-between;
    }

    &__recipient {
      gap: 8mm;
      align-items: baseline;
      margin: 5mm 0 3mm;
    }

    &__closing {
      @include flex-layout(column);
      flex-grow: 1;
      break-inside: avoid;
    }
  }

  .muted,
  .contact,
  .heading__copy {
    color: #595959;
  }

  .logo {
    display: block;
    width: 58mm;
  }

  .contact {
    margin-top: 2mm;
    font-size: 8pt;
  }

  .heading {
    text-align: right;

    &__title {
      color: $brand-text-color;
      font-size: 18pt;
      font-weight: 600;
      line-height: 1.1;
      letter-spacing: 0.6mm;
    }

    &__number {
      margin-top: 1mm;
      font-size: 11pt;
      font-weight: 600;
    }

    &__copy {
      font-size: 8pt;
    }
  }

  .guest-name {
    margin-left: 1mm;
    font-size: 11pt;
    font-weight: 600;
  }

  .issued-date {
    white-space: nowrap;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
  }

  th,
  td {
    padding: 1.5mm;
    text-align: left;
    vertical-align: top;
    overflow-wrap: anywhere;
  }

  th {
    border-top: 0.5mm solid $brand-color;
    border-bottom: 0.2mm solid $brand-color;
    color: $brand-text-color;
    font-weight: 600;
  }

  td {
    border-bottom: 0.2mm solid #D4D4D4;
  }

  .amount {
    text-align: right;
  }

  .summary {
    width: 72mm;
    margin: 2mm 0 0 auto;

    &__item {
      @include flex-layout();
      justify-content: space-between;
      padding: 0.5mm 1.5mm;
    }

    .grand-total {
      margin-top: 1mm;
      padding: 1.5mm;
      border-top: 0.5mm solid $brand-color;
      font-size: 12pt;
      font-weight: 600;
    }
  }

  .amount-in-words {
    margin-top: 1.5mm;
    padding: 2mm 3mm;
    background-color: #E6F2F8;

    b {
      font-style: italic;
      font-weight: 600;
    }
  }

  .signatures {
    @include flex-layout();
    justify-content: space-between;
    margin-top: auto;
    padding: 3mm 8mm 0;

    &__item {
      width: 45mm;
      height: 18mm;
      border-bottom: 0.2mm solid #737373;
      text-align: center;
    }
  }
</style>
