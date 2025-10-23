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
