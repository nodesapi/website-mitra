<template>
  <div class="package-detail-view" v-if="pkg">
    <!-- Header Banner -->
    <section class="hero-pattern detail-header">
      <div class="container header-container">
        <span class="pkg-type-badge">{{ pkg.packageType === 'UMRAH' ? 'Umroh' : 'Haji' }}</span>
        <h1>{{ pkg.title }}</h1>
        <div class="header-meta">
          <span><Calendar :size="15" class="meta-icon" /> Keberangkatan: {{ formatDate(pkg.departureDate) }}</span>
          <span><Plane :size="15" class="meta-icon" /> {{ pkg.airlineName }} ({{ pkg.flightType }})</span>
          <span><Check :size="15" class="meta-icon" /> Sisa Kuota: {{ pkg.quotaLeft }} / {{ pkg.quotaTotal }} Seat</span>
        </div>
      </div>
    </section>

    <!-- Main Content -->
    <section class="detail-content-section">
      <div class="container detail-grid">
        <!-- Content Area -->
        <div class="content-area">
          <!-- Package Flyer Image -->
          <div class="card flyer-card" v-if="pkg.flyerImage">
            <img :src="getAssetUrl(pkg.flyerImage)" alt="Flyer Paket" class="package-flyer-img" />
          </div>

          <!-- Description -->
          <div class="card content-card">
            <h2 class="card-section-title">Tentang Paket Perjalanan</h2>
            <p class="description-text">{{ pkg.description }}</p>
          </div>

          <!-- Hotels & Flights Info -->
          <div class="card content-card specs-card">
            <h2 class="card-section-title">Akomodasi &amp; Penerbangan</h2>
            <div class="specs-grid">
              <div class="spec-item">
                <span class="spec-icon-wrap makkah-theme">
                  <Hotel :size="20" />
                </span>
                <div>
                  <h4>Hotel Makkah</h4>
                  <p>{{ pkg.hotelMakkahName }} (★{{ pkg.hotelMakkahStars }})</p>
                </div>
              </div>
              <div class="spec-item">
                <span class="spec-icon-wrap madinah-theme">
                  <Hotel :size="20" />
                </span>
                <div>
                  <h4>Hotel Madinah</h4>
                  <p>{{ pkg.hotelMadinahName }} (★{{ pkg.hotelMadinahStars }})</p>
                </div>
              </div>
              <div class="spec-item">
                <span class="spec-icon-wrap flight-theme">
                  <Plane :size="20" />
                </span>
                <div>
                  <h4>Penerbangan</h4>
                  <p>{{ pkg.airlineName }} (Rute: {{ pkg.flightRoute }})</p>
                </div>
              </div>
              <div class="spec-item">
                <span class="spec-icon-wrap duration-theme">
                  <Clock :size="20" />
                </span>
                <div>
                  <h4>Durasi Perjalanan</h4>
                  <p>{{ pkg.durationDays }} Hari</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Inclusions & Exclusions -->
          <div class="card content-card inc-exc-card">
            <h2 class="card-section-title">Fasilitas Paket</h2>
            <div class="inc-exc-grid">
              <div class="inclusion-box">
                <h4>Harga Sudah Termasuk:</h4>
                <ul class="inc-list">
                  <li v-for="inc in pkg.inclusions" :key="inc">
                    <span class="list-icon-check"><Check :size="11" /></span>
                    <span class="list-text">{{ inc }}</span>
                  </li>
                </ul>
              </div>
              <div class="exclusion-box">
                <h4>Harga Belum Termasuk:</h4>
                <ul class="exc-list">
                  <li v-for="exc in pkg.exclusions" :key="exc">
                    <span class="list-icon-uncheck"><X :size="11" /></span>
                    <span class="list-text">{{ exc }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Itinerary -->
          <div class="card content-card itinerary-card" v-if="pkg.itinerary && pkg.itinerary.length > 0">
            <h2 class="card-section-title">Rencana Perjalanan (Itinerary)</h2>
            <div class="timeline">
              <div v-for="day in pkg.itinerary" :key="day.day" class="timeline-day">
                <div class="timeline-badge-wrap">
                  <span class="timeline-badge">Hari {{ day.day }}</span>
                </div>
                <div class="timeline-panel">
                  <h4 class="timeline-title">{{ day.title }}</h4>
                  <p class="timeline-activity">{{ day.activity }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar Form Booking -->
        <div class="sidebar-area">
          <!-- Price Card -->
          <div class="card price-detail-card">
            <h3>Rincian Harga Paket</h3>
            <div class="price-rows">
              <div class="price-row">
                <div class="price-info">
                  <div class="price-label-wrapper">
                    <span class="price-label">Quad</span>
                    <span class="price-badge saving">Paling Hemat</span>
                  </div>
                  <span class="price-sublabel">Sekamar Berempat</span>
                </div>
                <div class="price-value-wrapper">
                  <span class="price">{{ pkg.currency === 'USD' ? '$' : 'Rp' }} {{ formatNumber(pkg.priceQuad) }}</span>
                  <div class="price-per-person">/ Pax</div>
                </div>
              </div>
              
              <div class="price-row" v-if="pkg.priceTriple">
                <div class="price-info">
                  <div class="price-label-wrapper">
                    <span class="price-label">Triple</span>
                    <span class="price-badge popular">Pilihan Utama</span>
                  </div>
                  <span class="price-sublabel">Sekamar Bertiga</span>
                </div>
                <div class="price-value-wrapper">
                  <span class="price">{{ pkg.currency === 'USD' ? '$' : 'Rp' }} {{ formatNumber(pkg.priceTriple) }}</span>
                  <div class="price-per-person">/ Pax</div>
                </div>
              </div>
              
              <div class="price-row" v-if="pkg.priceDouble">
                <div class="price-info">
                  <div class="price-label-wrapper">
                    <span class="price-label">Double</span>
                    <span class="price-badge private">Lebih Privat</span>
                  </div>
                  <span class="price-sublabel">Sekamar Berdua</span>
                </div>
                <div class="price-value-wrapper">
                  <span class="price">{{ pkg.currency === 'USD' ? '$' : 'Rp' }} {{ formatNumber(pkg.priceDouble) }}</span>
                  <div class="price-per-person">/ Pax</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Interactive Gallery Slider in Sidebar (Below Price Card) -->
          <div class="card gallery-slider-card" v-if="pkg.galleryImages && pkg.galleryImages.length > 0">
            <h3>Galeri Perjalanan</h3>
            <div class="slider-wrapper">
              <div class="slider-track" :style="{ transform: `translateX(-${activeSlideIdx * 100}%)` }">
                <div v-for="(img, idx) in pkg.galleryImages" :key="idx" class="slider-slide">
                  <img :src="getAssetUrl(img)" alt="Galeri Perjalanan" class="slider-img" />
                </div>
              </div>
              
              <!-- Slider Navigation Controls -->
              <button class="slider-nav prev" @click="prevSlide" aria-label="Previous image">‹</button>
              <button class="slider-nav next" @click="nextSlide" aria-label="Next image">›</button>
              
              <!-- Slide Indicator dots -->
              <div class="slider-dots">
                <span 
                  v-for="(img, idx) in pkg.galleryImages" 
                  :key="idx" 
                  class="dot" 
                  :class="{ active: idx === activeSlideIdx }"
                  @click="activeSlideIdx = idx"
                ></span>
              </div>
            </div>
          </div>

          <!-- Booking Form Card -->
          <div class="card booking-form-card">
            <h3>Daftar &amp; Kirim Minat</h3>
            <p class="form-desc">Isi form di bawah ini agar tim CS travel kami dapat menghubungi Anda untuk proses booking.</p>
            
            <div v-if="bookingSuccess" class="success-message">
              <div class="success-icon">
                <Check :size="36" />
              </div>
              <h4>Pendaftaran Terkirim!</h4>
              <p>Data minat Anda sudah kami terima. Silakan klik tombol di bawah untuk langsung terhubung dengan WhatsApp CS kami.</p>
              <a :href="waUrl" target="_blank" class="btn btn-primary btn-block">
                Hubungi via WhatsApp
              </a>
              <button @click="bookingSuccess = false" class="btn btn-outline btn-block btn-reset">
                Daftar Kembali
              </button>
            </div>

            <form v-else @submit.prevent="submitBooking" class="booking-form">
              <div class="form-group">
                <label>Nama Lengkap</label>
                <input type="text" v-model="form.fullName" required placeholder="Sesuai KTP / Paspor" class="form-control" />
              </div>

              <div class="form-group">
                <label>Nomor WhatsApp / Telp</label>
                <input type="tel" v-model="form.phone" required placeholder="Contoh: 08123456789" class="form-control" />
              </div>

              <div class="form-group">
                <label>Alamat Email</label>
                <input type="email" v-model="form.email" required placeholder="Contoh: nama@domain.com" class="form-control" />
              </div>

              <div class="form-group">
                <label>Tipe Kamar</label>
                <div class="custom-select-wrapper">
                  <div class="custom-select-trigger" :class="{ 'is-active': isRoomDropdownOpen }" @click.stop="isRoomDropdownOpen = !isRoomDropdownOpen">
                    <span>{{ selectedRoomLabel }}</span>
                    <ChevronDown :size="16" class="arrow-icon" :class="{ 'is-open': isRoomDropdownOpen }" />
                  </div>
                  <div class="custom-options" v-show="isRoomDropdownOpen">
                    <div
                      class="custom-option"
                      @click="selectRoom('Quad')"
                    >
                      Quad (Sekamar Berempat)
                    </div>
                    <div
                      v-if="pkg.priceTriple"
                      class="custom-option"
                      @click="selectRoom('Triple')"
                    >
                      Triple (Sekamar Bertiga)
                    </div>
                    <div
                      v-if="pkg.priceDouble"
                      class="custom-option"
                      @click="selectRoom('Double')"
                    >
                      Double (Sekamar Berdua)
                    </div>
                  </div>
                </div>
              </div>

              <div class="form-group">
                <label>Catatan Tambahan (Opsional)</label>
                <textarea v-model="form.notes" placeholder="Tuliskan jika ada permintaan khusus..." rows="3" class="form-control"></textarea>
              </div>

              <button type="submit" class="btn btn-primary btn-block" :disabled="bookingLoading">
                {{ bookingLoading ? 'Mengirim...' : 'Kirim Minat Sekarang' }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>

  <div v-else class="loading-container">
    <div class="spinner"></div>
    <p>Memuat detail paket perjalanan...</p>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { Hotel, Plane, Clock, Calendar, Check, X, ChevronDown } from 'lucide-vue-next';
import { api, getAssetUrl } from '../lib/api';

const route = useRoute();
const pkg = ref(null);
const loading = ref(true);

const form = reactive({
  fullName: '',
  phone: '',
  email: '',
  roomType: 'Quad',
  notes: '',
});

const bookingLoading = ref(false);
const bookingSuccess = ref(false);
const waUrl = ref('');

const isRoomDropdownOpen = ref(false);

const selectedRoomLabel = computed(() => {
  if (form.roomType === 'Quad') return 'Quad (Sekamar Berempat)';
  if (form.roomType === 'Triple') return 'Triple (Sekamar Bertiga)';
  if (form.roomType === 'Double') return 'Double (Sekamar Berdua)';
  return 'Quad (Sekamar Berempat)';
});

const selectRoom = (value) => {
  form.roomType = value;
  isRoomDropdownOpen.value = false;
};

const closeDropdowns = (event) => {
  if (!event.target.closest('.custom-select-wrapper')) {
    isRoomDropdownOpen.value = false;
  }
};

const activeSlideIdx = ref(0);
const nextSlide = () => {
  if (!pkg.value || !pkg.value.galleryImages) return;
  activeSlideIdx.value = (activeSlideIdx.value + 1) % pkg.value.galleryImages.length;
};
const prevSlide = () => {
  if (!pkg.value || !pkg.value.galleryImages) return;
  activeSlideIdx.value = (activeSlideIdx.value - 1 + pkg.value.galleryImages.length) % pkg.value.galleryImages.length;
};

const fetchPackageDetail = async () => {
  try {
    const res = await api.get(`/packages/${route.params.slug}`);
    if (res.data && res.data.data) {
      pkg.value = res.data.data;
    }
  } catch (err) {
    console.error('Gagal mengambil detail paket:', err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchPackageDetail();
  window.addEventListener('click', closeDropdowns);
});

onUnmounted(() => {
  window.removeEventListener('click', closeDropdowns);
});

const submitBooking = async () => {
  bookingLoading.value = true;
  try {
    const res = await api.post(`/packages/${pkg.value.id}/book`, {
      fullName: form.fullName,
      phone: form.phone,
      email: form.email,
      roomType: form.roomType,
      notes: form.notes,
    });
    
    if (res.data && res.data.data) {
      waUrl.value = res.data.data.waLink;
      bookingSuccess.value = true;
      // Reset form
      form.fullName = '';
      form.phone = '';
      form.email = '';
      form.roomType = 'Quad';
      form.notes = '';
    }
  } catch (err) {
    console.error('Gagal mengirim pemesanan:', err);
    alert('Terjadi kesalahan saat mengirim pendaftaran. Silakan coba kembali.');
  } finally {
    bookingLoading.value = false;
  }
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

// getAssetUrl is imported from ../lib/api
</script>

<style scoped>
.detail-header {
  padding: 50px 0;
}

.detail-header h1 {
  color: #ffffff;
  font-size: 2.2rem;
  margin-top: 14px;
  margin-bottom: 16px;
  font-weight: 900;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.header-meta {
  display: flex;
  gap: 24px;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.85);
  flex-wrap: wrap;
}

.header-meta span {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.08);
  padding: 6px 14px;
  border-radius: var(--radius-full);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(4px);
}

.meta-icon {
  color: #fbbf24;
}

.pkg-type-badge {
  background-color: hsl(var(--accent));
  color: #ffffff;
  font-weight: 800;
  padding: 6px 16px;
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  box-shadow: 0 4px 10px rgba(217, 119, 6, 0.25);
}

.detail-content-section {
  padding: 50px 0;
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 30px;
}

@media (min-width: 992px) {
  .detail-grid {
    grid-template-columns: 1.7fr 1.3fr;
  }
}

.content-card {
  padding: 32px;
  margin-bottom: 24px;
}

.card-section-title {
  font-size: 1.3rem;
  margin-bottom: 24px;
  border-left: 4px solid hsl(var(--accent));
  padding-left: 12px;
  font-weight: 850;
  color: hsl(var(--primary));
}

.description-text {
  font-size: 0.95rem;
  line-height: 1.8;
  color: hsl(var(--text));
  white-space: pre-wrap;
}

/* Specs styles */
.specs-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

@media (min-width: 576px) {
  .specs-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.spec-item {
  display: flex;
  align-items: center;
  gap: 16px;
  background-color: #fcfbfa;
  padding: 20px 18px;
  border-radius: var(--radius-lg);
  border: 1px solid hsl(var(--border));
  transition: all 0.3s ease;
}

.spec-item:hover {
  transform: translateY(-2px);
  border-color: rgba(217, 119, 6, 0.2);
  box-shadow: var(--shadow-md);
}

.spec-icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  flex-shrink: 0;
}

.makkah-theme {
  background: rgba(217, 119, 6, 0.1);
  border: 1px solid rgba(217, 119, 6, 0.2);
  color: hsl(var(--accent));
}

.madinah-theme {
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.2);
  color: #10b981;
}

.flight-theme {
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.2);
  color: #3b82f6;
}

.duration-theme {
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.2);
  color: #8b5cf6;
}

.spec-item h4 {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 2px;
}

.spec-item p {
  font-size: 0.95rem;
  font-weight: 800;
  color: hsl(var(--primary));
}

/* Inclusions & Exclusions */
.inc-exc-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 30px;
}

@media (min-width: 576px) {
  .inc-exc-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.inclusion-box h4, .exclusion-box h4 {
  font-size: 1.05rem;
  font-weight: 850;
  margin-bottom: 18px;
}

.inclusion-box h4 {
  color: #059669;
}

.exclusion-box h4 {
  color: #dc2626;
}

.inc-list, .exc-list {
  list-style: none;
  font-size: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.inc-list li, .exc-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  line-height: 1.5;
}

.list-icon-check, .list-icon-uncheck {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 2px;
}

.list-icon-check {
  background: rgba(16, 185, 129, 0.15);
  color: #059669;
}

.list-icon-uncheck {
  background: rgba(220, 38, 38, 0.15);
  color: #dc2626;
}

.list-text {
  font-weight: 600;
  color: hsl(var(--text));
}

/* Timeline itinerary */
.timeline {
  position: relative;
  padding-left: 32px;
  border-left: 2px solid rgba(217, 119, 6, 0.2);
  margin-left: 12px;
}

.timeline-day {
  position: relative;
  margin-bottom: 28px;
}

.timeline-day:last-child {
  margin-bottom: 0;
}

.timeline-badge-wrap {
  position: absolute;
  left: -54px;
  top: 0;
  width: 44px;
  display: flex;
  justify-content: center;
}

.timeline-badge {
  background-color: hsl(var(--primary));
  color: #ffffff;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 0.72rem;
  font-weight: 800;
  border: 1px solid rgba(217, 119, 6, 0.25);
  white-space: nowrap;
}

.timeline-panel {
  background-color: #fcfbfa;
  padding: 22px;
  border-radius: var(--radius-lg);
  border: 1px solid hsl(var(--border));
  transition: all 0.3s ease;
}

.timeline-panel:hover {
  border-color: rgba(217, 119, 6, 0.2);
  box-shadow: var(--shadow-md);
}

.timeline-title {
  font-size: 1.1rem;
  margin-bottom: 8px;
  color: hsl(var(--primary));
  font-weight: 850;
}

.timeline-activity {
  font-size: 0.88rem;
  color: hsl(var(--text));
  line-height: 1.6;
}

/* Sidebar styles */
.price-detail-card, .booking-form-card {
  padding: 28px;
  margin-bottom: 24px;
}

.price-detail-card h3, .booking-form-card h3 {
  font-size: 1.25rem;
  margin-bottom: 20px;
  border-bottom: 1px solid hsl(var(--border));
  padding-bottom: 12px;
  color: hsl(var(--primary));
  font-weight: 850;
}

.price-rows {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 18px;
  background: linear-gradient(to right, #ffffff, #faf9f6);
  border: 1px solid rgba(217, 119, 6, 0.12);
  border-radius: 16px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(54, 34, 16, 0.02);
}

.price-row:hover {
  transform: translateX(4px);
  border-color: hsl(var(--accent));
  background: #ffffff;
  box-shadow: 0 4px 16px rgba(217, 119, 6, 0.08);
}

.price-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: flex-start;
}

.price-label-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.price-label {
  font-size: 0.95rem;
  font-weight: 800;
  color: hsl(var(--primary));
}

.price-badge {
  font-size: 0.65rem;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: var(--radius-full);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
}

.price-badge.saving {
  background-color: rgba(16, 185, 129, 0.1);
  color: #059669;
}

.price-badge.popular {
  background-color: rgba(217, 119, 6, 0.1);
  color: hsl(var(--accent));
}

.price-badge.private {
  background-color: rgba(59, 130, 246, 0.1);
  color: #2563eb;
}

.price-sublabel {
  font-size: 0.78rem;
  color: var(--text-muted);
  font-weight: 600;
}

.price-value-wrapper {
  text-align: right;
}

.price-row .price {
  color: #78350f;
  font-weight: 900;
  font-size: 1.25rem;
  font-family: var(--font-heading);
}

.price-per-person {
  font-size: 0.72rem;
  color: var(--text-muted);
  font-weight: 700;
}

.form-desc {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 24px;
  line-height: 1.5;
}

.btn-block {
  width: 100%;
  padding: 14px;
  margin-top: 10px;
}

/* Success Card */
.success-message {
  text-align: center;
  padding: 20px 0;
}

.success-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  background-color: rgba(16, 185, 129, 0.15);
  color: #10b981;
  border-radius: 50%;
  margin-bottom: 16px;
}

.success-message h4 {
  font-size: 1.25rem;
  margin-bottom: 8px;
}

.success-message p {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 24px;
}

.btn-reset {
  margin-top: 12px;
}

/* Loading state */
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
  border: 4px solid rgba(4, 44, 36, 0.1);
  border-top-color: hsl(var(--primary));
  border-radius: 50%;
  animation: spin 1s infinite linear;
  margin-bottom: 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Flyer & Gallery Card Styles */
.flyer-card {
  overflow: hidden;
  margin-bottom: 24px;
  border: 1px solid hsl(var(--border));
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  background-color: #ffffff;
}

.package-flyer-img {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.5s ease;
}

.flyer-card:hover .package-flyer-img {
  transform: scale(1.02);
}

/* Sidebar Gallery Slider */
.gallery-slider-card {
  padding: 24px;
  margin-bottom: 24px;
  background-color: #ffffff;
}

.gallery-slider-card h3 {
  font-size: 1.15rem;
  margin-bottom: 16px;
  border-bottom: 1px solid hsl(var(--border));
  padding-bottom: 12px;
  color: hsl(var(--primary));
  font-weight: 850;
}

.slider-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 4/3;
  overflow: hidden;
  border-radius: 12px;
  border: 1px solid hsl(var(--border));
}

.slider-track {
  display: flex;
  width: 100%;
  height: 100%;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.slider-slide {
  flex: 0 0 100%;
  width: 100%;
  height: 100%;
}

.slider-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.slider-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(4px);
  color: #ffffff;
  border: none;
  font-size: 1.35rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.2s ease;
  user-select: none;
}

.slider-nav:hover {
  background-color: rgba(217, 119, 6, 0.85);
  transform: translateY(-50%) scale(1.08);
}

.slider-nav.prev {
  left: 10px;
}

.slider-nav.next {
  right: 10px;
}

.slider-dots {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
  z-index: 10;
}

.slider-dots .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.4);
  border: 1px solid rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.2s ease;
}

.slider-dots .dot.active {
  background-color: #fbbf24;
  transform: scale(1.2);
  box-shadow: 0 0 8px rgba(251, 191, 36, 0.6);
}

.custom-select-wrapper {
  position: relative;
}

.custom-select-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  user-select: none;
  width: 100%;
  height: 48px;
  padding: 0 16px;
  border-radius: var(--radius-md);
  border: 1px solid hsl(var(--border));
  background-color: #faf8f5;
  color: hsl(var(--text));
  font-size: 0.95rem;
  font-weight: 600;
  box-sizing: border-box;
  transition: all 0.2s ease;
}

.custom-select-trigger:hover {
  border-color: hsl(var(--accent));
  background-color: #ffffff;
}

.custom-select-trigger.is-active {
  outline: none;
  border-color: hsl(var(--accent));
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.15);
}

.arrow-icon {
  color: hsl(var(--primary));
  opacity: 0.6;
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.arrow-icon.is-open {
  transform: rotate(180deg);
  opacity: 1;
  color: hsl(var(--accent));
}

.custom-options {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background-color: #ffffff;
  border: 1px solid rgba(217, 119, 6, 0.12);
  border-radius: 18px;
  box-shadow: 0 18px 40px rgba(54, 34, 16, 0.12);
  z-index: 20;
  overflow: hidden;
  animation: slideDown 0.2s ease;
}

.custom-option {
  padding: 13px 16px;
  font-size: 0.92rem;
  font-weight: 600;
  color: hsl(var(--primary));
  cursor: pointer;
  transition: all 0.15s ease;
}

.custom-option:hover {
  background-color: hsl(var(--accent));
  color: #ffffff;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
