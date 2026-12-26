<script setup lang="ts">
import PaymentsTab from "./components/payments_tab/PaymentsTab.vue";
</script>

<template>
  <div id="app-root">
    <div id="app-content"
      class="vertical-layout
      fill-space
      neutral-light-background
      medium-horizontal-padding
      medium-vertical-padding">
      <PaymentsTab></PaymentsTab>
    </div>
  </div>
</template>

<style>
@import "/main.css";

body {
  margin: 0;
}

#app-root {
  display: flex;
  flex-direction: column;
  position: relative;
  height: 100vh;
  width: 100vw;
  overflow: clip;
  font-family: var(--primary-font);
}
</style>
