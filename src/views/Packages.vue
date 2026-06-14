<template>
  <div class="packages-view">
    <!-- Header Banner -->
    <section class="hero-pattern page-header">
      <div class="container header-container">
        <h1>Paket Perjalanan Terbaik</h1>
        <p>Pilih paket Umroh dan Haji resmi terbaik yang sesuai dengan kebutuhan Anda dan keluarga.</p>
      </div>
    </section>

    <!-- Content & Filters -->
    <section class="packages-list-section">
      <div class="container">
        <!-- Horizontal Filters Bar -->
        <div class="filters-horizontal card">
          <div class="filters-row">
            <div class="filter-col search-col">
              <label>Cari Paket</label>
              <div class="search-input-wrapper">
                <Search :size="16" class="search-input-icon" />
                <input type="text" v-model="filters.search" placeholder="Cari nama paket..." class="form-control-with-icon" />
              </div>
            </div>

            <div class="filter-col dropdown-col">
              <label>Jenis Perjalanan</label>
              <div class="custom-select-wrapper">
                <div class="custom-select-trigger" @click.stop="isTypeDropdownOpen = !isTypeDropdownOpen; isCityDropdownOpen = false">
                  <span>{{ selectedTypeLabel }}</span>
                  <ChevronDown :size="16" class="arrow-icon" :class="{ 'is-open': isTypeDropdownOpen }" />
                </div>
                <div class="custom-options" v-show="isTypeDropdownOpen">
                  <div class="custom-option" @click="selectType('')">Semua Jenis</div>
                  <div class="custom-option" @click="selectType('UMRAH')">Umroh</div>
                  <div class="custom-option" @click="selectType('HAJI')">Haji</div>
                  <div class="custom-option" @click="selectType('HAJI_PLUS')">Haji Khusus (Plus)</div>
                </div>
              </div>
            </div>

            <div class="filter-col dropdown-col">
              <label>Kota Keberangkatan</label>
              <div class="custom-select-wrapper">
                <div class="custom-select-trigger" @click.stop="isCityDropdownOpen = !isCityDropdownOpen; isTypeDropdownOpen = false">
                  <span>{{ selectedCityLabel }}</span>
                  <ChevronDown :size="16" class="arrow-icon" :class="{ 'is-open': isCityDropdownOpen }" />
                </div>
                <div class="custom-options" v-show="isCityDropdownOpen">
                  <div class="custom-option" @click="selectCity('')">Semua Kota</div>
                  <div class="custom-option" v-for="city in departureCities" :key="city" @click="selectCity(city)">
                    {{ city }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Main List (Full Width) -->
        <div class="packages-main">
          <div v-if="loading" class="loading-state">
            <div class="spinner"></div>
            <p>Sedang memuat paket...</p>
          </div>

          <div v-else-if="filteredPackages.length === 0" class="empty-state">
            <p>Tidak ada paket perjalanan yang cocok dengan kriteria pencarian Anda.</p>
          </div>

          <div v-else class="packages-grid">
            <div v-for="pkg in filteredPackages" :key="pkg.id" class="card package-card">
              <div class="card-img-wrap">
                <img :src="pkg.flyerImage ? getAssetUrl(pkg.flyerImage) : 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=400&fit=crop'" :alt="pkg.title" class="package-img" />
                <span class="pkg-type-badge">{{ pkg.packageType === 'UMRAH' ? 'Umroh' : 'Haji' }}</span>
              </div>
              <div class="package-body">
                <h3 class="package-title">{{ pkg.title }}</h3>
                
                <div class="package-meta">
                  <span class="meta-item"><Clock :size="14" /> {{ pkg.durationDays }} Hari</span>
                  <span class="meta-item"><MapPin :size="14" /> {{ pkg.departureCity }}</span>
                </div>

                <div class="hotels-info">
                  <div class="hotel-line"><Hotel :size="13" style="display: inline-block; vertical-align: middle; margin-right: 4px; color: #d97706;" /> Makkah: {{ pkg.hotelMakkahName }} (★{{ pkg.hotelMakkahStars }})</div>
                  <div class="hotel-line"><Hotel :size="13" style="display: inline-block; vertical-align: middle; margin-right: 4px; color: #10b981;" /> Madinah: {{ pkg.hotelMadinahName }} (★{{ pkg.hotelMadinahStars }})</div>
                  <div class="hotel-line" style="margin-top: 6px; font-size: 0.75rem; color: var(--text-muted);"><Calendar :size="13" style="display: inline-block; vertical-align: middle; margin-right: 4px; color: hsl(var(--primary));" /> Keberangkatan: {{ formatDate(pkg.departureDate) }}</div>
                </div>

                <div class="package-footer">
                  <div class="footer-meta-row">
                    <div class="airline-info">
                      <Plane :size="13" class="airline-icon" /> <span class="airline-name">{{ pkg.airlineName }}</span>
                    </div>
                  </div>
                  <div class="footer-price-row">
                    <span class="price-lbl">Harga Quad</span>
                    <span class="price-val">{{ pkg.currency === 'USD' ? '$' : 'Rp' }} {{ formatNumber(pkg.priceQuad) }}</span>
                  </div>
                </div>

                <router-link :to="`/paket/${pkg.slug}`" class="btn btn-primary btn-block text-center mt-4">Lihat Detail</router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue';
import { Clock, MapPin, Calendar, Plane, Hotel, Search, ChevronDown } from 'lucide-vue-next';
import { api, getAssetUrl } from '../lib/api';

const props = defineProps({
  agency: {
    type: Object,
    default: null,
  },
});

const packages = ref([]);
const loading = ref(true);

const filters = reactive({
  search: '',
  type: '',
  city: '',
});

// Custom dropdowns state and select options
const isTypeDropdownOpen = ref(false);
const isCityDropdownOpen = ref(false);

const selectType = (val) => {
  filters.type = val;
  isTypeDropdownOpen.value = false;
};

const selectCity = (val) => {
  filters.city = val;
  isCityDropdownOpen.value = false;
};

const selectedTypeLabel = computed(() => {
  if (filters.type === 'UMRAH') return 'Umroh';
  if (filters.type === 'HAJI') return 'Haji';
  if (filters.type === 'HAJI_PLUS') return 'Haji Khusus (Plus)';
  return 'Semua Jenis';
});

const selectedCityLabel = computed(() => {
  return filters.city || 'Semua Kota';
});

const closeDropdowns = (e) => {
  if (!e.target.closest('.custom-select-wrapper')) {
    isTypeDropdownOpen.value = false;
    isCityDropdownOpen.value = false;
  }
};

const fetchPackages = async () => {
  try {
    const res = await api.get('/travels/my-website/packages');
    if (res.data && res.data.data) {
      packages.value = res.data.data;
    }
  } catch (err) {
    console.error('Gagal mengambil data paket:', err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  if (props.agency) {
    fetchPackages();
  }
  window.addEventListener('click', closeDropdowns);
});

onUnmounted(() => {
  window.removeEventListener('click', closeDropdowns);
});

// Cities listing
const departureCities = computed(() => {
  const cities = packages.value.map((p) => p.departureCity);
  return [...new Set(cities)];
});

// Filter logic
const filteredPackages = computed(() => {
  return packages.value.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                        p.description.toLowerCase().includes(filters.search.toLowerCase());
    const matchType = !filters.type || p.packageType === filters.type;
    const matchCity = !filters.city || p.departureCity === filters.city;
    return matchSearch && matchType && matchCity;
  });
});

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

.packages-list-section {
  padding: 50px 0;
}

.filters-horizontal {
  padding: 24px;
  margin-bottom: 30px;
  background-color: #ffffff;
  border-radius: var(--radius-lg);
  border: 1px solid hsl(var(--border));
  box-shadow: var(--shadow-sm);
  overflow: visible !important;
  position: relative;
  z-index: 100;
}

.filters-row {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}

@media (min-width: 768px) {
  .filters-row {
    flex-direction: row;
    align-items: stretch;
  }
}

.filter-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.filter-col.search-col {
  flex: 2;
}

.filter-col.dropdown-col {
  flex: 1;
}

.filter-col label {
  display: block;
  font-size: 0.82rem;
  font-weight: 700;
  color: hsl(var(--primary));
}

/* Custom dropdown and search styles */
.search-input-wrapper {
  position: relative;
  width: 100%;
}

.search-input-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: hsl(var(--primary));
  opacity: 0.6;
  pointer-events: none;
}

.form-control-with-icon {
  width: 100%;
  height: 48px;
  padding: 0 16px 0 44px;
  background-color: #fcfbfa;
  border: 1px solid hsl(var(--border));
  border-radius: var(--radius-md);
  font-size: 0.95rem;
  font-weight: 600;
  color: hsl(var(--primary));
  font-family: inherit;
  transition: all 0.25s ease;
  box-sizing: border-box;
}

.form-control-with-icon:focus {
  outline: none;
  border-color: hsl(var(--accent));
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.1);
}

.custom-select-wrapper {
  position: relative;
  width: 100%;
}

.custom-select-trigger {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
  height: 48px;
  background-color: #fcfbfa;
  border: 1px solid hsl(var(--border));
  border-radius: var(--radius-md);
  font-size: 0.95rem;
  font-weight: 600;
  color: hsl(var(--primary));
  cursor: pointer;
  transition: all 0.25s ease;
  user-select: none;
  box-sizing: border-box;
}

.custom-select-trigger:hover {
  border-color: hsl(var(--primary));
  background-color: #ffffff;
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
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  background-color: #ffffff;
  border: 1px solid hsl(var(--border));
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  z-index: 999;
  max-height: 250px;
  overflow-y: auto;
  animation: slideDown 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.custom-option {
  padding: 12px 16px;
  font-size: 0.9rem;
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

.packages-main {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.packages-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 30px;
}

@media (min-width: 768px) {
  .packages-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 992px) {
  .packages-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.package-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.card-img-wrap {
  position: relative;
  width: 100%;
  height: auto;
  overflow: hidden;
}

.package-img {
  width: 100%;
  height: auto;
  display: block;
  transition: all 0.5s ease;
}

.package-card:hover .package-img {
  transform: scale(1.08);
}

.pkg-type-badge {
  position: absolute;
  top: 16px;
  left: 16px;
  background-color: hsl(var(--accent));
  color: #ffffff;
  font-weight: 800;
  padding: 4px 12px;
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  text-transform: uppercase;
}

.package-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.package-title {
  font-size: 1.25rem;
  margin-bottom: 12px;
  font-weight: 850;
  color: hsl(var(--primary));
  line-height: 1.4;
}

.package-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-weight: 600;
}

.hotels-info {
  background-color: #faf8f5;
  padding: 12px;
  border-radius: var(--radius-md);
  margin-bottom: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  border: 1px dashed hsl(var(--border));
}

.hotel-line {
  margin-bottom: 6px;
}

.hotel-line:last-child {
  margin-bottom: 0;
}

.package-footer {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: auto;
  border-top: 1px solid hsl(var(--border));
  padding-top: 16px;
}

.footer-meta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.footer-price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.airline-info {
  font-weight: 600;
  font-size: 0.85rem;
  color: hsl(var(--text-muted));
  display: flex;
  align-items: center;
  gap: 6px;
}

.airline-icon {
  color: hsl(var(--accent));
}

.price-box {
  display: flex;
  flex-direction: column;
  text-align: right;
}

.price-lbl {
  font-size: 0.75rem;
  color: var(--text-muted);
  font-weight: 600;
}

.price-val {
  font-weight: 800;
  font-size: 1.25rem;
  color: #78350f;
}

/* Loading, empty state & spinner styles share global class but redefined for safety */
.loading-state, .empty-state {
  text-align: center;
  padding: 60px 0;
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
  margin: 0 auto 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
