<template>
  <div
    class="header"
    :class="{
      'bordered': !isLandingPage
    }"
  >
    <Button
      v-if="!isLandingPage"
      icon="pi pi-angle-left"
      label="Kembali"
      severity="primary"
      variant="text"
      @click="goBack"
    />

    <img
      src="/damai-inn-logo-full.png"
      :class="{ 'img-small': !isLandingPage }"
      alt="damai-inn-logo"
    >
  </div>
</template>

<script setup>
  import { computed } from 'vue'
  import { useRoute, useRouter } from 'vue-router'

  import Button from 'primevue/button'

  const route = useRoute()
  const router = useRouter()

  const isLandingPage = computed(() => route.name === 'LandingPage')
  const isListPage = computed(() => route.name === 'KwitansiListPage')

  const goBack = () => {
    const previousPageName = isListPage.value ? 'LandingPage' : 'KwitansiListPage'
    router.push({ name: previousPageName })
  }
</script>

<style lang="scss" scoped>
  .header {
    @include flex-layout();
    align-items: center;
    justify-content: space-between;
    padding: 28px;

    img {
      width: 240px;
    }

    .img-small {
      width: 135px;
      height: 30px;
    }

    @include compact-layout {
      padding: 12px 16px;

      img {
        width: 234px;
      }

      .img-small {
        width: 135px;
      }
    }
  }

  .bordered {
    border-bottom: 3px solid #CBD5E1;
    box-shadow: 0px 2px 2px #0000000D;
  }
</style>
