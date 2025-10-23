<template>
  <div class="book-detail">
    <h2>{{ book.title }}</h2>
    <p>作者: {{ book.author }}</p>
    <p>价格: ¥{{ book.price }}</p>
    <p>描述: {{ book.description }}</p>
    <button @click="buyBook">购买</button>
  </div>
</template>

<script>
export default {
  name: 'BookDetail',
  data() {
    return {
      book: {
        title: 'Vue.js实战',
        author: '张三',
        price: 45,
        description: '一本学习 Vue.js 的实用指南'
      }
    }
  },
  methods: {
    buyBook() {
      alert(`购买 ${this.book.title}`);
    }
  }
}
</script>

<style scoped>
.book-detail {
  max-width: 500px;
  margin: 3rem auto;
  padding: 2rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  text-align: center;
}
.book-detail button {
  padding: 0.6rem 1.2rem;
  margin-top: 1rem;
  background-color: #4f9cf9;
  color: white;
  border: none;
  border-radius: 4px;
}
</style>
