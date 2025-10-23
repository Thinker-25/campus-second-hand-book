<template>
  <div class="register-container">
    <!-- 左侧背景展示区 -->
    <div class="register-bg">
      <img src="@/assets/login-bg.jpg" alt="背景图片" class="bg-image" />
    </div>

    <!-- 右侧注册功能区 -->
    <div class="register-form">
      <h1 class="logo">Book</h1>
      <div class="form-content">
        <form @submit.prevent="handleRegister">
          <div class="form-group">
            <label for="username">用户</label>
            <input
              id="username"
              v-model="username"
              type="text"
              placeholder="请输入姓名"
              required
            />
          </div>
          <div class="form-group">
            <label for="email">邮箱</label>
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="请输入邮箱"
              required
            />
          </div>
          <div class="form-group">
            <label for="password">密码</label>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="请输入密码"
              required
            />
          </div>
          <div class="form-group">
            <label for="confirmPassword">确认密码</label>
            <input
              id="confirmPassword"
              v-model="confirmPassword"
              type="password"
              placeholder="请确认密码"
              required
            />
          </div>
          <button type="submit" class="register-btn">注册</button>
        </form>
        <p class="switch-auth">
          已有账号？<router-link to="/login">立即登录</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Register',
  data() {
    return {
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    }
  },
  methods: {
    async handleRegister() {
      if (this.password !== this.confirmPassword) {
        alert('两次输入的密码不一致');
        return;
      }
      try {
        await this.$store.dispatch('register', {
          username: this.username,
          email: this.email,
          password: this.password
        });
        // 修改这里，确保传递布尔值true而不是字符串'true'
        this.$router.push({
          path: '/user-center',
          query: { firstRegister: true }
        });
      } catch (error) {
        alert(error.message);
      }
    }
  }
}
</script>

<style scoped>
/* 将注册页布局调整为与登录页一致，左右两栏紧密相连并居中显示 */

/* 外层容器：居中、限制宽度、圆角与阴影 */
.register-container {
  display: flex;
  height: 70vh;
  width: 80%;
  max-width: 1200px;
  margin: 0 auto;
  position: absolute;
  left: 50%;
  top: calc(50% + 40px);
  transform: translate(-50%, -50%);
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.08);
  overflow: hidden;
}

/* 左侧背景区（图片）——占比 50%，保留左侧圆角 */
.register-bg {
  flex: 0 0 50%;
  background: #2E375D;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 12px 0 0 12px;
}

.bg-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* 右侧表单区——占比 50%，垂直居中内容，保留右侧圆角 */
.register-form {
  flex: 0 0 50%;
  max-width: 520px;
  padding: 3rem;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 0 12px 12px 0;
}

/* 表单主体宽度限制并居中（与登录页输入宽度一致） */
.form-content {
  width: 100%;
  max-width: 420px;
  margin: 0 auto;
}

/* logo 样式微调，与登录页视觉统一 */
.logo {
  font-family: 'Potta One', cursive;
  font-size: 2.8rem;
  color: #ffe60f;
  margin-bottom: 1.8rem;
  text-align: center;
}

/* 表单组与输入控件：宽度 100%（受 .form-content 限制） */
.form-group {
  width: 100%;
  margin-bottom: 1.2rem;
}

label {
  display: block;
  font-size: 0.9rem;
  color: #333333;
  margin-bottom: 0.5rem;
  font-family: 'Poppins', sans-serif;
}

input {
  width: 100%;
  padding: 0.8rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background-color: #F5F5F5;
  font-size: 0.85rem;
  color: #333333;
  display: block;
}

input::placeholder {
  color: #aaaaaa;
  opacity: 0.6;
}

/* 注册按钮居中、宽度固定与登录页风格保持一致 */
.register-btn {
  display: block;
  width: 140px;
  padding: 0.8rem;
  background-color: #ffe60f;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 0.95rem;
  cursor: pointer;
  transition: background-color 0.3s;
  margin: 1rem auto 0;
}

.register-btn:hover {
  background-color: #ffe60f;
}

/* 切换登录链接 */
.switch-auth {
  margin-top: 1.2rem;
  color: #333333;
  text-align: center;
  font-family: 'Poppins', sans-serif;
  width: 100%;
}

.switch-auth a {
  color: #2E375D;
  text-decoration: none;
  font-weight: bold;
}
.switch-auth a:hover {
  text-decoration: underline;
}

/* 响应式：小屏幕下隐藏图片并改为纵向布局（与登录页一致） */
@media (max-width: 768px) {
  .register-container {
    width: 95%;
    position: static;
    transform: none;
    height: auto;
    flex-direction: column;
    padding: 1.2rem 0;
  }

  .register-bg {
    display: none;
  }

  .register-form {
    max-width: 100%;
    padding: 2rem;
    border-radius: 12px;
  }

  .form-content {
    width: 90%;
    max-width: 420px;
  }

  .register-btn {
    width: 60%;
  }
}
</style>