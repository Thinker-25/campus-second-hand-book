<template>
  <div class="profile-layout">
    <aside class="profile-aside">
      <div class="avatar-card">
        <div class="avatar-wrap">
          <img :src="user.avatar || placeholder" alt="头像" class="avatar" />
          <div class="name-area">
            <div class="username">{{ user.name || '未登录用户' }}</div>
            <div class="meta">
              <div class="email" v-if="user.email">{{ user.email }}</div>
              <div class="role" v-if="user.role">{{ user.role }}</div>
            </div>
          </div>
        </div>

        <div class="aside-actions">
          <input ref="fileInput" type="file" accept="image/*" class="visually-hidden" @change="onAvatarChange" />
          <button class="btn btn-outline" @click="openAvatarPicker">更换头像</button>
          <button class="btn btn-primary" @click="goToCreate">发布新书</button>
        </div>
      </div>

      <div class="stats-card" v-if="!loadingProfile">
        <div class="stat">
          <div class="num">{{ stats.posts ?? 0 }}</div>
          <div class="label">我的发布</div>
        </div>
        <div class="stat">
          <div class="num">{{ stats.favorites ?? 0 }}</div>
          <div class="label">收藏</div>
        </div>
        <div class="stat">
          <div class="num">{{ stats.unread ?? 0 }}</div>
          <div class="label">未读消息</div>
        </div>
      </div>

      <div class="loading-mini" v-if="loadingProfile">正在加载...</div>
    </aside>

    <main class="profile-main">
      <!-- 我的发布 -->
      <section class="panel">
        <div class="panel-head">
          <h3>我的发布</h3>
          <div class="tools">
            <input v-model="filter" class="input-sm" placeholder="按书名 / 作者筛选" />
            <select v-model="sort" class="input-sm">
              <option value="new">最新</option>
              <option value="price-asc">价格 ↑</option>
              <option value="price-desc">价格 ↓</option>
            </select>
          </div>
        </div>

        <div v-if="loadingBooks" class="panel-body empty">加载中...</div>
        <div v-else-if="filteredBooks.length === 0" class="panel-body empty">还没有发布任何书籍</div>

        <div class="cards" v-else>
          <article v-for="book in pagedBooks" :key="book.id" class="card">
            <img :src="book.cover || placeholder" alt="封面" class="cover" />
            <div class="card-body">
              <div class="title-row">
                <h4 class="title">{{ book.title }}</h4>
                <div class="price">¥{{ formatPrice(book.price) }}</div>
              </div>
              <div class="meta-row">
                <span class="author">{{ book.author || '作者未知' }}</span>
                <small class="time"> · {{ book.postedAt || '-' }}</small>
              </div>
              <p class="desc" v-if="book.desc">{{ book.desc }}</p>

              <div class="card-actions">
                <button class="link" @click="editBook(book)">编辑</button>
                <button class="link danger" @click="removeBook(book)">删除</button>
                <button class="link" @click="viewBook(book)">查看</button>
              </div>
            </div>
          </article>
        </div>

        <div class="panel-foot" v-if="filteredBooks.length > pageSize">
          <button class="btn btn-outline" @click="loadMore" v-if="canLoadMore">加载更多</button>
          <div class="pager" v-else>已显示全部（共 {{ filteredBooks.length }} 条）</div>
        </div>
      </section>

      <!-- 收藏 -->
      <section class="panel muted">
        <div class="panel-head">
          <h3>我的收藏</h3>
          <div class="tools">
            <button class="btn btn-ghost" @click="refreshFavorites">刷新</button>
          </div>
        </div>

        <div v-if="loadingFav" class="panel-body empty">加载中...</div>
        <ul v-else class="fav-list">
          <li v-for="f in favorites" :key="f.id" class="fav-item">
            <div class="fav-left">
              <img :src="f.cover || placeholder" class="fav-cover" />
            </div>
            <div class="fav-body">
              <div class="fav-title">{{ f.title }}</div>
              <div class="fav-meta">¥{{ formatPrice(f.price) }} · {{ f.author || '-' }}</div>
            </div>
            <div class="fav-actions">
              <button class="link" @click="viewBook(f)">查看</button>
              <button class="link danger" @click="unfav(f)">移除</button>
            </div>
          </li>
        </ul>
      </section>
    </main>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
/*
  说明：
  - 期望工程中存在 api/user.js 提供 fetchProfile、fetchMyBooks、fetchFavorites、deleteBook、uploadAvatar 等函数。
  - 如果没有，请按项目实际接口替换；当前代码包含容错与本地回退。
*/

import * as userApi from '../api/user' // 可替换为实际路径

export default {
  name: 'Profile',
  setup() {
    const router = useRouter()
    const placeholder = '/assets/placeholder-book.png'

    const user = ref({})
    const stats = ref({ posts: 0, favorites: 0, unread: 0 })

    const myBooks = ref([])
    const favorites = ref([])

    const loadingProfile = ref(true)
    const loadingBooks = ref(true)
    const loadingFav = ref(true)

    const filter = ref('')
    const sort = ref('new')

    const pageSize = ref(6)
    const page = ref(1)

    const fetchProfile = async () => {
      loadingProfile.value = true
      try {
        if (userApi.fetchProfile) {
          const res = await userApi.fetchProfile()
          user.value = res.user || res
          stats.value = res.stats || { posts: 0, favorites: 0, unread: 0 }
        } else {
          // 回退示例（避免界面空白）
          user.value = { name: '未设置昵称', email: '' }
          stats.value = { posts: 0, favorites: 0, unread: 0 }
        }
      } catch (e) {
        console.error(e)
      } finally {
        loadingProfile.value = false
      }
    }

    const fetchBooks = async () => {
      loadingBooks.value = true
      try {
        if (userApi.fetchMyBooks) {
          myBooks.value = await userApi.fetchMyBooks()
        } else {
          myBooks.value = [] // 请用真实接口
        }
      } catch (e) {
        console.error(e)
      } finally {
        loadingBooks.value = false
      }
    }

    const fetchFavorites = async () => {
      loadingFav.value = true
      try {
        if (userApi.fetchFavorites) {
          favorites.value = await userApi.fetchFavorites()
        } else {
          favorites.value = []
        }
      } catch (e) {
        console.error(e)
      } finally {
        loadingFav.value = false
      }
    }

    onMounted(() => {
      fetchProfile()
      fetchBooks()
      fetchFavorites()
    })

    const filteredBooks = computed(() => {
      let list = (myBooks.value || []).slice()
      const q = filter.value.trim().toLowerCase()
      if (q) {
        list = list.filter(b =>
          (b.title || '').toLowerCase().includes(q) ||
          (b.author || '').toLowerCase().includes(q)
        )
      }
      if (sort.value === 'price-asc') {
        list.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0))
      } else if (sort.value === 'price-desc') {
        list.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0))
      } else {
        list.sort((a, b) => new Date(b.postedAt || 0) - new Date(a.postedAt || 0))
      }
      return list
    })

    const pagedBooks = computed(() => {
      const end = page.value * pageSize.value
      return filteredBooks.value.slice(0, end)
    })

    const canLoadMore = computed(() => filteredBooks.value.length > pagedBooks.value.length)

    const loadMore = () => {
      if (canLoadMore.value) page.value += 1
    }

    const formatPrice = (p) => {
      if (p == null || p === '') return '--'
      return Number(p).toFixed(2)
    }

    const goToCreate = () => router.push({ name: 'CreatePost' }).catch(() => {})

    const editBook = (book) => router.push({ name: 'EditBook', params: { id: book.id } }).catch(() => {})

    const viewBook = (book) => router.push({ name: 'BookDetail', params: { id: book.id } }).catch(() => {})

    const removeBook = async (book) => {
      if (!confirm(`确定删除《${book.title}》？`)) return
      try {
        if (userApi.deleteBook) {
          await userApi.deleteBook(book.id)
        }
        myBooks.value = myBooks.value.filter(b => b.id !== book.id)
      } catch (e) {
        console.error(e)
        alert('删除失败')
      }
    }

    const refreshFavorites = () => fetchFavorites()

    const unfav = async (f) => {
      try {
        if (userApi.unfavorite) await userApi.unfavorite(f.id)
        favorites.value = favorites.value.filter(v => v.id !== f.id)
      } catch (e) {
        console.error(e)
      }
    }

    const fileInput = ref(null)
    const openAvatarPicker = () => fileInput.value && fileInput.value.click()

    const onAvatarChange = async (e) => {
      const file = e.target.files && e.target.files[0]
      if (!file) return
      try {
        if (userApi.uploadAvatar) {
          const url = await userApi.uploadAvatar(file)
          user.value.avatar = url
        } else {
          // 简单本地预览回退
          const reader = new FileReader()
          reader.onload = () => { user.value.avatar = reader.result }
          reader.readAsDataURL(file)
        }
      } catch (err) {
        console.error(err)
        alert('上传失败')
      }
    }

    return {
      user,
      placeholder,
      stats,
      myBooks,
      favorites,
      loadingProfile,
      loadingBooks,
      loadingFav,
      filter,
      sort,
      pageSize,
      page,
      pagedBooks,
      filteredBooks,
      canLoadMore,
      loadMore,
      formatPrice,
      goToCreate,
      editBook,
      removeBook,
      viewBook,
      refreshFavorites,
      unfav,
      fileInput,
      openAvatarPicker,
      onAvatarChange
    }
  }
}
</script>

<style scoped>
:root {
  --bg: #f6f8fa;
  --card: #ffffff;
  --muted: #6b7280;
  --accent: linear-gradient(90deg,#6366f1,#7c3aed);
}

/* 整体布局调整 */
.profile-layout {
  max-width: 1440px;
  margin: 24px auto;
  padding: 32px;
  display: flex;
  gap: 32px;
  background: #f8fafc;
  min-height: 85vh;
  border-radius: 16px;
}

/* 侧边栏调整 */
.profile-aside {
  width: 320px;
  position: sticky;
  top: 24px;
  height: fit-content;
}

/* 统一卡片样式 */
.avatar-card, .stats-card, .panel {
  background: var(--card);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(15,23,42,0.05);
  border: 1px solid rgba(238,243,251,0.6);
  backdrop-filter: blur(8px);
}

/* 头像区域调整 */
.avatar-card {
  margin-bottom: 20px;
}

.avatar-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding-bottom: 20px;
}

.avatar {
  width: 120px;
  height: 120px;
  border-radius: 16px;
  margin-bottom: 16px;
  object-fit: cover;
  border: 2px solid rgba(99,102,241,0.1);
}

.name-area {
  margin-bottom: 16px;
}

.name-area .username {
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 6px;
}

.meta { color: var(--muted); font-size: 13px; margin-top: 6px; }

.aside-actions { margin-top: 12px; display: flex; gap: 8px; flex-direction: column; }

.btn { padding: 10px 16px; border-radius: 10px; font-weight: 500; transition: all 0.2s; }
.btn-outline { background: white; border: 1px solid #e2e8f0; }
.btn-primary { background: linear-gradient(135deg, #6366f1, #7c3aed); color: white; box-shadow: 0 4px 12px rgba(99,102,241,0.2); }
.btn-ghost { background: transparent; border: none; color: #2563eb; }

/* stats */
.stats-card { 
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  padding: 20px;
}
.stat { 
  text-align: center;
  padding: 16px 12px;
  background: rgba(248,250,252,0.5);
  border-radius: 12px;
  transition: all 0.2s;
}
.stat:hover {
  background: rgba(248,250,252,0.8);
  transform: translateY(-2px);
}
.stat .num { 
  font-size: 24px;
  font-weight: 600;
  color: #3730a3;
  margin-bottom: 4px;
}
.stat .label { color: var(--muted); font-size: 13px; }

/* 主体 */
.profile-main { 
  flex: 1;
  max-width: 1000px;
  display: flex;
  flex-direction: column;
  gap: 14px; 
}

/* panel */
.panel { 
  margin-bottom: 24px;
}
.panel-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(238,243,251,0.8);
}
.panel-head h3 {
  font-size: 20px;
  font-weight: 600;
  color: #1e293b;
}

/* tools */
.tools { display: flex; gap: 8px; align-items: center; }

.input-sm { 
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  transition: all 0.2s;
  min-width: 180px;
}
.input-sm:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
}

/* cards grid */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(450px, 1fr));
  gap: 20px;
  margin-top: 16px;
}
.card { 
  display: flex;
  gap: 20px;
  padding: 20px;
  border-radius: 14px;
  background: rgba(255,255,255,0.8);
  border: 1px solid rgba(238,243,251,0.8);
  transition: all 0.2s;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(15,23,42,0.08);
}
.cover {
  width: 110px;
  height: 146px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(15,23,42,0.06);
}

/* 收藏列表调整 */
.fav-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 16px;
}

.fav-item {
  padding: 16px;
  border-radius: 12px;
  background: rgba(255,255,255,0.8);
  transition: all 0.2s;
}

.fav-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(15,23,42,0.06);
}

/* card-actions 样式 */
.card-actions {
  display: flex;       /* 水平排列 */
  gap: 12px;           /* 按钮间距 */
  margin-top: 12px;    /* 卡片底部间距 */
}

/* 按钮基础样式 */
.card-actions .link {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
  background-color: #f3f4f6; /* 淡灰背景 */
  border: 1px solid #d1d5db;
  color: #1f2937;
}

.card-actions .link:hover {
  background-color: #e5e7eb;
  transform: translateY(-1px);
}

/* 危险操作按钮 */
.card-actions .link.danger {
  background-color: #fee2e2; /* 浅红背景 */
  border-color: #fca5a5;
  color: #b91c1c;
}

.card-actions .link.danger:hover {
  background-color: #fca5a5;
  color: white;
  transform: translateY(-1px);
}

/* 收藏列表按钮 */
.fav-actions {
  display: flex;
  gap: 12px;          /* 按钮之间的间距 */
  margin-top: 8px;    /* 按钮距离上方内容 */
}

.fav-actions .link {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
  background-color: #f3f4f6; /* 淡灰背景 */
  border: 1px solid #d1d5db;
  color: #1f2937;
}

.fav-actions .link:hover {
  background-color: #e5e7eb;
  transform: translateY(-1px);
}

.fav-actions .link.danger {
  background-color: #fee2e2; /* 浅红背景 */
  border-color: #fca5a5;
  color: #b91c1c;
}

.fav-actions .link.danger:hover {
  background-color: #fca5a5;
  color: white;
  transform: translateY(-1px);
}

/* small helpers */
.empty { padding: 26px; text-align: center; color: var(--muted); }
.loading-mini { padding: 12px; color: var(--muted); text-align: center; }

/* hidden file input */
.visually-hidden { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }


/* responsive */
@media (max-width: 1280px) {
  .profile-layout {
    padding: 24px;
  }
  
  .cards {
    grid-template-columns: 1fr;
  }
  
  .fav-list {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .profile-layout {
    flex-direction: column;
    padding: 16px;
  }

  .profile-aside {
    width: 100%;
    position: static;
  }

  .stats-card {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
