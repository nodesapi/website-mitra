<template>
  <div class="notfound-container">
    <div class="notfound-card">
      <div class="icon-glow">
        <Compass :size="48" class="notfound-icon" />
      </div>

      <div class="err-code">404</div>
      <h1 class="notfound-title">Halaman Tidak Ditemukan</h1>
      <p class="notfound-subtitle">
        Maaf, halaman yang Anda cari tidak dapat ditemukan, telah dihapus, atau sedang dipindahkan sementara waktu.
      </p>

      <router-link to="/" class="btn btn-primary home-btn">
        <Home :size="18" /> Kembali ke Beranda
      </router-link>

      <div class="powered-by" v-if="agency">
        {{ agency.name }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { Compass, Home } from 'lucide-vue-next';

defineProps({
  agency: {
    type: Object,
    default: null,
  },
});
</script>

<style scoped>
.notfound-container {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 24px;
  box-sizing: border-box;
  font-family: var(--font-sans);
}

.notfound-card {
  max-width: 500px;
  width: 100%;
  text-align: center;
  background-color: #ffffff;
  padding: 48px 40px;
  border-radius: var(--radius-lg);
  border: 1px solid hsl(var(--border));
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.icon-glow {
  width: 96px;
  height: 96px;
  background-color: rgba(4, 44, 36, 0.08);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
}

.notfound-icon {
  color: hsl(var(--primary));
  animation: rotateCompass 6s infinite linear;
}

.err-code {
  font-size: 5rem;
  font-weight: 900;
  line-height: 1;
  color: hsl(var(--accent));
  margin-bottom: 12px;
  letter-spacing: -0.05em;
}

.notfound-title {
  font-family: var(--font-heading);
  font-size: 1.75rem;
  font-weight: 850;
  color: hsl(var(--primary));
  margin-bottom: 16px;
  letter-spacing: -0.02em;
}

.notfound-subtitle {
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--text-muted);
  margin-bottom: 32px;
}

.home-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 12px 24px;
  font-weight: 700;
  margin-bottom: 24px;
}

.powered-by {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 600;
}

@keyframes rotateCompass {
  0% { transform: rotate(0deg); }
  50% { transform: rotate(180deg); }
  100% { transform: rotate(360deg); }
}
</style>
