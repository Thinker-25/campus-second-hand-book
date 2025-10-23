<template>
  <div class="publish-page">
    <header class="publish-header">
      <h2>发布二手书</h2>
      <p class="sub">让你的书被更多同学看到 —— 快速发布，安全交易</p>
    </header>

    <div class="publish-body">
      <form class="publish-form" @submit.prevent="publish" novalidate>
        <!-- 左侧表单部分 -->
        <div class="form-section">
          <div class="meta">
            <div class="form-row">
              <label>书名</label>
              <input v-model.trim="title" type="text" placeholder="请输入书名" required />
            </div>

            <div class="form-row">
              <label>作者</label>
              <input v-model.trim="author" type="text" placeholder="作者姓名 / 出版社" />
            </div>

            <div class="form-row inline">
              <div class="price">
                <label>价格</label>
                <div class="price-input">
                  <span class="unit">¥</span>
                  <input v-model.number="price" type="number" min="0" step="0.1" placeholder="0.00" />
                </div>
              </div>

              <div class="condition">
                <label>成色</label>
                <select v-model="condition">
                  <option value="全新">全新</option>
                  <option value="九成新">九成新</option>
                  <option value="八成新">八成新</option>
                  <option value="七成以下">七成以下</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <label>描述</label>
              <textarea v-model="description" rows="4" placeholder="添加一些描述，如版本、印刷年份、是否有划痕等"></textarea>
            </div>

            <div class="form-row tags-row">
              <label>标签</label>
              <div class="tags-input">
                <input v-model="tagInput" @keydown.enter.prevent="addTag" placeholder="输入标签并回车（例如：教材、计算机）" />
                <div class="tags">
                  <span v-for="(t, i) in tags" :key="t" class="tag">
                    {{ t }}
                    <button type="button" @click="removeTag(i)">✕</button>
                  </span>
                </div>
              </div>
            </div>

            <div class="form-row action-row">
              <button :disabled="busy" class="btn primary" type="submit">
                <span v-if="!busy">发布</span>
                <span v-else>发布中...</span>
              </button>
              <button type="button" class="btn ghost" @click="resetForm">重置</button>
            </div>

            <p v-if="error" class="error">{{ error }}</p>
          </div>
        </div>

        <!-- 右侧部分 -->
        <div class="side-section">
          <label class="dropzone" :class="{ 'has-file': imagePreview }" tabindex="0">
            <input type="file" accept="image/*" @change="handleImageChange" />
            <template v-if="!imagePreview">
              <svg class="upload-ico" viewBox="0 0 24 24"><path fill="currentColor" d="M5 20h14v-2H5v2zM9 8h2V3h2v5h2l-3 4-3-4z"/></svg>
              <div class="dz-text">上传封面（可选）</div>
              <div class="dz-hint">拖拽图片或点击上传 · 支持 JPG/PNG</div>
            </template>
            <img v-if="imagePreview" :src="imagePreview" alt="封面预览" class="preview" />
          </label>

          <transition name="fade">
            <aside class="right-preview" v-if="showPreview">
              <div class="card">
                <div class="card-cover">
                  <img v-if="imagePreview" :src="imagePreview" alt="cover" />
                  <div v-else class="no-cover">暂无封面</div>
                </div>
                <div class="card-body">
                  <h3 class="card-title">{{ title || '书名未填写' }}</h3>
                  <div class="card-meta">
                    <span class="author">{{ author || '作者未知' }}</span>
                    <span class="cond">· {{ condition }}</span>
                  </div>
                  <p class="card-desc">{{ previewDescription }}</p>
                  <div class="card-foot">
                    <div class="price-tag">¥{{ priceDisplay }}</div>
                    <div class="tag-list">
                      <span v-for="t in tags" :key="t" class="t">{{ t }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </transition>
        </div>
      </form>
    </div>

    <!-- 发布成功提示 -->
    <transition name="pop">
      <div class="toast" v-if="success">
        发布成功！
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  name: 'Publish',
  data() {
    return {
      title: '',
      author: '',
      price: null,
      description: '',
      imagePreview: null,
      tags: [],
      tagInput: '',
      condition: '九成新',
      busy: false,
      error: '',
      success: false
    }
  },
  computed: {
    showPreview() {
      return true; // 始终显示右侧预览（可根据窗口宽度调整）
    },
    previewDescription() {
      return this.description ? (this.description.length > 120 ? this.description.slice(0, 120) + '...' : this.description) : '暂无描述';
    },
    priceDisplay() {
      return (this.price === null || this.price === '') ? '面议' : Number(this.price).toFixed(2);
    }
  },
  methods: {
    handleImageChange(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        this.error = '请选择图片文件';
        return;
      }
      this.error = '';
      const reader = new FileReader();
      reader.onload = (ev) => {
        this.imagePreview = ev.target.result;
      };
      reader.readAsDataURL(file);
    },
    addTag() {
      const v = this.tagInput && this.tagInput.trim();
      if (!v) return;
      if (this.tags.length >= 6) {
        this.error = '标签最多 6 个';
        this.tagInput = '';
        return;
      }
      if (!this.tags.includes(v)) this.tags.push(v);
      this.tagInput = '';
      this.error = '';
    },
    removeTag(i) {
      this.tags.splice(i, 1);
    },
    resetForm() {
      this.title = '';
      this.author = '';
      this.price = null;
      this.description = '';
      this.imagePreview = null;
      this.tags = [];
      this.tagInput = '';
      this.condition = '九成新';
      this.error = '';
    },
    async publish() {
      this.error = '';
      if (!this.title) { this.error = '请填写书名'; return; }
      if (this.price !== null && this.price < 0) { this.error = '价格不能为负数'; return; }
      this.busy = true;
      try {
        // 模拟上传延迟
        await new Promise(r => setTimeout(r, 900));
        // TODO: 在这里发送请求到后端 API
        this.success = true;
        setTimeout(() => { this.success = false; }, 1400);
        this.resetForm();
      } catch (err) {
        this.error = '发布失败，请重试';
      } finally {
        this.busy = false;
      }
    }
  }
}
</script>

<style scoped>
/* 基础样式保持不变 */
:root {
  --accent: #00c18a;
  --card: #ffffff;
  --muted: #9aa3ad;
  --bg: #f6f7fb;
  --yellow: #ffe60f;
}

.publish-page {
  max-width: 1300px;
  margin: 36px auto;
  padding: 20px;
  background: var(--bg);
  min-height: calc(100vh - 140px);
}

/* Header styles remain the same */
.publish-header {
  text-align: left;
  margin-bottom: 18px;
}
.publish-header h2 {
  font-size: 1.6rem;
  margin: 0;
  color: #152433;
  letter-spacing: 0.4px;
}
.publish-header .sub {
  margin: 6px 0 0;
  color: var(--muted);
  font-size: 0.95rem;
}

/* 新的布局样式 */
.publish-body {
  display: flex;
  gap: 28px;
}

.publish-form {
  display: flex;
  width: 100%;
  gap: 24px;
}

/* 左侧表单区域 */
.form-section {
  flex: 1;
  min-width: 0; /* 防止内容溢出 */
}

.meta {
  background: var(--card);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 6px 20px rgba(6,18,30,0.04);
}

/* 右侧区域 */
.side-section {
  flex: 0 0 550px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* Dropzone 样式调整 */
.dropzone {
  background: linear-gradient(180deg, rgba(255,255,255,0.6), rgba(255,255,255,0.4));
  border: 1px dashed rgba(18, 26, 39, 0.09);
  border-radius: 12px;
  padding: 18px;
  height: 260px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: box-shadow .18s ease, transform .12s ease;
  cursor: pointer;
}

/* 预览卡片调整 */
.right-preview {
  flex: 1;
}

.card {
  background: linear-gradient(180deg,#ffffff,#fbfdfe);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 12px 40px rgba(6,18,30,0.06);
}

/* error / toast */
.error { color: #d9534f; margin-top: 8px; font-weight:600; }
.toast {
  position: fixed;
  right: 28px;
  top: 94px;
  background: linear-gradient(90deg,var(--accent), #10a77a);
  color: white;
  padding: 10px 16px;
  border-radius: 10px;
  box-shadow: 0 12px 40px rgba(16,167,122,0.16);
  font-weight: 700;
}

/* transitions */
.fade-enter-active, .fade-leave-active { transition: opacity .22s ease, transform .22s ease; }
.fade-enter-from { opacity: 0; transform: translateY(6px); }
.fade-enter-to { opacity: 1; transform: translateY(0); }

.pop-enter-active { animation: pop-in .36s cubic-bezier(.2,.9,.25,1); }
@keyframes pop-in { 0% { transform: scale(.86); opacity:0 } 60% { transform: scale(1.06); opacity:1 } 100% { transform: scale(1); } }

/* 响应式布局 */
@media (max-width: 980px) {
  .publish-form {
    flex-direction: column;
  }
  
  .side-section {
    flex: none;
    width: 100%;
  }
  
  .dropzone {
    height: 200px;
  }
}

.dropzone:focus { outline: none; box-shadow: 0 6px 24px rgba(0,0,0,0.06); transform: translateY(-2px); }
.dropzone input[type="file"] { display: none; }
.dropzone .upload-ico { width: 44px; height: 44px; color: #2e375d; margin-bottom: 6px; opacity: .9; }
.dropzone .dz-text { font-weight: 600; color: #2e375d; margin-bottom: 6px; }
.dropzone .dz-hint { font-size: 0.85rem; color: var(--muted); }

/* preview image */
.dropzone.has-file { border-style: solid; border-color: rgba(0,0,0,0.06); }
.preview {
  width: 100%;
  height: 260px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(6,18,30,0.06);
}

/* form meta */
.meta {
  flex: 1;
  background: var(--card);
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 6px 20px rgba(6,18,30,0.04);
}
.form-row {
  margin-bottom: 12px;
}
.form-row label {
  display: block;
  font-size: 0.86rem;
  margin-bottom: 6px;
  color: #2e375d;
  font-weight: 600;
}
.form-row input[type="text"],
.form-row input[type="number"],
.form-row select,
.form-row textarea,
.tags-input input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #eef1f5;
  background: #fafbfd;
  font-size: 0.95rem;
  color: #152433;
  box-sizing: border-box;
}
.form-row textarea { resize: vertical; min-height: 92px; }

/* inline row */
.inline { display: flex; gap: 14px; }
.price { flex: 1; }
.condition { flex: 0 0 160px; }

/* price input styling */
.price-input { display: flex; align-items: center; gap: 8px; }
.unit { background: #fff; padding: 8px 10px; border-radius: 8px 0 0 8px; border: 1px solid #eef1f5; color: #2e375d; }
.price-input input { border-radius: 0 8px 8px 0; padding-left: 6px; }

/* tags */
.tags-row .tags-input { display:flex; flex-direction:column; gap:8px; }
.tags { display:flex; gap:8px; flex-wrap:wrap; }
.tag {
  background: rgba(0,193,138,0.12);
  color: var(--accent);
  padding: 6px 8px;
  border-radius: 999px;
  font-size: 0.85rem;
  display: inline-flex;
  align-items:center;
  gap:6px;
}
.tag button { border:0; background:transparent; cursor:pointer; color:rgba(0,0,0,0.42); font-size:0.85rem; padding:0; }

/* actions */
.action-row { display:flex; gap: 12px; align-items:center; margin-top: 6px; }
.btn { padding: 10px 16px; border-radius: 10px; border: none; cursor: pointer; font-weight: 600; }
.btn.primary {
  background: linear-gradient(90deg,var(--accent), #10a77a);
  color: #fff;
  box-shadow: 0 10px 30px rgba(16,167,122,0.18);
  transition: transform .14s ease, box-shadow .14s ease;
}
.btn.primary:active { transform: translateY(1px); box-shadow: 0 6px 18px rgba(16,167,122,0.12); }
.btn.ghost { background: transparent; border: 1px solid #eef1f5; color:#152433; }

/* right preview card */
.right-preview { flex: 1; }
.card {
  background: linear-gradient(180deg,#ffffff,#fbfdfe);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 12px 40px rgba(6,18,30,0.06);
  transition: transform .18s ease;
}
/* 在 <style scoped> 中修改或添加以下样式 */
.btn.primary {
  background: #ffe60f;  /* 设置纯色背景 */
  /* 或者如果你想要渐变背景 */
  background: linear-gradient(90deg, #ffe60f, #ebe6be);
  color: #fff;
  box-shadow: 0 10px 30px rgba(16,167,122,0.18);
  transition: transform .14s ease, box-shadow .14s ease;
}

/* 可以添加悬停效果 */
.btn.primary:hover {
  background: #edd603;  /* 纯色悬停 */
  /* 或者渐变悬停 */
  background: linear-gradient(90deg, #ffe60f, #ffe60f);
}
/* 修改 ghost 按钮样式 */
.btn.ghost {
  background: #33333347;
  border: 1px solid #33333347;
  color: #fff;  /* 白色文字 */
  opacity: 0.85;  /* 稍微透明一点，区分主按钮 */
  transition: opacity 0.2s ease;
}

.btn.ghost:hover {
  opacity: 1;
  background: #2a282847;
  border-color: #18161664;
}

/* 如果你想让重置按钮有不同的效果，可以添加点击效果 */
.btn.ghost:active {
  transform: translateY(1px);
  opacity: 0.9;
}
.card-cover { height: 220px; background: linear-gradient(90deg,#f6f7fb,#fff); display:flex; align-items:center; justify-content:center; }
.card-cover img { width:100%; height:100%; object-fit:cover; }
.card-cover .no-cover { color: var(--muted); font-size: 0.95rem; }
.card-body { padding: 16px; }
.card-title { margin: 0 0 6px; font-size: 1.05rem; color: #152433; }
.card-meta { color: var(--muted); font-size: 0.86rem; margin-bottom: 10px; }
.card-desc { color:#4a5560; font-size:0.92rem; min-height:44px; margin-bottom:12px; }
.card-foot { display:flex; justify-content:space-between; align-items:center; gap:8px; }
.price-tag { background: linear-gradient(90deg,#fff,#fff); color: #0b9f73; font-weight:700; font-size:1.05rem; }
.tag-list .t { background: rgba(16,167,122,0.08); color: #0b9f73; padding:6px 8px; border-radius:8px; }
</style>