<template>
  <div>
    <h2>Catálogo de productos</h2>
    <ul class="product-list">
      <li v-for="product in products" :key="product.id">
        <router-link :to="`/product/${product.id}`">
          {{ product.name }}
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script setup>
const products = [
  { id: 1, name: '🍅 Tomate ecológico' },
  { id: 2, name: '🥬 Lechuga mantecosa' },
  { id: 3, name: '🥕 Zanahoria morada' },
]
</script>

<style scoped>
.product-list {
  list-style: none;
  padding: 0;
}
.product-list li {
  margin: 1rem 0;
  background: #eef2e6;
  padding: 0.8rem;
  border-radius: 24px;
  text-align: center;
}
.product-list a {
  font-size: 1.3rem;
  text-decoration: none;
  color: #2c5e1a;
  font-weight: bold;
}
</style>
