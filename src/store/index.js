import { defineStore } from 'pinia'

// 用户信息 store
export const useUserStore = defineStore('user', {
  state: () => ({
    user: null
  }),
  actions: {
    setUser(user) {
      this.user = user
    },
    logout() {
      this.user = null
    }
  }
})

// 商品 store
export const useBooksStore = defineStore('books', {
  state: () => ({
    books: []
  }),
  actions: {
    setBooks(books) {
      this.books = books
    },
    addBook(book) {
      this.books.push(book)
    }
  }
})
