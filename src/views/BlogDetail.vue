<template>
  <div class="blog-detail-view" v-if="post">
    <!-- Header Banner -->
    <section class="hero-pattern detail-header">
      <div class="container header-container">
        <h1>{{ post.title }}</h1>
      </div>
    </section>

    <!-- Content Area -->
    <section class="detail-content-section">
      <div class="container content-container">
        <div class="card content-card">
          
          <!-- Featured Image -->
          <div class="featured-img-wrap" v-if="post.featuredImage">
            <img :src="getAssetUrl(post.featuredImage)" :alt="post.title" class="featured-img" />
          </div>

          <!-- Article Meta -->
          <div class="article-meta">
            <div class="meta-item author-info">
              <img v-if="post.author && post.author.avatar" :src="getAssetUrl(post.author.avatar)" :alt="post.author.name" class="author-avatar" />
              <User v-else :size="16" />
              <span>Oleh <strong>{{ post.author?.name || 'Admin' }}</strong></span>
            </div>
            <div class="meta-item">
              <Calendar :size="16" />
              <span>Diterbitkan {{ formatDate(post.createdAt) }}</span>
            </div>
          </div>

          <!-- Full Article HTML Content -->
          <div class="article-content" v-html="formattedContent"></div>

          <div class="article-footer">
            <!-- Tags -->
            <div class="article-tags" v-if="post.tags && post.tags.length > 0">
              <Tag :size="18" class="tag-icon" />
              <div class="tags-list">
                <span class="tag-badge" v-for="tag in post.tags" :key="tag">{{ tag }}</span>
              </div>
            </div>

            <!-- Share Buttons -->
            <div class="article-share">
              <span class="share-title">Bagikan:</span>
              <div class="share-buttons">
                <a :href="`https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`" target="_blank" class="share-btn fb" title="Bagikan ke Facebook">
                  <Facebook :size="18" />
                </a>
                <a :href="`https://twitter.com/intent/tweet?url=${currentUrl}&text=${encodeURIComponent(post.title)}`" target="_blank" class="share-btn twitter" title="Bagikan ke X / Twitter">
                  <Twitter :size="18" />
                </a>
                <a :href="`https://api.whatsapp.com/send?text=${encodeURIComponent(post.title + ' ' + currentUrl)}`" target="_blank" class="share-btn wa" title="Bagikan ke WhatsApp">
                  <MessageCircle :size="18" />
                </a>
                <button @click="copyLink" class="share-btn link" title="Salin Tautan">
                  <LinkIcon :size="18" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="back-link-wrap">
          <router-link to="/blog" class="btn btn-outline">
            ← Kembali ke Semua Artikel
          </router-link>
        </div>
      </div>
    </section>
  </div>

  <div v-else class="loading-container">
    <div class="spinner"></div>
    <p>Memuat artikel...</p>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { User, Calendar, Tag, Facebook, Twitter, Instagram, MessageCircle, Link as LinkIcon } from 'lucide-vue-next';
import { api, getAssetUrl } from '../lib/api';

const route = useRoute();
const post = ref(null);
const loading = ref(true);
const currentUrl = ref('');

const fetchPostDetail = async () => {
  try {
    const res = await api.get(`/articles/${route.params.slug}`);
    if (res.data && res.data.data) {
      post.value = res.data.data;
    }
  } catch (err) {
    console.error('Gagal mengambil detail artikel:', err);
  } finally {
    loading.value = false;
  }
};

const formattedContent = computed(() => {
  if (!post.value || !post.value.content) return '';
  // Convert &nbsp; to normal spaces to prevent layout overflow
  return post.value.content.replace(/&nbsp;/g, ' ');
});

onMounted(() => {
  if (typeof window !== 'undefined') {
    currentUrl.value = window.location.href;
  }
  fetchPostDetail();
});

const formatDate = (val) => {
  if (!val) return '';
  const date = new Date(val);
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};

const copyLink = () => {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(currentUrl.value);
    alert('Tautan artikel berhasil disalin!');
  }
};
</script>

<style scoped>
.detail-header {
  padding: 60px 0;
  text-align: center;
}

.detail-header h1 {
  color: #ffffff;
  font-size: 2.2rem;
  margin-top: 10px;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.3;
}

.detail-content-section {
  padding: 50px 0;
}

.content-container {
  max-width: 850px;
  margin: 0 auto;
}

.content-card {
  padding: 40px;
  margin-bottom: 30px;
}

.featured-img-wrap {
  width: 100%;
  border-radius: var(--radius-md);
  overflow: hidden;
  margin-bottom: 25px;
  background-color: #f8fafc;
  display: flex;
  justify-content: center;
  align-items: center;
}

.featured-img {
  width: 100%;
  height: auto;
  max-height: 500px;
  object-fit: contain; /* Menggunakan contain agar tidak terpotong */
}

.article-meta {
  display: flex;
  align-items: center;
  gap: 20px;
  padding-bottom: 20px;
  margin-bottom: 30px;
  border-bottom: 1px solid #e2e8f0;
  color: #64748b;
  font-size: 0.9rem;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.author-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
}

.meta-item strong {
  color: #334155;
  font-weight: 600;
}

/* Typography styles for Quill rich text content */
.article-content {
  font-size: 1.05rem;
  line-height: 1.8;
  color: #334155;
  overflow-wrap: break-word;
  word-wrap: break-word;
  width: 100%;
}

.article-content :deep(*) {
  max-width: 100%;
}

.article-content :deep(p) {
  margin-bottom: 1.5rem;
}

.article-content :deep(h1),
.article-content :deep(h2),
.article-content :deep(h3) {
  color: hsl(var(--primary));
  font-weight: 700;
  margin-top: 2rem;
  margin-bottom: 1rem;
  line-height: 1.3;
}

.article-content :deep(h1) { font-size: 2rem; }
.article-content :deep(h2) { font-size: 1.5rem; }
.article-content :deep(h3) { font-size: 1.25rem; }

.article-content :deep(ul) {
  list-style-type: disc;
  padding-left: 2rem;
  margin-bottom: 1.5rem;
}

.article-content :deep(ol) {
  list-style-type: decimal;
  padding-left: 2rem;
  margin-bottom: 1.5rem;
}

.article-content :deep(li) {
  margin-bottom: 0.5rem;
}

.article-content :deep(a) {
  color: hsl(var(--accent));
  text-decoration: underline;
  text-underline-offset: 4px;
}

.article-content :deep(a:hover) {
  color: hsl(var(--primary));
}

.article-content :deep(blockquote) {
  border-left: 4px solid hsl(var(--accent));
  padding: 1rem 1.5rem;
  margin: 1.5rem 0;
  background-color: #f8fafc;
  border-radius: 0 8px 8px 0;
  font-style: italic;
  color: #475569;
}

.article-content :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  margin: 2rem auto;
  display: block;
}

/* Footer Article (Tags & Share) */
.article-footer {
  margin-top: 40px;
  padding-top: 30px;
  border-top: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.article-tags {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.tag-icon {
  color: hsl(var(--accent));
  margin-top: 4px;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-badge {
  background-color: #f1f5f9;
  color: #475569;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 100px;
  border: 1px solid #e2e8f0;
}

.article-share {
  display: flex;
  align-items: center;
  gap: 16px;
  background-color: #f8fafc;
  padding: 15px 20px;
  border-radius: 12px;
}

.share-title {
  font-weight: 700;
  color: #334155;
  font-size: 0.95rem;
}

.share-buttons {
  display: flex;
  gap: 10px;
}

.share-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: white;
  transition: all 0.2s ease;
  border: none;
  cursor: pointer;
}

.share-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.share-btn.fb { background-color: #1877F2; }
.share-btn.twitter { background-color: #000000; }
.share-btn.wa { background-color: #25D366; }
.share-btn.link { background-color: #64748b; }

.back-link-wrap {
  text-align: center;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 0;
  color: var(--text-muted);
  font-weight: 600;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(50, 34, 26, 0.1);
  border-top-color: hsl(var(--accent));
  border-radius: 50%;
  animation: spin 1s infinite linear;
  margin-bottom: 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@media (min-width: 768px) {
  .article-footer {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
  
  .article-share {
    background-color: transparent;
    padding: 0;
  }
}

@media (max-width: 768px) {
  .content-card {
    padding: 20px;
  }
}
</style>
