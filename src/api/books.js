export function login({ username, password }) {
  // 模拟登录
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === 'admin' && password === '123') {
        resolve({ username: 'admin', token: 'fake-token' })
      } else {
        reject(new Error('用户名或密码错误'))
      }
    }, 500)
  })
}

export function register({ username, password }) {
  // 模拟注册
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ username })
    }, 500)
  })
}
// src/api/books.js
export function fetchBooks() {
  // 模拟接口返回数据
  return [
    { id: 1, title: '深入浅出Vue', price: 45 },
    { id: 2, title: 'JavaScript高级程序设计', price: 60 }
  ]
}

// 也可以导出多个函数
export function publishBook(book) {
  console.log('发布图书', book)
}
