<template>
  <div class="home">
    <header class="home-header">
      <div class="controls">
        <input v-model="query" class="search" placeholder="搜索书名 / 作者" />
        <select v-model="sort" class="sort">
          <option value="new">默认</option>
          <option value="price-asc">价格：从低到高</option>
          <option value="price-desc">价格：从高到低</option>
        </select>
      </div>
    </header>

    <main>
      <div v-if="loading" class="loading">加载中...</div>

      <div v-else>
        <div v-if="filteredBooks.length === 0" class="empty">暂无匹配的书籍</div>

        <div class="grid">
          <router-link
            v-for="book in filteredBooks"
            :key="book.id"
            :to="`/book/${book.id}`"
            class="card"
          >
            <div class="thumb">
              <img :src="book.cover || placeholder" :alt="book.title" />
            </div>

            <div class="info">
              <h3 class="book-title">{{ book.title }}</h3>
              <p class="book-author">{{ book.author || '作者信息缺失' }}</p>

              <div class="card-bottom">
                <span class="price">￥{{ formatPrice(book.price) }}</span>
                <span class="condition" v-if="book.condition">{{ book.condition }}</span>
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useBooksStore } from '../store'
import { fetchBooks } from '../api/books'

export default {
  setup() {
    const booksStore = useBooksStore()
    const query = ref('')
    const sort = ref('new')
    const loading = ref(false)
    const placeholder = '/assets/placeholder-book.png' // 如无该文件，可用项目中现有占位图或 data URI

    const loadBooks = async () => {
      loading.value = true
      try {
        const books = await fetchBooks()
        booksStore.setBooks(books)
      } catch (e) {
        // 可在需要时加入错误提示
        console.error(e)
      } finally {
        loading.value = false
      }
    }

    onMounted(loadBooks)

    const books = booksStore.books

    const filteredBooks = computed(() => {
      let list = (books.value || []).slice()
      const q = query.value.trim().toLowerCase()
      if (q) {
        list = list.filter(b =>
          ((b.title || '').toLowerCase().includes(q)) ||
          ((b.author || '').toLowerCase().includes(q))
        )
      }
      if (sort.value === 'price-asc') {
        list.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0))
      } else if (sort.value === 'price-desc') {
        list.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0))
      }
      return list
    })

    const formatPrice = (p) => {
      if (p == null || p === '') return '--'
      return Number(p).toFixed(2)
    }

    return {
      books,
      filteredBooks,
      query,
      sort,
      loading,
      placeholder,
      formatPrice
    }
  }
}
</script>

<style scoped>
.home {
  padding: 20px;
  font-family: "Segoe UI", Roboto, "Helvetica Neue", Arial;
  color: #2c3e50;
}

.home-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end; /* 控制项靠右，与导航栏标题互不冲突 */
  align-items: center;
  margin-bottom: 18px;
  gap: 12px;
}

.controls {
  display: flex;
  gap: 8px;
  align-items: center;
}

.search {
  padding: 12px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  min-width: 250px;
  outline: none;
  transition: box-shadow .15s;
}
.search:focus {
  box-shadow: 0 0 0 3px rgba(99,102,241,0.08);
  border-color: #6366f1;
}

.sort {
  padding: 12px;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  background: #fff;
}

/* grid */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 14px;
}

.card {
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 1px solid #eef2f7;
  border-radius: 10px;
  text-decoration: none;
  color: inherit;
  overflow: hidden;
  transition: transform .12s ease, box-shadow .12s ease;
  height: 100%;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 24px rgba(16,24,40,0.08);
}

.thumb {
  background: linear-gradient(180deg,#f8fafc,#ffffff);
  display: flex;
  align-items: center;
  justify-content: center;
  height: 140px;
  overflow: hidden;
}

.thumb img {
  max-height: 120px;
  max-width: 100%;
  object-fit: contain;
}

.info {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.book-title {
  font-size: 15px;
  margin: 0;
  line-height: 1.2;
}

.book-author {
  font-size: 13px;
  color: #6b7280;
  margin: 0;
}

.card-bottom {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price {
  color: #ef4444;
  font-weight: 600;
}

.condition {
  background: #eef2ff;
  color: #3730a3;
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 12px;
}

/* small states */
.loading, .empty {
  padding: 32px;
  text-align: center;
  color: #6b7280;
}
</style>
