<template>
  <div class="product-detail">
    <h2>🔍 Detalle del producto</h2>
    <div v-if="foundProduct">
      <p><strong>ID:</strong> {{ id }}</p>
      <p><strong>Nombre:</strong> {{ foundProduct.name }}</p>
    </div>
    <div v-else>
      <p>⚠️ Producto con ID {{ id }} no existe en el catálogo.</p>
    </div>
    <router-link to="/catalog">← Volver al catálogo</router-link>
  </div>
</template>

<script setup>
// El id se recibe como prop gracias a props: true en el router
const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

// Lista de productos (misma que en Catalog, pero también podría venir de un store)
const products = [
  { id: 1, name: '🍅 Tomate ecológico' },
  { id: 2, name: '🥬 Lechuga mantecosa' },
  { id: 3, name: '🥕 Zanahoria morada' },
]

// Convertir id a número para comparar
const foundProduct = products.find((p) => p.id === Number(props.id))
</script>

<style scoped>
.product-detail {
  text-align: center;
}
.product-detail a {
  display: inline-block;
  margin-top: 1rem;
  background: #4c6a3b;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  text-decoration: none;
}
</style>
