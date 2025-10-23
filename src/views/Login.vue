<template>
  <div class="login-container">
    <!-- 左侧登录功能区 -->
    <div class="login-form">
      <h1 class="logo">Book</h1>
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="username">用户名</label>
          <input
            id="username"
            v-model="username"
            type="text"
            placeholder="请输入你的姓名"
            required
          />
        </div>
        <div class="password-row">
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
          <button type="submit" class="login-btn">登录</button>
        </div>
      </form>
    </div>

    <!-- 右侧背景展示区 -->
    <div class="login-bg">
      <img src="@/assets/login-bg.jpg" alt="背景图片" class="bg-image" />
    </div>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      username: '',
      password: ''
    }
  },
  methods: {
    handleLogin() {
      this.$store.dispatch('login', {
        username: this.username,
        password: this.password
      }).then(() => {
        this.$router.push('/')
      }).catch(error => {
        alert(error.message)
      })
    }
  }
}
</script>

<style scoped>

/* 整体布局 */
.login-container {
  display: flex;
  height: 70vh; /* 使用100vh代替70h */
  width: 80%; /* 设置容器宽度为80% */
  max-width: 1200px; /* 设置最大宽度 */
  margin: 0 auto; /* 水平居中 */
  position: absolute;
  left: 50%;
  top: calc(50% + 40px);
  transform: translate(-50%, -50%); /* 使用transform实现完美居中 */
  background: white;
  border-radius: 12px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1); /* 添加阴影效果 */
}

/* 左侧登录表单区 */
.login-form {
  flex: 0 0 50%; /* 固定宽度比例 */
  padding: 3rem;
  background: white;
  border-radius: 12px 0 0 12px; /* 只设置左侧圆角 */
}

.logo {
  font-family: 'Potta One', cursive;
  font-size: 3rem;
  color: #ffe60f;
  margin-bottom: 3rem;
  text-align: center;
}


.form-group {
  width: 100%;
  max-width: 400px; /* 将最大宽度从2000px改为400px */
  margin-bottom: 1.8rem;
  margin-left: auto;
  margin-right: auto; /* 添加左右边距自动，实现居中 */
}

label {
  display: block;
  font-size: 0.85rem;
  color: #333333;
  margin-bottom: 0.5rem;
}

input {
  width: 100%;
  padding: 0.8rem; /* 将内边距从1rem减小到0.8rem */
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  background-color: #f5f5f5;
  font-size: 0.9rem;
  transition: border-color 0.3s;
}

input:focus {
  border-color: #aabacd;
  outline: none;
}

input::placeholder {
  color: #aaa;
  font-size: 0.85rem;
}

.login-btn {
  margin: auto;  /* 将按钮推到最右侧 */
  display: block;     /* 确保margin-left生效 */
  width: 90px;       /* 固定宽度 */
  /* 其他原有样式保持不变 */
  padding: 0.5rem;
  background-color: #ffe60f;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.3s;
}

.login-btn:hover {
  background-color: #aabacd;
}

/* 右侧背景区 - 优化图片显示 */
.login-bg {
  flex: 0 0 50%; /* 固定宽度比例 */
  display: block;
  border-radius: 0 12px 12px 0; /* 只设置右侧圆角 */
}

.bg-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 0 12px 12px 0; /* 图片也设置右侧圆角 */
}

/* 响应式设计 */
@media (max-width: 768px) {
  .login-container {
    width: 95%;
  }
  
  .login-bg {
    display: none;
  }
  
  .login-form {
    flex: 0 0 100%;
    border-radius: 12px;
  }
}

@media (min-width: 768px) {
  .login-bg {
    display: block;
  }
  
  .login-form {
    flex: 0 0 45%;
  }
}

@media (min-width: 1024px) {
  .login-form {
    flex: 0 0 40%;
  }
  
  .bg-image {
    object-fit: cover;
  }
}
</style>