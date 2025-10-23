<template>
  <header class="header">
    <router-link to="/" class="logo art">校园二手书</router-link>
    <nav>
      <router-link to="/">首页</router-link>
      <router-link to="/publish">发布</router-link>
      <router-link to="/profile">个人中心</router-link>
      <router-link to="/register" class="register">注册</router-link>
      <router-link to="/login" class="login">登录</router-link>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'Header'
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@500;700&family=Playfair+Display:wght@600;700&display=swap');

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #ffe60f;
  color: #333333;
}

/* 更高级、更有质感的艺术字样式 */
.header .logo {
  font-size: 1.5rem;
  font-weight: 700;
  text-decoration: none;
  color: #222;
}

.header .logo.art {

  font-family: 'Noto Serif SC', 'Playfair Display', serif;
  font-size: 2.6rem;               
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.8px;
  display: inline-block;
  padding: 6px 12px;
  margin-left: 2px;

  /* 渐变 + 剪裁实现更具质感的文字色彩 */
  background: linear-gradient(90deg, #162433 0%, #2b4a6b 60%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  /* 细描边 + 投影增强层次感（在黄色条上更显高级） */
  -webkit-text-stroke: 0.6px rgba(0,0,0,0.18);
  text-shadow:
    0 6px 12px rgba(11,24,35,0.12),
    0 1px 0 rgba(255,255,255,0.45);

  border-radius: 6px;
  transform: translateY(-1px);
}

/* 装饰性底线，微妙点缀 */
.header .logo.art::after {
  content: '';
  display: block;
  width: 46px;
  height: 4px;
  margin-top: 6px;
  border-radius: 3px;
  background: rgba(21,35,52,0.12);
  box-shadow: 0 2px 4px rgba(0,0,0,0.06);
}

/* 导航与按钮样式保持不变（如需我也可以再微调）*/
.header nav a {
  margin-left: 1rem;
  text-decoration: none;
  color: #333333;
}
.header nav a:hover {
  text-decoration: underline;
}
.header nav .register {
  margin-left: 0.6rem;
  padding: 0.28rem 0.7rem;
  border-radius: 6px;
  background: rgba(0,0,0,0.04);
  border: 1px solid rgba(0,0,0,0.06);
  color: #333333;
  text-decoration: none;
  font-weight: 500;
}
.header nav .register:hover {
  background: rgba(0,0,0,0.08);
}

/* 登录按钮样式保留或微调 */
.header nav .login {
  margin-left: 0.6rem;
  padding: 0.28rem 0.9rem;
  border-radius: 6px;
  background: rgba(0,0,0,0.04);
  color: #333333;
  text-decoration: none;
  font-weight: 600;
  border: 1px solid rgba(0,0,0,0.08);
  box-shadow: 0 1px 0 rgba(0,0,0,0.04);
  transition: background 0.18s ease, transform 0.12s ease;
}
.header nav .login:hover {
  background: #e6e6e6;
  transform: translateY(-1px);
}
.header nav .login:active {
  transform: translateY(0);
  opacity: 0.95;
}

</style>
