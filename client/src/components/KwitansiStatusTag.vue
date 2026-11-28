<template>
  <Tag
    :severity="voidedAt ? 'danger' : 'success'"
    :value="statusLabel"
  />
</template>

<script setup>
  import { computed } from 'vue'
  import { formatReceiptNumber } from '@/utils/receipt-formats'

  import Tag from 'primevue/tag'

  const props = defineProps({
    voidedAt: String,
    replacedById: Number
  })

  const statusLabel = computed(() => {
    if (!props.voidedAt) return 'Aktif'
    if (!props.replacedById) return 'Dibatalkan'
    return `Diganti ${formatReceiptNumber(props.replacedById)}`
  })
</script>
