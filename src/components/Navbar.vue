<template>
  <header class="navbar-wrapper" :class="{ 'is-scrolled': isScrolled || !isHomePage, 'is-subpage': !isHomePage }">
    <div class="container navbar-container">
      <router-link to="/" class="logo-area">
        <template v-if="agency && agency.logo">
          <img :src="getLogoUrl(agency.logo)" :alt="agency.name" class="agency-logo" />
        </template>
        <template v-else>
          <div class="logo-fallback">
            <span>{{ agency ? agency.name.substring(0, 2) : 'TR' }}</span>
          </div>
          <div class="logo-text">
            <span class="agency-title">{{ agency ? agency.name : 'Mitra Travel' }}</span>
            <span class="agency-subtitle" v-if="agency && agency.isWebsiteVerified">Official Partner</span>
          </div>
        </template>
      </router-link>

      <nav class="nav-menu" :class="{ 'is-active': mobileMenuOpen }">
        <router-link to="/" class="nav-item" @click="mobileMenuOpen = false">
          <Home :size="16" class="nav-icon" /> <span>Beranda</span>
        </router-link>
        <router-link to="/paket" class="nav-item" @click="mobileMenuOpen = false">
          <Compass :size="16" class="nav-icon" /> <span>Paket Perjalanan</span>
        </router-link>
        <router-link to="/galeri" class="nav-item" @click="mobileMenuOpen = false">
          <Image :size="16" class="nav-icon" /> <span>Galeri Foto</span>
        </router-link>
        <router-link to="/blog" class="nav-item" @click="mobileMenuOpen = false">
          <BookOpen :size="16" class="nav-icon" /> <span>Artikel & Edukasi</span>
        </router-link>

        <a :href="waLink" target="_blank" class="btn btn-primary nav-cta" @click="mobileMenuOpen = false">
          <MessageCircle :size="16" class="nav-icon-cta" /> Tanya CS (WhatsApp)
        </a>
      </nav>

      <button class="mobile-toggle" @click="mobileMenuOpen = !mobileMenuOpen" aria-label="Toggle menu">
        <span class="bar" :class="{ 'open': mobileMenuOpen }"></span>
        <span class="bar" :class="{ 'open': mobileMenuOpen }"></span>
        <span class="bar" :class="{ 'open': mobileMenuOpen }"></span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { Home, Compass, Image, PhoneCall, MessageCircle, BookOpen } from 'lucide-vue-next';

const props = defineProps({
  agency: {
    type: Object,
    default: null,
  },
});

const route = useRoute();
const isHomePage = computed(() => route.path === '/');

const mobileMenuOpen = ref(false);
const isScrolled = ref(false);

const handleScroll = () => {
  if (typeof window !== 'undefined') {
    isScrolled.value = window.scrollY > 40;
  }
};

import { onMounted, onUnmounted } from 'vue';
import { getAssetUrl } from '../lib/api';

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

const getLogoUrl = getAssetUrl;

const waLink = computed(() => {
  if (!props.agency || !props.agency.phone) return 'https://wa.me/';
  const cleanPhone = props.agency.phone.replace(/[^0-9]/g, '');
  let formatted = cleanPhone;
  if (cleanPhone.startsWith('0')) {
    formatted = '62' + cleanPhone.substring(1);
  } else if (!cleanPhone.startsWith('62') && cleanPhone.length > 0) {
    formatted = '62' + cleanPhone;
  }
  return `https://api.whatsapp.com/send?phone=${formatted}&text=${encodeURIComponent(
    `Halo CS ${props.agency.name}, saya ingin bertanya mengenai paket umroh & haji yang tersedia.`
  )}`;
});
</script>

<style scoped>
.navbar-wrapper {
  background-color: transparent;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
  position: fixed;
  width: 100%;
  top: 0;
  left: 0;
  z-index: 1000;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.navbar-wrapper.is-scrolled {
  background-color: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid hsl(var(--border));
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.navbar-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 96px;
  transition: height 0.3s ease;
}

.navbar-wrapper.is-scrolled .navbar-container {
  height: 72px;
}

.logo-area {
  display: flex;
  align-items: center;
  gap: 12px;
}

.agency-logo {
  height: 90px;
  width: auto;
  max-width: 300px;
  object-fit: contain;
  transition: height 0.3s ease;
}

.navbar-wrapper.is-scrolled .agency-logo {
  height: 64px;
}

.logo-fallback {
  height: 48px;
  width: 48px;
  background-color: hsl(var(--primary));
  color: hsl(var(--accent));
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  border-radius: var(--radius-md);
  font-size: 1.2rem;
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.agency-title {
  font-family: var(--font-heading);
  font-weight: 850;
  font-size: 1.15rem;
  color: #ffffff;
  line-height: 1.1;
  transition: color 0.3s ease;
}

.navbar-wrapper.is-scrolled .agency-title {
  color: hsl(var(--primary));
}

.agency-subtitle {
  font-size: 0.7rem;
  color: #10b981;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 28px;
}

.nav-item {
  font-family: var(--font-sans);
  font-weight: 700;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.85);
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav-icon {
  opacity: 0.7;
  transition: all 0.3s ease;
}

.nav-item:hover,
.nav-item.router-link-active {
  color: #ffffff;
}

.nav-item:hover .nav-icon,
.nav-item.router-link-active .nav-icon {
  opacity: 1;
  color: hsl(var(--accent));
}

.navbar-wrapper.is-scrolled .nav-item {
  color: hsl(var(--text-muted));
}

.navbar-wrapper.is-scrolled .nav-item:hover,
.navbar-wrapper.is-scrolled .router-link-active {
  color: hsl(var(--primary));
}

.navbar-wrapper.is-scrolled .nav-item:hover .nav-icon,
.navbar-wrapper.is-scrolled .nav-item.router-link-active .nav-icon {
  opacity: 1;
  color: hsl(var(--accent));
}

.nav-cta {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 22px;
  font-size: 0.85rem;
  font-weight: 700;
  border-radius: var(--radius-full);
}

.nav-icon-cta {
  transition: transform 0.3s ease;
}

.nav-cta:hover .nav-icon-cta {
  transform: scale(1.15) rotate(-5deg);
}

/* Mobile Toggle */
.mobile-toggle {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 24px;
  height: 18px;
  background: transparent;
  border: none;
  cursor: pointer;
  z-index: 110;
}

.mobile-toggle .bar {
  width: 100%;
  height: 2.5px;
  background-color: #ffffff;
  transition: all 0.3s ease;
}

.navbar-wrapper.is-scrolled .mobile-toggle .bar {
  background-color: hsl(var(--primary));
}

@media (max-width: 768px) {
  .mobile-toggle {
    display: flex;
  }

  .nav-menu {
    position: fixed;
    top: 80px;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ffffff;
    flex-direction: column;
    padding: 40px 24px;
    gap: 24px;
    transform: translateY(-100%);
    opacity: 0;
    pointer-events: none;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .nav-menu.is-active {
    transform: translateY(0);
    opacity: 1;
    pointer-events: auto;
  }

  .nav-item {
    font-size: 1.2rem;
    width: 100%;
    text-align: center;
  }

  .nav-cta {
    width: 100%;
    margin-top: 12px;
  }

  /* Hamburger anims */
  .mobile-toggle .bar.open:nth-child(1) {
    transform: translateY(8px) rotate(45deg);
  }
  .mobile-toggle .bar.open:nth-child(2) {
    opacity: 0;
  }
  .mobile-toggle .bar.open:nth-child(3) {
    transform: translateY(-8px) rotate(-45deg);
  }
}
</style>
