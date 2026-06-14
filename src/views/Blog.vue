<template>
  <div class="blog-view">
    <!-- Header Banner -->
    <section class="hero-pattern page-header">
      <div class="container header-container">
        <h1>Artikel &amp; Edukasi Ibadah</h1>
        <p>Temukan tips, panduan manasik, dan berita seputar ibadah Umroh dan Haji langsung dari pembimbing kami.</p>
      </div>
    </section>

    <!-- Articles List -->
    <section class="articles-section">
      <div class="container">
        <div v-if="loading" class="loading-state">
          <div class="spinner"></div>
          <p>Memuat artikel...</p>
        </div>

        <div v-else-if="articles.length === 0" class="empty-state">
          <p>Belum ada artikel yang diterbitkan saat ini.</p>
        </div>

        <div v-else class="articles-grid">
          <div v-for="post in articles" :key="post.id" class="card article-card">
            <div class="card-img-wrap">
              <img :src="post.featuredImage ? getAssetUrl(post.featuredImage) : 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=400&fit=crop'" :alt="post.title" class="article-img" />
            </div>
            <div class="article-body">
              <span class="article-date">{{ formatDate(post.createdAt) }}</span>
              <h3 class="article-title">{{ post.title }}</h3>
              <p class="article-excerpt">{{ getExcerpt(post.content) }}</p>
              <router-link :to="`/blog/${post.slug}`" class="read-more-link">
                Baca Selengkapnya ➔
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { api, getAssetUrl } from '../lib/api';

const props = defineProps({
  agency: {
    type: Object,
    default: null,
  },
});

const articles = ref([]);
const loading = ref(true);

const fetchArticles = async () => {
  try {
    const res = await api.get('/articles');
    if (res.data && res.data.data) {
      const list = Array.isArray(res.data.data) ? res.data.data : res.data.data.data || [];
      // Filter articles written by the agency owner
      articles.value = list.filter(
        (article) => article.authorId === props.agency?.ownerId && article.isPublished
      );
    }
  } catch (err) {
    console.error('Gagal memuat artikel:', err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  if (props.agency) {
    fetchArticles();
  }
});

const getExcerpt = (content) => {
  if (!content) return '';
  const cleanText = content.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ');
  return cleanText.length > 120 ? cleanText.substring(0, 120) + '...' : cleanText;
};

const formatNumber = (val) => {
  if (!val) return '0';
  return new Intl.NumberFormat('id-ID').format(val);
};

const formatDate = (val) => {
  if (!val) return '';
  const date = new Date(val);
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};
</script>

<style scoped>
.page-header {
  padding: 60px 0;
  text-align: center;
}

.page-header h1 {
  color: #ffffff;
  font-size: 2.5rem;
  margin-bottom: 12px;
}

.page-header p {
  color: rgba(255, 255, 255, 0.85);
  font-size: 1.05rem;
  max-width: 650px;
  margin: 0 auto;
}

.articles-section {
  padding: 60px 0;
}

.articles-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 30px;
}

@media (min-width: 768px) {
  .articles-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 992px) {
  .articles-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.article-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.card-img-wrap {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.article-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.article-card:hover .article-img {
  transform: scale(1.08);
}

.article-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.article-date {
  font-size: 0.75rem;
  color: var(--text-muted);
  font-weight: 700;
  margin-bottom: 8px;
}

.article-title {
  font-size: 1.2rem;
  margin-bottom: 12px;
  line-height: 1.3;
}

.article-excerpt {
  font-size: 0.85rem;
  color: hsl(var(--text));
  line-height: 1.6;
  margin-bottom: 20px;
}

.read-more-link {
  font-size: 0.85rem;
  font-weight: 700;
  color: hsl(var(--accent));
  margin-top: auto;
}

.read-more-link:hover {
  color: hsl(var(--accent-hover));
  text-decoration: underline;
}

/* Loading & States */
.loading-state, .empty-state {
  text-align: center;
  padding: 60px 0;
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
  margin: 0 auto 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
