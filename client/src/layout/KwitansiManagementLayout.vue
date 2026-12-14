<template>
  <div class="kwitansi-management-layout">
    <Header />

    <div class="kwitansi-management-layout__content">
      <router-view />
    </div>

    <Footer />
  </div>
</template>

<style lang="scss" scoped>
  .kwitansi-management-layout {
    @include flex-layout(column);

    &__content {
      min-height: 100vh;
      padding: 48px;

      @include compact-layout {
        box-sizing: border-box;
        width: 100%;
        max-width: 640px;
        margin: 0 auto;
        padding: 24px 16px 32px;
      }
    }
  }
</style>

<script setup>
  import Header from '@/components/Header.vue'
  import Footer from '@/components/Footer.vue'
</script>
