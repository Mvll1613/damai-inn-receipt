<template>
  <div class="price-summary">
    <div class="price-summary__item">
      <span class="label">
        Total harga kamar
      </span>
      <span class="price">
        Rp {{ formatPrice(totals.roomPrice) }}
      </span>
    </div>

    <div class="price-summary__item">
      <span class="label">
        Extra bed
        <i>(Rp 70.000 per unit)</i>
      </span>
      <span class="price">
        Rp {{ formatPrice(totals.extraBedPrice) }}
      </span>
    </div>

    <div class="price-summary__item price-before-tax">
      <span class="main-value">
        TOTAL HARGA
        <i>(Sebelum pajak)</i>
      </span>
      <span class="label">
        Rp {{ formatPrice(totals.priceBeforeTax) }}
      </span>
    </div>
    
    <div class="price-summary__item">
      <span class="label">
        Pajak (10%)
      </span>
      <span class="price">
        Rp {{ formatPrice(totals.tax) }}
      </span>
    </div>

    <div class="price-summary__item">
      <span class="main-value">
        GRAND TOTAL
      </span>
      <span class="main-value">
        Rp {{ formatPrice(totals.grandTotal) }}
      </span>
    </div>
  </div>
</template>

<script setup>
  import { computed } from 'vue'
  import { formatPrice } from '@/utils/price-formats'
  import { calculateReceiptTotals } from '@/utils/receipt-totals'

  const props = defineProps({
    receiptData: Object
  })

  const totals = computed(() => calculateReceiptTotals(props.receiptData))
</script>

<style lang="scss" scoped>
  .price-summary {
    @include flex-layout(column, 24px);
    padding: 28px;
    margin-top: 40px;
    background-color: white;
    border-radius: 0 0 8px 8px;

    &__item {
      @include flex-layout(row);
      justify-content: space-between;
      align-items: flex-end;

      & .label {
        @include font('heading-4');
      }

      & .main-value {
        @include font('heading-3');
      }

      & .price {
        @include font('body-regular');
        font-size: 20px;
      }
    }

    & .price-before-tax {
      padding-bottom: 24px;
      border-bottom: 2px dashed #D4D4D4;
    }
  }

  i {
    @include font('body-medium');
  }
</style>
