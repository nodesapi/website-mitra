<template>
  <div class="maintenance-container">
    <div class="maintenance-card">
      <!-- Travel Logo inside the card -->
      <div class="logo-area-maintenance" v-if="agency && agency.logo">
        <img :src="getLogoUrl(agency.logo)" :alt="agency.name" class="maintenance-logo" />
      </div>
      <div class="icon-glow" v-else>
        <Wrench :size="48" class="maintenance-icon" />
      </div>
      
      <h1 class="maintenance-title">Website Sedang Pemeliharaan</h1>
      <p class="maintenance-subtitle">
        Mohon maaf atas ketidaknyamanannya. Saat ini kami sedang melakukan pembaruan sistem untuk meningkatkan kualitas layanan website travel kami.
      </p>

      <!-- Contact Info Box -->
      <div class="contact-card" v-if="agency">
        <h3 class="contact-title">Tetap Hubungi Kami:</h3>
        <p class="agency-name">{{ agency.name }}</p>
        
        <div class="contact-details">
          <div class="contact-item" v-if="agency.phone">
            <Phone :size="16" class="contact-icon" />
            <span>{{ agency.phone }}</span>
          </div>
          <div class="contact-item" v-if="agency.email">
            <Mail :size="16" class="contact-icon" />
            <span>{{ agency.email }}</span>
          </div>
        </div>

        <a :href="waLink" target="_blank" class="btn btn-primary wa-btn">
          <MessageCircle :size="18" /> Hubungi via WhatsApp
        </a>
      </div>

      <div class="powered-by">
        Powered by <a :href="safartrustUrl" target="_blank">SafarTrust</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { Wrench, Phone, Mail, MessageCircle } from 'lucide-vue-next';
import { getAssetUrl, SAFARTRUST_URL } from '../lib/api';

const props = defineProps({
  agency: {
    type: Object,
    default: null,
  },
});

const safartrustUrl = SAFARTRUST_URL;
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
    `Halo CS ${props.agency.name}, saya ingin bertanya mengenai paket perjalanan yang sedang berlangsung.`
  )}`;
});
</script>

<style scoped>
.maintenance-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at top right, #fcfbfa, #faf5eb);
  padding: 24px;
  box-sizing: border-box;
  font-family: var(--font-sans);
}

.maintenance-card {
  max-width: 550px;
  width: 100%;
  text-align: center;
  background-color: #ffffff;
  padding: 48px 40px;
  border-radius: var(--radius-lg);
  border: 1px solid hsl(var(--border));
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.logo-area-maintenance {
  margin-bottom: 32px;
  display: flex;
  justify-content: center;
}

.maintenance-logo {
  height: 64px;
  width: auto;
  max-width: 220px;
  object-fit: contain;
}

.icon-glow {
  width: 96px;
  height: 96px;
  background-color: rgba(217, 119, 6, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 28px;
  animation: pulse 2s infinite ease-in-out;
}

.maintenance-icon {
  color: hsl(var(--accent));
}

.maintenance-title {
  font-family: var(--font-heading);
  font-size: 2rem;
  font-weight: 850;
  color: hsl(var(--primary));
  margin-bottom: 16px;
  letter-spacing: -0.02em;
}

.maintenance-subtitle {
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--text-muted);
  margin-bottom: 32px;
}

.contact-card {
  background-color: #fcfbfa;
  border: 1px solid hsl(var(--border));
  border-radius: var(--radius-md);
  padding: 24px;
  margin-bottom: 32px;
}

.contact-title {
  font-size: 0.85rem;
  text-transform: uppercase;
  color: hsl(var(--accent));
  font-weight: 800;
  letter-spacing: 0.05em;
  margin-bottom: 8px;
}

.agency-name {
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: 850;
  color: hsl(var(--primary));
  margin-bottom: 16px;
}

.contact-details {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
  margin-bottom: 20px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--text-muted);
}

.contact-icon {
  color: hsl(var(--primary));
}

.wa-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 12px 24px;
  font-weight: 700;
}

.powered-by {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.powered-by a {
  color: hsl(var(--accent));
  font-weight: 700;
}

@keyframes pulse {
  0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(217, 119, 6, 0.2); }
  70% { transform: scale(1.05); box-shadow: 0 0 0 15px rgba(217, 119, 6, 0); }
  100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(217, 119, 6, 0); }
}
</style>
