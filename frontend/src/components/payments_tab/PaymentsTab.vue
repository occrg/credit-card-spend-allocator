<script setup lang="ts">

const uploadFile = async (event: Event): Promise<void> => {
  try {
    const target = event.target as HTMLInputElement | null;
    if (!target || !target.files) {
      throw new Error("Event target not as expected.");
    }

    const file = target.files.item(0);
    if (!file) {
      throw new Error("No file selected.");
    }

    const formData = new FormData();
    formData.set("transactionsFile", file);

    const response = await fetch("/api/transactions", {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      throw new Error(`Upload failed with status: ${response.status}`);
    }

    console.log('Server response:', response.status);
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred";
    console.error(errorMessage)
  }
};
</script>

<template>
    <div id="payments-tab" 
      class="vertical-layout">
      <input type="file" @change="uploadFile" id="fileUpload" name="transactionsFile" accept=".csv" />
    </div>
</template>