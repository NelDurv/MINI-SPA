<template>
  <div class="container">
    <header>
      <h1> Huerto El Alba</h1>
      <nav>
        <router-link to="/">Inicio</router-link> |
        <router-link to="/catalog">Catálogo</router-link> |
        <router-link to="/about">Acerca de</router-link> |
        <router-link to="/acerca">(Alias /acerca)</router-link>
      </nav>
    </header>

    <main>
      <router-view />
    </main>

    <footer>
      <p>Mini-SPA con Vue Router <br> NelDur *** 2026 </p>
    </footer>
  </div>
</template>

<style scoped>
.container {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  max-width: 900px;
  margin: 0 auto;
  padding: 1.5rem;
  background: #f5f7e9;
  min-height: 100vh;
}
header {
  background: #4c6a3b;
  color: white;
  padding: 1rem;
  border-radius: 12px;
  text-align: center;
}
nav a {
  color: #ffefc0;
  margin: 0 0.5rem;
  text-decoration: none;
  font-weight: bold;
}
nav a.router-link-active {
  text-decoration: underline;
  color: #ffd966;
}
main {
  background: rgb(233, 221, 152);
  padding: 1.5rem;
  border-radius: 12px;
  margin: 1rem 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
footer {
  text-align: center;
  font-size: 0.8rem;
  color: #4c6a3b;
}
</style>
