<template>
  <div class="gallery-view">
    <!-- Header Banner -->
    <section class="hero-pattern page-header">
      <div class="container header-container">
        <h1>Galeri Dokumentasi</h1>
        <p>Dokumentasi perjalanan ibadah dan kegiatan para jamaah bersama kami.</p>
      </div>
    </section>

    <!-- Gallery Grid -->
    <section class="gallery-section">
      <div class="container">
        <div v-if="!agency" class="loading-state">
          <div class="spinner"></div>
          <p>Sedang memuat data galeri...</p>
        </div>

        <div v-else-if="!agency.galleryImages || agency.galleryImages.length === 0" class="empty-state">
          <div class="empty-icon">
            <Camera :size="48" style="margin: 0 auto; color: hsl(var(--primary)); opacity: 0.6;" />
          </div>
          <p class="empty-title">Galeri Foto Kosong</p>
          <p class="empty-desc">Belum ada foto dokumentasi perjalanan yang diunggah.</p>
        </div>

        <div v-else class="gallery-grid">
          <div 
            v-for="(img, idx) in agency.galleryImages" 
            :key="idx" 
            class="gallery-item card"
            @click="openLightbox(idx)"
          >
            <div class="img-wrap">
              <!-- Blurred background image to fill empty spaces -->
              <img :src="getAssetUrl(img)" class="bg-blur-img" aria-hidden="true" />
              <!-- Sharp main image overlay -->
              <img :src="getAssetUrl(img)" :alt="`Dokumentasi ${idx + 1}`" class="main-gallery-img" loading="lazy" />
              <div class="overlay">
                <span class="zoom-icon"><ZoomIn :size="14" style="display: inline-block; vertical-align: middle; margin-right: 4px;" /> Zoom Foto</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Lightbox Modal -->
    <div v-if="lightbox.open" class="lightbox" @click="closeLightbox">
      <span class="close-btn" @click="closeLightbox">&times;</span>
      <div class="lightbox-content" @click.stop>
        <img :src="getAssetUrl(agency.galleryImages[lightbox.index])" alt="Zoomed Dokumentasi" />
        <div class="lightbox-caption">
          Dokumentasi Perjalanan #{{ lightbox.index + 1 }}
        </div>
        
        <!-- Navigation Buttons -->
        <button class="nav-btn prev-btn" @click.stop="prevImage" v-if="agency.galleryImages.length > 1">
          <ChevronLeft :size="24" />
        </button>
        <button class="nav-btn next-btn" @click.stop="nextImage" v-if="agency.galleryImages.length > 1">
          <ChevronRight :size="24" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue';
import { Camera, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-vue-next';
import { getAssetUrl } from '../lib/api';

const props = defineProps({
  agency: {
    type: Object,
    default: null,
  },
});

const lightbox = reactive({
  open: false,
  index: 0,
});

const openLightbox = (index) => {
  lightbox.index = index;
  lightbox.open = true;
  document.body.style.overflow = 'hidden';
};

const closeLightbox = () => {
  lightbox.open = false;
  document.body.style.overflow = 'auto';
};

const prevImage = () => {
  const length = props.agency?.galleryImages?.length || 0;
  if (length === 0) return;
  lightbox.index = (lightbox.index - 1 + length) % length;
};

const nextImage = () => {
  const length = props.agency?.galleryImages?.length || 0;
  if (length === 0) return;
  lightbox.index = (lightbox.index + 1) % length;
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

.gallery-section {
  padding: 50px 0;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 24px;
}

@media (min-width: 576px) {
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1100px) {
  .gallery-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.gallery-item {
  cursor: pointer;
  overflow: hidden;
  border-radius: 22px;
  transition: all 0.3s ease;
  border: 1px solid hsl(var(--border));
  background: #f7efe4;
  box-shadow: 0 18px 36px rgba(51, 34, 18, 0.08);
}

.gallery-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 20px -8px rgba(0, 0, 0, 0.15);
}

.img-wrap {
  position: relative;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bg-blur-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(12px);
  opacity: 0.25;
  pointer-events: none;
  transform: scale(1.1);
  z-index: 1;
}

.main-gallery-img {
  position: relative;
  max-width: 100%;
  max-height: 100%;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  z-index: 2;
  transition: transform 0.5s ease;
}

.gallery-item:hover .main-gallery-img {
  transform: scale(1.05);
}

.overlay {
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: 3;
}

.gallery-item:hover .overlay {
  opacity: 1;
}

.zoom-icon {
  color: #ffffff;
  font-weight: 700;
  font-size: 0.9rem;
  background-color: hsl(var(--primary));
  padding: 8px 16px;
  border-radius: 30px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  border: 1px solid hsl(var(--accent));
}

/* Lightbox Modal */
.lightbox {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.9);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn {
  position: absolute;
  top: 24px;
  right: 30px;
  color: #ffffff;
  font-size: 40px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.close-btn:hover {
  color: #bbb;
}

.lightbox-content {
  position: relative;
  max-width: 80%;
  max-height: 80%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.lightbox-content img {
  max-width: 100%;
  max-height: 75vh;
  object-fit: contain;
  border-radius: 4px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

.lightbox-caption {
  color: #ccc;
  margin-top: 15px;
  font-size: 1rem;
  font-weight: 600;
}

/* Lightbox Navigation */
.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(255, 255, 255, 0.1);
  border: none;
  color: #fff;
  font-size: 24px;
  padding: 16px;
  cursor: pointer;
  border-radius: 50%;
  transition: 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
}

.nav-btn:hover {
  background-color: rgba(255, 255, 255, 0.25);
}

.prev-btn {
  left: -70px;
}

.next-btn {
  right: -70px;
}

/* Loading, empty state & spinner styles share global class but redefined for safety */
.loading-state, .empty-state {
  text-align: center;
  padding: 60px 0;
  color: var(--text-muted);
  font-weight: 600;
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 15px;
}

.empty-title {
  font-size: 1.5rem;
  color: hsl(var(--primary));
  font-weight: 700;
  margin-bottom: 5px;
}

.empty-desc {
  font-size: 0.95rem;
  color: var(--text-muted);
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(4, 44, 36, 0.1);
  border-top-color: hsl(var(--primary));
  border-radius: 50%;
  animation: spin 1s infinite linear;
  margin: 0 auto 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
