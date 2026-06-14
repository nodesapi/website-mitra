<template>
  <div class="app-container" v-if="!loading">
    <template v-if="isMaintenance">
      <Maintenance :agency="agency" />
    </template>
    <template v-else>
      <Navbar :agency="agency" />
      <main class="main-content">
        <router-view :agency="agency" />
      </main>
      <Footer :agency="agency" />
    </template>
  </div>
  <div v-else class="app-loader">
    <div class="spinner"></div>
    <p>Menyiapkan website travel...</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { api, getAssetUrl } from './lib/api';
import Navbar from './components/Navbar.vue';
import Footer from './components/Footer.vue';
import Maintenance from './views/Maintenance.vue';

const agency = ref(null);
const loading = ref(true);
const isMaintenance = ref(false);

const hexToHsl = (hex) => {
  if (!hex || !hex.startsWith('#')) return null;
  let r = 0, g = 0, b = 0;
  if (hex.length === 4) {
    r = parseInt(hex[1] + hex[1], 16);
    g = parseInt(hex[2] + hex[2], 16);
    b = parseInt(hex[3] + hex[3], 16);
  } else if (hex.length === 7) {
    r = parseInt(hex.substring(1, 3), 16);
    g = parseInt(hex.substring(3, 5), 16);
    b = parseInt(hex.substring(5, 7), 16);
  }
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
};

const fetchAgencyProfile = async () => {
  try {
    const res = await api.get('/travels/my-website/profile');
    if (res.data && res.data.data) {
      agency.value = res.data.data;
      
      const getLogoUrl = getAssetUrl;

      // Check if website is suspended / non-active
      if (agency.value.isWebsiteActive === false) {
        isMaintenance.value = true;
        document.title = (agency.value.name || 'Travel') + ' | Maintenance';
      } else {
        document.title = agency.value.websiteTitle || (agency.value.name + ' | Website Resmi Terintegrasi');
      }
      
      // Update favicon dynamically
      const faviconUrl = agency.value.websiteFavicon || agency.value.logo;
      if (faviconUrl) {
        let link = document.querySelector("link[rel~='icon']");
        if (!link) {
          link = document.createElement('link');
          link.rel = 'icon';
          document.head.appendChild(link);
        }
        link.removeAttribute('type');
        link.href = getLogoUrl(faviconUrl);
      }

      // Update GSC Verification dynamic meta tag
      if (agency.value.googleSiteVerification) {
        let meta = document.querySelector("meta[name='google-site-verification']");
        if (!meta) {
          meta = document.createElement('meta');
          meta.name = 'google-site-verification';
          document.head.appendChild(meta);
        }
        const rawCode = agency.value.googleSiteVerification;
        const match = rawCode.match(/content="([^"]+)"/) || [null, rawCode];
        meta.content = match[1];
      }

      // Update custom HSL color variables dynamically
      if (agency.value.primaryColor) {
        const primaryHsl = hexToHsl(agency.value.primaryColor);
        if (primaryHsl) {
          document.documentElement.style.setProperty('--primary', primaryHsl);
        }
      }
      if (agency.value.accentColor) {
        const accentHsl = hexToHsl(agency.value.accentColor);
        if (accentHsl) {
          document.documentElement.style.setProperty('--accent', accentHsl);
        }
      }
    }
  } catch (err) {
    console.error('Gagal memuat profil travel:', err);
    isMaintenance.value = true;
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchAgencyProfile();
});
</script>

<style>
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex-grow: 1;
}

.app-loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: #f8fafc;
  color: #64748b;
  font-weight: 600;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 5px solid rgba(4, 44, 36, 0.1);
  border-top-color: #042c24;
  border-radius: 50%;
  animation: spin 1s infinite linear;
  margin-bottom: 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
