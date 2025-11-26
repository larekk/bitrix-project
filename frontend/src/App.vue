<template>
  <div class="container">
    <h1>Компании из Bitrix24</h1>

    <div v-if="loading" class="loading">Загрузка...</div>

    <ul v-else>
      <li v-for="c in companies" :key="c.ID">
        <strong>{{ c.ID }}</strong> — {{ c.TITLE }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      companies: [],
      loading: true
    };
  },
  async mounted() {
    const res = await fetch("http://localhost:3000/companies");
    this.companies = await res.json();
    this.loading = false;
  }
};
</script>

<style>
.container {
  width: 700px;
  margin: auto;
  padding-top: 20px;
}
.loading {
  font-size: 18px;
}
</style>
