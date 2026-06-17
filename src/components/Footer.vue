<template>
  <footer class="footer-wrapper">
    <div class="container footer-grid">
      <div class="footer-brand">
        <div class="logo-area">
          <img :src="getLogoUrl(agency ? (agency.websiteFavicon || agency.logo) : '')" :alt="agency ? agency.name : 'Logo'" class="agency-logo" />
          <span class="agency-title">{{ agency ? agency.name : 'Mitra Travel' }}</span>
        </div>
        <p class="brand-desc">
          Mitra perjalanan ibadah Umroh dan Haji resmi terpercaya, memberikan pelayanan terbaik dan bimbingan ibadah yang sesuai sunnah.
        </p>
        <div class="legal-badge" v-if="agency && agency.licenseNumber">
          <div class="badge-icon"><ShieldCheck :size="18" /></div>
          <div>
            <p class="badge-lbl">{{ agency.licenseType }} Resmi Aktif</p>
            <p class="badge-val">{{ agency.licenseNumber }}</p>
          </div>
        </div>
      </div>

      <div class="footer-links">
        <h4 class="footer-title">Navigasi</h4>
        <ul class="links-list">
          <li><router-link to="/">Beranda</router-link></li>
          <li><router-link to="/paket">Paket Perjalanan</router-link></li>
          <li><router-link to="/kontak">Hubungi Kami</router-link></li>
        </ul>
      </div>

      <div class="footer-contact">
        <h4 class="footer-title">Kontak &amp; Alamat</h4>
        <p class="contact-item" v-if="agency && agency.address">
          <MapPin :size="16" class="contact-icon" /> {{ agency.address }}, {{ agency.city }}, {{ agency.province }}
        </p>
        <p class="contact-item" v-if="agency && agency.phone">
          <Phone :size="16" class="contact-icon" /> {{ agency.phone }}
        </p>
        <p class="contact-item" v-if="agency && agency.email">
          <Mail :size="16" class="contact-icon" /> {{ agency.email }}
        </p>
      </div>

      <!-- SafarTrust Verified Widget Embed Demo -->
      <div class="footer-widget" v-if="agency">
        <h4 class="footer-title">Verified Reviews</h4>
        <a :href="`${safartrustUrl}/travels/${agency.slug}`" target="_blank" class="trust-badge-link">
          <img 
            :src="`${apiUrl}/travels/${agency.slug}/badge.svg?theme=${widgetTheme}`" 
            :alt="`SafarTrust Reviews - ${agency.name}`" 
            width="300" 
            height="130" 
            style="border:none;" 
          />
        </a>
      </div>
    </div>
    <!-- Certification Logos Strip -->
    <div class="cert-strip" v-if="agency">
      <p class="cert-label">Terdaftar &amp; Tersertifikasi</p>
      <div class="cert-logos">
        <div class="cert-card" title="Terdaftar di Siskopatuh Kemenag RI"><img src="/upload/kemenag-siskopatuh.png" alt="Kemenag Siskopatuh" /></div>
        <div class="cert-card" v-if="agency.isHimpuhMember" title="Anggota HIMPUH"><img src="/upload/himpuh-logo.png" alt="HIMPUH" /></div>
        <div class="cert-card" v-if="agency.isAmphuriMember" title="Anggota AMPHURI"><img src="/upload/amphuri.png" alt="AMPHURI" /></div>
        <div class="cert-card" title="IATA Registered"><img src="/upload/iata.png" alt="IATA" /></div>
        <div class="cert-card" title="Anggota ASITA"><img src="/upload/asita.png" alt="ASITA" /></div>
        <div class="cert-card" title="Terakreditasi KAN"><img src="/upload/kan-logo.png" alt="KAN" /></div>
        <div class="cert-card" title="5 Pasti Umroh SafarTrust"><img src="/upload/5-pasti-umroh-safartrust.png" alt="5 Pasti Umroh SafarTrust" /></div>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container bottom-container">
        <p>&copy; {{ new Date().getFullYear() }} {{ agency ? agency.name : 'Mitra Travel' }}. All rights reserved.</p>
        <p class="powered-by">Powered by <a :href="safartrustUrl" target="_blank">SafarTrust</a></p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ShieldCheck, MapPin, Phone, Mail } from 'lucide-vue-next';
import { getAssetUrl, API_URL, SAFARTRUST_URL, WIDGET_THEME } from '../lib/api';

defineProps({
  agency: {
    type: Object,
    default: null,
  },
});

const safartrustUrl = SAFARTRUST_URL;
const apiUrl = API_URL;
const widgetTheme = WIDGET_THEME;

const getLogoUrl = (path) => {
  if (!path) return '/favicon.svg';
  return getAssetUrl(path);
};
</script>

<style scoped>
.footer-wrapper {
  background-color: hsl(var(--primary));
  color: rgba(255, 255, 255, 0.75);
  padding-top: 60px;
  border-top: 5px solid hsl(var(--accent));
  margin-top: auto;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  padding-bottom: 40px;
}

@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 2fr 1fr 1fr 2fr;
  }
}

.footer-brand .logo-area {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.agency-logo {
  height: 40px;
  width: 40px;
  object-fit: cover;
  border-radius: var(--radius-sm);
  background-color: #ffffff;
}

.agency-title {
  color: #ffffff;
  font-size: 1.3rem;
  font-weight: 800;
}

.brand-desc {
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 20px;
}

.legal-badge {
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: rgba(255, 255, 255, 0.05);
  padding: 10px 14px;
  border-radius: var(--radius-md);
  border: 1px solid rgba(255, 255, 255, 0.1);
  width: fit-content;
}

.badge-icon {
  font-size: 1.25rem;
}

.badge-lbl {
  font-size: 0.65rem;
  color: rgba(255, 255, 255, 0.4);
  text-transform: uppercase;
  font-weight: 700;
}

.badge-val {
  font-size: 0.85rem;
  font-weight: 700;
  color: #ffffff;
}

.footer-title {
  color: #ffffff;
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 18px;
  position: relative;
  padding-bottom: 8px;
}

.footer-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 30px;
  height: 2px;
  background-color: hsl(var(--accent));
}

.links-list {
  list-style: none;
}

.links-list li {
  margin-bottom: 10px;
}

.links-list a {
  font-size: 0.9rem;
}

.links-list a:hover {
  color: hsl(var(--accent));
  padding-left: 4px;
}

.contact-item {
  font-size: 0.9rem;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.contact-icon {
  color: hsl(var(--accent));
  flex-shrink: 0;
}

/* Trust Widget */
.trust-widget-card {
  background-color: #ffffff;
  color: hsl(var(--text));
  border-radius: var(--radius-md);
  padding: 16px;
  border: 1px solid hsl(var(--border));
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  transition: all 0.2s ease;
}

.trust-widget-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 18px rgba(0,0,0,0.25);
}

.widget-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #f1f5f9;
  padding-bottom: 8px;
  margin-bottom: 8px;
}

.widget-logo {
  font-family: var(--font-heading);
  font-size: 1rem;
  color: #042c24;
}

.widget-logo b {
  color: #f59e0b;
}

.widget-status {
  font-size: 0.65rem;
  background-color: #ecfdf5;
  color: #059669;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
}

.rating-stars {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.stars-val {
  color: #f59e0b;
  font-size: 0.9rem;
}

.rating-num {
  font-weight: 700;
  font-size: 0.85rem;
}

.widget-text {
  font-size: 0.75rem;
  color: var(--text-muted);
}

/* Certification Strip */
.cert-strip {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 28px 0;
  text-align: center;
}

.cert-label {
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: rgba(255, 255, 255, 0.3);
  margin-bottom: 16px;
}

.cert-logos {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 28px 40px;
}

.cert-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 8px 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  box-shadow: 0 2px 10px rgba(0,0,0,0.3);
}

.cert-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.4);
}

.cert-card img {
  height: 60px;
  width: auto;
  max-width: 150px;
  object-fit: contain;
  display: block;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 20px 0;
  font-size: 0.8rem;
  background-color: rgba(0, 0, 0, 0.1);
}

.bottom-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  text-align: center;
}

@media (min-width: 768px) {
  .bottom-container {
    flex-direction: row;
    justify-content: space-between;
    text-align: left;
  }
}

.powered-by a {
  color: hsl(var(--accent));
  font-weight: 700;
}
</style>
