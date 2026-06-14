<template>
  <div class="contact-view">
    <section class="hero-pattern page-header">
      <div class="container header-container">
        <h1>Hubungi Kami</h1>
        <p>Silakan hubungi kami untuk konsultasi program, pertanyaan keberangkatan, atau kerja sama layanan perjalanan ibadah.</p>
      </div>
    </section>

    <section class="contact-section">
      <div class="container">
        <div class="contact-intro-card" v-if="agency">
          <p class="section-kicker">Konsultasi Resmi</p>
          <h2>Tim kami siap membantu Anda dengan jawaban yang jelas dan cepat.</h2>
          <p>
            Hubungi kami melalui WhatsApp, telepon, atau email resmi untuk informasi paket Umroh, Haji, dan kebutuhan keberangkatan jamaah.
          </p>
        </div>

        <div class="contact-layout">
          <aside class="contact-sidebar" v-if="agency">
            <div class="sidebar-card quick-contact-card">
              <div class="contact-strip" v-if="agency.phone">
                <span class="strip-icon"><Phone :size="18" /></span>
                <div class="strip-content">
                  <span class="strip-label">WhatsApp / Telepon</span>
                  <a :href="waLink" target="_blank" class="strip-value">{{ agency.phone }}</a>
                </div>
              </div>

              <div class="contact-strip" v-if="agency.email">
                <span class="strip-icon"><Mail :size="18" /></span>
                <div class="strip-content">
                  <span class="strip-label">Email Resmi</span>
                  <a :href="`mailto:${agency.email}`" class="strip-value">{{ agency.email }}</a>
                </div>
              </div>

              <div class="contact-strip" v-if="agency.website">
                <span class="strip-icon"><Globe :size="18" /></span>
                <div class="strip-content">
                  <span class="strip-label">Website Resmi</span>
                  <a :href="agency.website" target="_blank" class="strip-value">{{ agency.website }}</a>
                </div>
              </div>
            </div>

            <div class="sidebar-card office-card">
              <p class="section-kicker">Informasi Kantor</p>
              <h3>Kontak & Lokasi Resmi</h3>

              <div class="office-list">
                <div class="office-item">
                  <span class="office-icon"><MapPin :size="18" /></span>
                  <div>
                    <span class="office-label">Kantor Pusat</span>
                    <p class="office-value">{{ agency.address || '-' }}, {{ agency.city || '-' }}, {{ agency.province || '-' }}</p>
                  </div>
                </div>

                <div class="office-item" v-if="agency.phone">
                  <span class="office-icon"><Phone :size="18" /></span>
                  <div>
                    <span class="office-label">Telepon</span>
                    <p class="office-value">{{ agency.phone }}</p>
                  </div>
                </div>

                <div class="office-item" v-if="agency.email">
                  <span class="office-icon"><Mail :size="18" /></span>
                  <div>
                    <span class="office-label">Email</span>
                    <p class="office-value">{{ agency.email }}</p>
                  </div>
                </div>
              </div>

              <div class="office-footer">
                <MapPin :size="16" class="office-footer-icon" />
                <span>{{ agency.city || 'Lokasi Kantor' }}, {{ agency.province || 'Indonesia' }}</span>
              </div>
            </div>
          </aside>

          <div class="contact-form-card card">
            <div class="form-header">
              <p class="section-kicker">Form Konsultasi</p>
              <h2>Kirim Pesan</h2>
              <p class="form-desc">Isi formulir di bawah ini dan tim kami akan menghubungi Anda melalui WhatsApp atau email resmi.</p>
            </div>

            <div v-if="submitted" class="success-message">
              <div class="success-icon"><Send :size="48" class="success-send-icon" /></div>
              <h4>Pesan Terkirim</h4>
              <p>Terima kasih, tim kami akan segera menghubungi Anda secepat mungkin.</p>
              <button @click="submitted = false" class="btn btn-outline">Kirim Pesan Lain</button>
            </div>

            <form v-else @submit.prevent="handleSubmit" class="contact-form">
              <div class="form-row">
                <div class="form-group">
                  <label>Nama Lengkap</label>
                  <input type="text" v-model="form.name" required placeholder="Masukkan nama lengkap Anda" class="form-control" />
                </div>

                <div class="form-group">
                  <label>Nomor WhatsApp</label>
                  <input type="tel" v-model="form.phone" required placeholder="Contoh: 08123456789" class="form-control" />
                </div>
              </div>

              <div class="form-group">
                <label>Subjek Pertanyaan</label>
                <div class="custom-select-wrapper">
                  <div class="custom-select-trigger" @click.stop="isSubjectDropdownOpen = !isSubjectDropdownOpen">
                    <span>{{ selectedSubjectLabel }}</span>
                    <ChevronDown :size="16" class="arrow-icon" :class="{ 'is-open': isSubjectDropdownOpen }" />
                  </div>
                  <div class="custom-options" v-show="isSubjectDropdownOpen">
                    <div
                      v-for="option in subjectOptions"
                      :key="option"
                      class="custom-option"
                      @click="selectSubject(option)"
                    >
                      {{ option }}
                    </div>
                  </div>
                </div>
              </div>

              <div class="form-group">
                <label>Isi Pesan</label>
                <textarea
                  v-model="form.message"
                  required
                  rows="6"
                  class="form-control textarea-control"
                  placeholder="Tuliskan kebutuhan, pertanyaan, atau pesan Anda di sini..."
                ></textarea>
              </div>

              <div class="form-footer">
                <p class="form-note">Pesan Anda akan diterima oleh tim resmi travel dan diproses secepat mungkin.</p>
                <button type="submit" class="btn btn-primary submit-btn" :disabled="loading">
                  {{ loading ? 'Mengirim...' : 'Kirim Pesan' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue';
import { MapPin, Phone, Mail, Globe, Send, ChevronDown } from 'lucide-vue-next';

const props = defineProps({
  agency: {
    type: Object,
    default: null,
  },
});

const subjectOptions = [
  'Tanya Paket Umroh',
  'Tanya Paket Haji',
  'Kemitraan/Keagenan',
  'Keluhan & Masukan',
];

const form = reactive({
  name: '',
  phone: '',
  subject: subjectOptions[0],
  message: '',
});

const loading = ref(false);
const submitted = ref(false);
const isSubjectDropdownOpen = ref(false);

const selectedSubjectLabel = computed(() => form.subject || 'Pilih Subjek');

const waLink = computed(() => {
  if (!props.agency?.phone) return 'https://wa.me/';
  const cleanPhone = props.agency.phone.replace(/[^0-9]/g, '');
  let formatted = cleanPhone;
  if (cleanPhone.startsWith('0')) {
    formatted = `62${cleanPhone.substring(1)}`;
  } else if (!cleanPhone.startsWith('62') && cleanPhone.length > 0) {
    formatted = `62${cleanPhone}`;
  }
  return `https://api.whatsapp.com/send?phone=${formatted}&text=${encodeURIComponent(
    `Halo ${props.agency?.name || 'tim travel'}, saya ingin berkonsultasi mengenai layanan perjalanan ibadah.`
  )}`;
});

const selectSubject = (value) => {
  form.subject = value;
  isSubjectDropdownOpen.value = false;
};

const closeDropdowns = (event) => {
  if (!event.target.closest('.custom-select-wrapper')) {
    isSubjectDropdownOpen.value = false;
  }
};

const handleSubmit = () => {
  loading.value = true;
  setTimeout(() => {
    loading.value = false;
    submitted.value = true;
    form.name = '';
    form.phone = '';
    form.subject = subjectOptions[0];
    form.message = '';
  }, 1000);
};

onMounted(() => {
  window.addEventListener('click', closeDropdowns);
});

onUnmounted(() => {
  window.removeEventListener('click', closeDropdowns);
});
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
  max-width: 720px;
  margin: 0 auto;
}

.contact-section {
  padding: 56px 0 84px;
}

.contact-intro-card {
  margin-bottom: 28px;
  padding: 34px 30px;
  border-radius: 30px;
  border: 1px solid rgba(217, 119, 6, 0.12);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(255, 252, 246, 0.96));
  box-shadow: 0 22px 48px rgba(54, 34, 16, 0.08);
  text-align: center;
}

.contact-intro-card h2 {
  font-size: 1.95rem;
  line-height: 1.24;
  margin: 10px 0 14px;
  max-width: 28ch;
  margin-left: auto;
  margin-right: auto;
}

.contact-intro-card p:last-child {
  color: hsl(var(--text-muted));
  line-height: 1.85;
  font-size: 0.98rem;
  max-width: 72ch;
  margin-left: auto;
  margin-right: auto;
}

.contact-layout {
  display: grid;
  gap: 28px;
  align-items: start;
}

@media (min-width: 1100px) {
  .contact-layout {
    grid-template-columns: minmax(0, 390px) minmax(0, 1fr);
  }
}

.contact-sidebar {
  display: grid;
  gap: 20px;
}

.sidebar-card,
.contact-form-card {
  border-radius: 28px;
  border: 1px solid rgba(217, 119, 6, 0.12);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(255, 252, 246, 0.96));
  box-shadow: 0 22px 48px rgba(54, 34, 16, 0.08);
}

.sidebar-card {
  padding: 24px 22px;
}

.section-kicker {
  color: hsl(var(--accent));
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.16em;
}

.quick-contact-card {
  display: grid;
  gap: 10px;
}

.contact-strip {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid rgba(217, 119, 6, 0.1);
}

.contact-strip:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.contact-strip:first-child {
  padding-top: 0;
}

.strip-icon,
.office-icon {
  width: 42px;
  height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  background: rgba(255, 248, 236, 0.95);
  color: hsl(var(--accent));
  flex-shrink: 0;
}

.strip-content,
.office-item > div {
  min-width: 0;
}

.strip-label,
.office-label {
  display: block;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: hsl(var(--text-muted));
  margin-bottom: 6px;
}

.strip-value,
.office-value,
.office-value a {
  font-size: 1rem;
  line-height: 1.6;
  font-weight: 700;
  color: hsl(var(--primary));
  word-break: break-word;
}

.strip-value {
  color: hsl(var(--primary));
}

.office-card h3 {
  font-size: 1.45rem;
  margin: 10px 0 18px;
}

.office-list {
  display: grid;
  gap: 12px;
}

.office-item {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 14px 16px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(217, 119, 6, 0.08);
}

.office-footer {
  margin-top: 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding-top: 16px;
  border-top: 1px solid rgba(217, 119, 6, 0.1);
  color: hsl(var(--primary));
  font-size: 0.88rem;
  font-weight: 700;
}

.office-footer-icon {
  color: #dc2626;
  flex-shrink: 0;
}

.contact-form-card {
  padding: 32px;
}

.form-header {
  margin-bottom: 24px;
}

.form-header h2 {
  font-size: 1.9rem;
  margin: 10px 0 12px;
}

.form-desc {
  color: hsl(var(--text-muted));
  font-size: 0.94rem;
  line-height: 1.8;
  max-width: 56ch;
}

.contact-form {
  display: grid;
  gap: 18px;
}

.form-row {
  display: grid;
  gap: 18px;
}

@media (min-width: 640px) {
  .form-row {
    grid-template-columns: repeat(2, 1fr);
  }
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-size: 0.82rem;
  font-weight: 800;
  color: hsl(var(--primary));
}

.form-control,
.custom-select-trigger {
  width: 100%;
  height: 52px;
  padding: 0 16px;
  border-radius: 16px;
  border: 1px solid rgba(217, 119, 6, 0.14);
  background: rgba(255, 252, 247, 0.96);
  color: hsl(var(--primary));
  font-size: 0.95rem;
  font-weight: 600;
  box-sizing: border-box;
  transition: all 0.25s ease;
}

.textarea-control {
  min-height: 170px;
  padding: 14px 16px;
  resize: vertical;
}

.form-control:focus,
.textarea-control:focus {
  outline: none;
  border-color: hsl(var(--accent));
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.1);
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

.form-footer {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}

@media (min-width: 768px) {
  .form-footer {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

.form-note {
  max-width: 40ch;
  font-size: 0.82rem;
  line-height: 1.7;
  color: hsl(var(--text-muted));
}

.submit-btn {
  min-width: 180px;
}

.success-message {
  text-align: center;
  padding: 30px 0 10px;
}

.success-icon {
  margin-bottom: 12px;
}

.success-send-icon {
  color: #10b981;
}

.success-message h4 {
  font-size: 1.35rem;
  margin-bottom: 8px;
}

.success-message p {
  font-size: 0.92rem;
  color: hsl(var(--text-muted));
  line-height: 1.8;
  max-width: 42ch;
  margin: 0 auto 22px;
}

@media (max-width: 767px) {
  .contact-section {
    padding: 44px 0 72px;
  }

  .sidebar-card,
  .contact-form-card,
  .contact-intro-card {
    padding: 24px 20px;
    border-radius: 24px;
  }

  .contact-intro-card h2,
  .form-header h2 {
    font-size: 1.55rem;
    max-width: 18ch;
  }

  .office-card h3 {
    font-size: 1.4rem;
  }

  .page-header h1 {
    font-size: 2rem;
  }
}
</style>
