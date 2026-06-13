<template>
  <div>
    <h2>🌻 Acerca de Huerto El Alba</h2>
    <p>Huerto El Alba nació en 2010 con la misión de ofrecer vegetales libres de químicos.</p>
    <p>
      Esta SPA demuestra el uso de alias en Vue Router: estás viendo la ruta
      <strong>{{ currentPath }}</strong
      >.
    </p>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
const currentPath = route.path
</script>
