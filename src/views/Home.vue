<template>
  <div class="home-view">
    <!-- Hero: Centered -->
    <section class="hero-section" :style="{ backgroundImage: `url(${heroBannerUrl})` }">
      <div class="hero-overlay"></div>
      <div class="container hero-container">

        <p class="hero-agency-label" v-if="agency">{{ agency.name }}</p>

        <h1 class="hero-headline">
          Perjalanan Ibadah <span class="hero-headline-accent">Penuh Berkah</span><br/>Bersama Kami
        </h1>

        <p class="hero-desc">
          Bimbingan ibadah sesuai sunnah, akomodasi terbaik, dan legalitas resmi Kemenag RI.
        </p>

        <div class="hero-actions">
          <router-link to="/paket" class="btn btn-primary hero-btn-main">Lihat Paket Keberangkatan</router-link>
          <a :href="waLink" target="_blank" class="hero-btn-wa">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Konsultasi WhatsApp
          </a>
        </div>

        <!-- Stats row -->
        <div class="hero-stats" v-if="agency">
          <div class="hero-stat">
            <span class="hero-stat-num">{{ agency.rating || '—' }}</span>
            <span class="hero-stat-lbl">Rating</span>
          </div>
          <div class="hero-stat-sep"></div>
          <div class="hero-stat">
            <span class="hero-stat-num">{{ agency.reviewCount || '0' }}</span>
            <span class="hero-stat-lbl">Ulasan</span>
          </div>
          <div class="hero-stat-sep"></div>
          <div class="hero-stat">
            <span class="hero-stat-num">{{ packages.length || '—' }}</span>
            <span class="hero-stat-lbl">Paket</span>
          </div>
          <div class="hero-stat-sep"></div>
          <div class="hero-stat" v-if="agency.licenseNumber">
            <span class="hero-stat-num" style="font-size:0.95rem">{{ agency.licenseNumber }}</span>
            <span class="hero-stat-lbl">{{ agency.licenseType }} Resmi</span>
          </div>
        </div>

      </div>
    </section>

    <!-- Trust Stats Strip -->
    <section class="stats-strip" v-if="agency">
      <div class="container stats-container">
        <div class="stat-item">
          <span class="stat-icon"><Star :size="24" style="color: #fbbf24;" /></span>
          <div>
            <h3>{{ agency.rating || '4.8' }} / 5.0</h3>
            <p>Skor Kepuasan SafarTrust</p>
          </div>
        </div>
        <div class="stat-item">
          <span class="stat-icon"><MessageSquare :size="24" style="color: #3b82f6;" /></span>
          <div>
            <h3>{{ agency.reviewCount || '0' }} Ulasan</h3>
            <p>Dari Jamaah Terverifikasi</p>
          </div>
        </div>
        <div class="stat-item">
          <span class="stat-icon"><Award :size="24" style="color: #10b981;" /></span>
          <div>
            <h3>PPIU Resmi</h3>
            <p>{{ agency.licenseNumber || 'Terdaftar Kemenag' }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Airline Marquee Section -->
    <section class="airline-marquee-section" v-if="umrahAirlines.length > 0">
      <p class="airline-marquee-title">Maskapai Pilihan Penerbangan Umroh & Haji</p>
      <div class="marquee-track-wrap">
        <div class="marquee-track">
          <div class="marquee-list" aria-hidden="false">
            <div class="airline-chip" v-for="a in umrahAirlines" :key="'a-' + a.id">
              <img :src="a.logo_url" :alt="a.name" loading="lazy" decoding="async" />
            </div>
          </div>
          <!-- duplicate for seamless loop -->
          <div class="marquee-list" aria-hidden="true">
            <div class="airline-chip" v-for="a in umrahAirlines" :key="'b-' + a.id">
              <img :src="a.logo_url" :alt="a.name" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- USP Section -->
    <section class="usp-section">
      <div class="container">
        <div class="section-title text-center">
          <p class="section-tag">Komitmen Pelayanan</p>
          <h2>Kenapa Beribadah Bersama Kami?</h2>
        </div>

        <div class="usp-grid">
          <div class="usp-card">
            <div class="usp-icon"><ShieldCheck :size="32" /></div>
            <h3>Legalitas Terjamin</h3>
            <p>Izin resmi PPIU/PIHK aktif yang terintegrasi secara real-time dengan data Kementerian Agama Republik Indonesia.</p>
          </div>
          <div class="usp-card">
            <div class="usp-icon"><Award :size="32" /></div>
            <h3>Bimbingan Sunnah</h3>
            <p>Dibimbing langsung oleh ustadz ahlussunnah kompeten yang mendampingi tata cara ibadah sesuai tuntunan Nabi SAW.</p>
          </div>
          <div class="usp-card">
            <div class="usp-icon"><CalendarCheck :size="32" /></div>
            <h3>Pasti Berangkat</h3>
            <p>Transparansi kuota, tiket pesawat PP, visa umroh, serta kepastian tanggal booking hotel di Makkah &amp; Madinah.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Verification & Trust Score Section -->
    <section class="trust-score-section" v-if="agency && trustData">
      <div class="container">
        <div class="score-card-layout card">
          <div class="score-left">
            <div class="badge-tag">
              <span class="safartrust-mini-badge">
                <img 
                  v-if="safartrustSettings && safartrustSettings.iconUrl" 
                  :src="getAssetUrl(safartrustSettings.iconUrl)" 
                  class="safartrust-badge-img" 
                  alt="SafarTrust Logo" 
                />
                <svg v-else class="safartrust-badge-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="24" height="24" rx="6" fill="#022c22" />
                  <g transform="translate(4, 4) scale(0.6666)">
                    <path d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5zm-1.5 14.5l-3.5-3.5 1.41-1.41L10.5 13.67l5.09-5.09L17 10l-6.5 6.5z" fill="#fbbf24" />
                  </g>
                </svg>
              </span>
              <span class="rev-verified-text" style="color: inherit;">
                Verified by <span class="brand-safar" style="color: inherit;">Safar</span><span class="brand-trust">Trust</span>
              </span>
            </div>
            <h2>Skor Kredibilitas Biro</h2>
            <p class="score-subtitle">
              Sistem verifikasi otomatis SafarTrust menilai legalitas, registrasi Kemenag, keaktifan domain, dan keanggotaan asosiasi secara real-time.
            </p>
            <div class="score-chip-row">
              <span class="score-chip">Verifikasi real-time</span>
              <span class="score-chip">Audit legalitas</span>
              <span class="score-chip">Domain aktif</span>
            </div>
            
            <div class="circle-gauge-wrap">
              <div class="score-summary-row">
                <div class="relative-circle">
                  <div class="circle-halo" :style="{ background: `radial-gradient(circle, ${trustData.progressBg}24 0%, rgba(255, 255, 255, 0) 72%)` }"></div>
                  <svg class="circle-svg">
                    <circle cx="60" cy="60" r="50" class="circle-bg" stroke-width="8" />
                    <circle cx="60" cy="60" r="50" class="circle-progress" stroke-width="8" 
                            stroke-dasharray="314.16" 
                            :stroke-dashoffset="314.16 - (314.16 * trustData.score) / 100"
                            :stroke="trustData.progressBg" />
                  </svg>
                  <div class="score-text-inner">
                    <span class="score-val">{{ trustData.score }}</span>
                    <span class="score-max">/100</span>
                  </div>
                </div>
                
                <div class="status-desc">
                  <p class="status-kicker">Integrity Signal</p>
                  <div class="status-indicator">
                    <span class="status-dot animate-pulse-fast" :style="{ backgroundColor: trustData.progressBg }"></span>
                    <span class="status-lbl" :style="{ color: trustData.textColor }">{{ trustData.label }}</span>
                  </div>
                  <p class="status-p text-muted">Biro travel ini terdaftar resmi dan memiliki kepatuhan legalitas yang sangat baik.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="score-right">
            <div class="score-panel-header">
              <div>
                <p class="score-overline">Audit Transparansi</p>
                <h3>Detail Legalitas &amp; Sertifikasi</h3>
              </div>
              <span class="score-panel-seal">SafarTrust Pass</span>
            </div>
            <div class="verification-sheet">
              
              <div class="sheet-row">
                <div class="row-left">
                  <div class="row-icon green-bg"><ShieldCheck :size="16" /></div>
                  <div>
                    <h4>Izin PPIU (Umroh)</h4>
                    <p class="row-sub">{{ trustData.ppiuLicenseNumber ? 'Terdaftar & Aktif' : 'Tidak Terdaftar' }}</p>
                  </div>
                </div>
                <span class="row-badge ppiu-badge" v-if="trustData.ppiuLicenseNumber">{{ trustData.ppiuLicenseNumber }}</span>
                <span class="row-badge inactive-badge" v-else>Tidak Terdaftar</span>
              </div>
              
              <div class="sheet-row">
                <div class="row-left">
                  <div class="row-icon gold-bg"><Award :size="16" /></div>
                  <div>
                    <h4>Izin PIHK (Haji Khusus)</h4>
                    <p class="row-sub">{{ trustData.pihkLicenseNumber ? 'Terdaftar & Aktif' : 'Tidak Terdaftar' }}</p>
                  </div>
                </div>
                <span class="row-badge pihk-badge" v-if="trustData.pihkLicenseNumber">{{ trustData.pihkLicenseNumber }}</span>
                <span class="row-badge inactive-badge" v-else>Tidak Terdaftar</span>
              </div>
              
              <div class="sheet-row" v-if="trustData.legalName">
                <div class="row-left">
                  <div class="row-icon blue-bg"><Compass :size="16" /></div>
                  <div>
                    <h4>Badan Hukum Resmi (PT)</h4>
                    <p class="row-sub">Sesuai data izin Kemenag RI</p>
                  </div>
                </div>
                <span class="pt-name-badge">{{ trustData.legalName }}</span>
              </div>
              
              <div class="sheet-row">
                <div class="row-left">
                  <div class="row-icon purple-bg"><ShieldCheck :size="16" /></div>
                  <div>
                    <h4>Keanggotaan Asosiasi</h4>
                    <p class="row-sub" v-if="trustData.isHimpuhMember && trustData.isAmphuriMember">HIMPUH &amp; AMPHURI</p>
                    <p class="row-sub" v-else-if="trustData.isHimpuhMember">Anggota HIMPUH</p>
                    <p class="row-sub" v-else-if="trustData.isAmphuriMember">Anggota AMPHURI</p>
                    <p class="row-sub" v-else>Belum terdaftar asosiasi utama</p>
                  </div>
                </div>
                <span class="assoc-badge" v-if="trustData.isHimpuhMember || trustData.isAmphuriMember">
                  {{ trustData.isHimpuhMember && trustData.isAmphuriMember ? 'HIMPUH & AMPHURI' : (trustData.isHimpuhMember ? 'HIMPUH' : 'AMPHURI') }}
                </span>
                <span class="row-badge inactive-badge" v-else>Tidak Terdaftar</span>
              </div>

              <div class="sheet-row">
                <div class="row-left">
                  <div class="row-icon teal-bg"><Globe :size="16" /></div>
                  <div>
                    <h4>Domain Website Resmi</h4>
                    <p class="row-sub">Terverifikasi oleh crawler SafarTrust</p>
                  </div>
                </div>
                <span class="verified-web-badge">Verified</span>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Packages Highlight -->
    <section class="packages-section">
      <div class="container">
        <div class="section-title-row">
          <div class="packages-heading">
            <p class="section-tag">Program Ibadah Terbaik</p>
            <h2>Pilihan Paket Umroh &amp; Haji</h2>
            <p class="section-lead">
              Kurasi program dengan hotel pilihan, itinerary rapi, dan fasilitas yang disusun lebih nyaman untuk jamaah.
            </p>
          </div>
          <router-link to="/paket" class="btn btn-outline">Lihat Seluruh Program</router-link>
        </div>

        <div v-if="loading" class="loading-state">
          <div class="spinner"></div>
          <p>Mempersiapkan program perjalanan...</p>
        </div>

        <div v-else-if="packages.length === 0" class="empty-state">
          <p>Belum ada paket aktif yang dirilis oleh travel saat ini.</p>
        </div>

        <div v-else class="packages-grid">
          <div v-for="pkg in packages.slice(0, 3)" :key="pkg.id" class="card package-card">
            <div class="card-img-wrap">
              <img :src="getAssetUrl(pkg.flyerImage) || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=400&fit=crop'" :alt="pkg.title" class="package-img" />
              <span class="pkg-type-badge">{{ pkg.packageType === 'UMRAH' ? 'UMROH' : 'HAJI' }}</span>
            </div>
            <div class="package-body">
              <div class="package-title-wrap">
                <h3 class="package-title">{{ pkg.title }}</h3>
              </div>
              <div class="package-meta">
                <span class="meta-item"><Clock :size="14" /> {{ pkg.durationDays }} Hari</span>
                <span class="meta-item"><MapPin :size="14" /> {{ pkg.departureCity }}</span>
              </div>
              <div class="hotels-info">
                <div class="hotel-line"><Hotel :size="14" style="display: inline-block; vertical-align: middle; margin-right: 6px; color: #d97706;" /> Makkah: {{ pkg.hotelMakkahName }} (★{{ pkg.hotelMakkahStars }})</div>
                <div class="hotel-line"><Hotel :size="14" style="display: inline-block; vertical-align: middle; margin-right: 6px; color: #10b981;" /> Madinah: {{ pkg.hotelMadinahName }} (★{{ pkg.hotelMadinahStars }})</div>
              </div>
              <div class="package-stays">
                <div class="stay-item stay-item-makkah">
                  <div class="stay-head">
                    <span class="stay-city">Makkah</span>
                    <span class="stay-stars" :aria-label="`Hotel ${getStarCount(pkg.hotelMakkahStars)} bintang`">
                      <Star
                        v-for="star in getStarCount(pkg.hotelMakkahStars)"
                        :key="`makkah-star-${pkg.id}-${star}`"
                        :size="12"
                        class="stay-star-icon"
                      />
                    </span>
                  </div>
                  <p class="stay-name">{{ pkg.hotelMakkahName }}</p>
                </div>
                <div class="stay-item stay-item-madinah">
                  <div class="stay-head">
                    <span class="stay-city">Madinah</span>
                    <span class="stay-stars" :aria-label="`Hotel ${getStarCount(pkg.hotelMadinahStars)} bintang`">
                      <Star
                        v-for="star in getStarCount(pkg.hotelMadinahStars)"
                        :key="`madinah-star-${pkg.id}-${star}`"
                        :size="12"
                        class="stay-star-icon"
                      />
                    </span>
                  </div>
                  <p class="stay-name">{{ pkg.hotelMadinahName }}</p>
                </div>
              </div>
              <div class="package-footer">
                <div class="price-box">
                  <p class="price-lbl">Quad Seat</p>
                  <p class="price-val">{{ pkg.currency === 'USD' ? '$' : 'Rp' }} {{ formatNumber(pkg.priceQuad) }}</p>
                </div>
                <router-link :to="`/paket/${pkg.slug}`" class="btn btn-primary btn-sm">Detail</router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Gallery Section -->
    <section class="gallery-section" v-if="agency && agency.galleryImages && agency.galleryImages.length > 0">
      <div class="container">
        <div class="section-title text-center">
          <p class="section-tag">Dokumentasi Perjalanan</p>
          <h2>Galeri Foto Kegiatan Kami</h2>
        </div>
        <div class="gallery-grid">
          <div v-for="(img, idx) in agency.galleryImages.slice(0, 3)" :key="idx" class="gallery-item card">
            <img :src="getAssetUrl(img)" alt="Dokumentasi Travel" class="gallery-img" />
          </div>
        </div>
        <div class="gallery-actions" v-if="agency.galleryImages.length > 3">
          <router-link to="/galeri" class="btn btn-outline">Lihat Galeri Lainnya</router-link>
        </div>
      </div>
    </section>

    <!-- Testimonials Widget Section (Native Vue Auto-Playing Carousel & Multi-Card Grid) -->
    <section class="reviews-section" v-if="agency && reviews.length > 0">
      <div class="container">
        <div class="section-title text-center">
          <p class="section-tag">Testimoni Jamaah</p>
          <h2>Ulasan Berdasarkan Pengalaman Nyata</h2>
        </div>

        <!-- Static Grid for 3 or fewer reviews -->
        <div v-if="reviews.length <= 3" class="reviews-grid" :style="{ '--cols': reviews.length }">
          <div 
            v-for="rev in reviews" 
            :key="rev.id" 
            class="review-grid-item"
          >
            <div class="review-card">
              <!-- Header: Logo + Agency Name + Stars -->
              <div class="rev-card-header">
                <div class="rev-agency-info">
                  <span class="safartrust-mini-badge">
                    <img 
                      v-if="agency && (agency.websiteFavicon || agency.logo)" 
                      :src="getAssetUrl(agency.websiteFavicon || agency.logo)" 
                      class="safartrust-badge-img" 
                      alt="Agency Favicon" 
                    />
                    <svg v-else class="safartrust-badge-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="24" height="24" rx="6" fill="#022c22" />
                      <g transform="translate(4, 4) scale(0.6666)">
                        <path d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5zm-1.5 14.5l-3.5-3.5 1.41-1.41L10.5 13.67l5.09-5.09L17 10l-6.5 6.5z" fill="#fbbf24" />
                      </g>
                    </svg>
                  </span>
                  <span class="rev-agency-name">{{ agency ? agency.name : 'Travel' }} Reviews</span>
                </div>
                <div class="rating-stars-right">
                  <span v-for="star in 5" :key="star" :style="{ color: star <= rev.rating ? '#fbbf24' : '#e4e4e7' }">★</span>
                </div>
              </div>

              <!-- Author & Verified Status -->
              <div class="rev-author-row">
                <h4 class="rev-author-name">{{ rev.authorName }}</h4>
                <span class="rev-status-badge">VERIFIED</span>
              </div>

              <!-- Review Text -->
              <p class="rev-comment">"{{ rev.comment }}"</p>

              <!-- Footer: Verification & Top Rated Year -->
              <div class="rev-footer-meta">
                <div class="rev-verified-text-footer-container">
                    <img 
                      v-if="safartrustSettings && safartrustSettings.iconUrl" 
                      :src="getAssetUrl(safartrustSettings.iconUrl)" 
                      class="safartrust-badge-img-direct" 
                      alt="SafarTrust Logo" 
                    />
                    <svg v-else class="safartrust-badge-svg-direct" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5zm-1.5 14.5l-3.5-3.5 1.41-1.41L10.5 13.67l5.09-5.09L17 10l-6.5 6.5z" fill="#042c24" />
                    </svg>
                  <span class="rev-verified-text-footer">
                    Diverifikasi <span class="brand-safar-footer">Safar</span><span class="brand-trust-footer">Trust</span>
                  </span>
                </div>
                <span class="rev-badge-footer">Top Rated Travel {{ new Date().getFullYear() }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Auto-playing Swiper Carousel for 4 or more reviews -->
        <div v-else class="reviews-carousel-wrapper">
          <div class="reviews-viewport">
            <div 
              class="reviews-slider" 
              :style="{ transform: `translateX(-${currentIndex * (isMobile ? 100 : 33.333333)}%)` }"
            >
              <div 
                v-for="rev in reviews" 
                :key="rev.id" 
                class="review-slide-item"
                :class="{ 
                  'w-full': isMobile, 
                  'w-third': !isMobile 
                }"
              >
                <div class="review-card">
                  <!-- Header: Logo + Agency Name + Stars -->
                  <div class="rev-card-header">
                    <div class="rev-agency-info">
                      <span class="safartrust-mini-badge">
                        <img 
                          v-if="agency && (agency.websiteFavicon || agency.logo)" 
                          :src="getAssetUrl(agency.websiteFavicon || agency.logo)" 
                          class="safartrust-badge-img" 
                          alt="Agency Favicon" 
                        />
                        <svg v-else class="safartrust-badge-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect width="24" height="24" rx="6" fill="#022c22" />
                          <g transform="translate(4, 4) scale(0.6666)">
                            <path d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5zm-1.5 14.5l-3.5-3.5 1.41-1.41L10.5 13.67l5.09-5.09L17 10l-6.5 6.5z" fill="#fbbf24" />
                          </g>
                        </svg>
                      </span>
                      <span class="rev-agency-name">{{ agency ? agency.name : 'Travel' }} Reviews</span>
                    </div>
                    <div class="rating-stars-right">
                      <span v-for="star in 5" :key="star" :style="{ color: star <= rev.rating ? '#fbbf24' : '#e4e4e7' }">★</span>
                    </div>
                  </div>

                  <!-- Author & Verified Status -->
                  <div class="rev-author-row">
                    <h4 class="rev-author-name">{{ rev.authorName }}</h4>
                    <span class="rev-status-badge">VERIFIED</span>
                  </div>

                  <!-- Review Text -->
                  <p class="rev-comment">"{{ rev.comment }}"</p>

                  <!-- Footer: Verification & Top Rated Year -->
                  <div class="rev-footer-meta">
                    <div class="rev-verified-text-footer-container">
                        <img 
                          v-if="safartrustSettings && safartrustSettings.iconUrl" 
                          :src="getAssetUrl(safartrustSettings.iconUrl)" 
                          class="safartrust-badge-img-direct" 
                          alt="SafarTrust Logo" 
                        />
                        <svg v-else class="safartrust-badge-svg-direct" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5zm-1.5 14.5l-3.5-3.5 1.41-1.41L10.5 13.67l5.09-5.09L17 10l-6.5 6.5z" fill="#042c24" />
                        </svg>
                      <span class="rev-verified-text-footer">
                        Diverifikasi <span class="brand-safar-footer">Safar</span><span class="brand-trust-footer">Trust</span>
                      </span>
                    </div>
                    <span class="rev-badge-footer">Top Rated Travel {{ new Date().getFullYear() }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Navigation controls -->
          <div class="carousel-nav">
            <button @click="prevReview" class="nav-btn prev-btn" aria-label="Previous ulasan">❮</button>
            <span class="carousel-indicator">{{ currentIndex + 1 }} / {{ reviews.length - (isMobile ? 0 : 2) }}</span>
            <button @click="nextReview" class="nav-btn next-btn" aria-label="Next ulasan">❯</button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { Award, CalendarCheck, Clock, MapPin, Star, MessageSquare, Package, MessageCircle, Compass, Hotel, Globe } from 'lucide-vue-next';
import { api, getAssetUrl, SAFARTRUST_URL, WIDGET_THEME } from '../lib/api';

const props = defineProps({
  agency: {
    type: Object,
    default: null,
  },
});

const safartrustUrl = SAFARTRUST_URL;
const widgetTheme = WIDGET_THEME;

const packages = ref([]);
const reviews = ref([]);
const loading = ref(true);
const umrahAirlines = ref([]);

// Swiper Carousel Controllers
const isMobile = ref(false);
const currentIndex = ref(0);
let autoplayInterval = null;

const checkMobile = () => {
  isMobile.value = window.innerWidth < 640;
};

const triggerAutoplay = () => {
  if (reviews.value.length <= (isMobile.value ? 1 : 3)) return;
  autoplayInterval = setInterval(() => {
    const maxIdx = reviews.value.length - (isMobile.value ? 1 : 3);
    if (currentIndex.value < maxIdx) {
      currentIndex.value++;
    } else {
      currentIndex.value = 0;
    }
  }, 4500);
};

const stopAutoplay = () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval);
    autoplayInterval = null;
  }
};

const nextReview = () => {
  stopAutoplay();
  const maxIdx = reviews.value.length - (isMobile.value ? 1 : 3);
  if (currentIndex.value < maxIdx) {
    currentIndex.value++;
  } else {
    currentIndex.value = 0;
  }
  triggerAutoplay();
};

const prevReview = () => {
  stopAutoplay();
  const maxIdx = reviews.value.length - (isMobile.value ? 1 : 3);
  if (currentIndex.value > 0) {
    currentIndex.value--;
  } else {
    currentIndex.value = maxIdx;
  }
  triggerAutoplay();
};

watch(reviews, () => {
  stopAutoplay();
  triggerAutoplay();
});

const sideFeatures = ref([
  'Hotel Bintang 5 Terdekat',
  'Bimbingan Ustadz Sunnah',
  'Visa & Tiket PP Terjamin',
  'PPIU Resmi Kemenag RI',
]);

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

const getStarCount = (stars) => {
  const value = Number(stars) || 0;
  return Math.max(0, Math.min(5, value));
};

const trustData = computed(() => {
  if (!props.agency) return null;
  
  let ppiuPoints = 0;
  let pihkPoints = 0;
  let associationPoints = 0;
  let websitePoints = 0;

  const agency = props.agency;
  const isLicActive = agency.licenseStatus === 'ACTIVE';

  // 1. PPIU (Umrah) - Max 35 Points
  if (isLicActive && agency.ppiuLicenseNumber) {
    ppiuPoints = 25;
    const yearMatch = agency.ppiuLicenseNumber.match(/\b(20\d{2})\b/);
    if (yearMatch) {
      const year = parseInt(yearMatch[1], 10);
      if (year <= 2020) ppiuPoints += 10;
      else if (year <= 2024) ppiuPoints += 7;
      else ppiuPoints += 5;
    } else {
      ppiuPoints += 5;
    }
  }

  // 2. PIHK (Haji) - Max 30 Points
  if (isLicActive && agency.pihkLicenseNumber) {
    pihkPoints = 30;
  }

  // 3. Association - Max 20 Points
  if (agency.isHimpuhMember || agency.isAmphuriMember) {
    associationPoints = 20;
  }

  // 4. Website Auto-Verification - Max 15 Points
  const hasValidWebsite = !!(agency.website && agency.website.trim() !== '' && agency.website.trim() !== '-');
  if (hasValidWebsite && agency.isWebsiteVerified) {
    websitePoints = 15;
  }

  // Calculate max potential score
  let maxPotentialScore = 20 + 15;
  if (agency.ppiuLicenseNumber) maxPotentialScore += 35;
  if (agency.pihkLicenseNumber) maxPotentialScore += 30;
  if (maxPotentialScore === 35) maxPotentialScore = 70;

  const rawScore = ppiuPoints + pihkPoints + associationPoints + websitePoints;
  const score = Math.round((rawScore / maxPotentialScore) * 100);

  let label = 'Perlu Review';
  let color = '#71717a'; 
  let progressBg = '#cbd5e1';
  let textColor = '#71717a';

  if (score >= 90) {
    label = 'Sangat Terpercaya (Excellent)';
    color = '#064e3b'; 
    progressBg = '#047857'; 
    textColor = '#047857';
  } else if (score >= 80) {
    label = 'Sangat Terpercaya';
    color = '#059669'; 
    progressBg = '#10b981'; 
    textColor = '#059669';
  } else if (score >= 60) {
    label = 'Terpercaya';
    color = '#10b981';
    progressBg = '#34d399';
    textColor = '#10b981';
  } else if (score >= 40) {
    label = 'Cukup Baik';
    color = '#d97706'; 
    progressBg = '#fbbf24'; 
    textColor = '#d97706';
  }

  return {
    score,
    label,
    color,
    progressBg,
    textColor,
    ppiuLicenseNumber: agency.ppiuLicenseNumber,
    pihkLicenseNumber: agency.pihkLicenseNumber,
    isHimpuhMember: agency.isHimpuhMember,
    isAmphuriMember: agency.isAmphuriMember,
    legalName: agency.legalName,
  };
});

const heroStyle = computed(() => ({ }));

const heroBannerUrl = computed(() => {
  const rawBanner = props.agency?.heroBanner;
  return rawBanner ? getAssetUrl(rawBanner) : 'https://images.unsplash.com/photo-1597935258735-e254c1839512?w=1600&h=900&fit=crop';
});

const safartrustSettings = ref(null);

const fetchSafarTrustSettings = async () => {
  try {
    const res = await api.get('/settings');
    if (res.data && res.data.data) {
      safartrustSettings.value = res.data.data;
    } else if (res.data) {
      safartrustSettings.value = res.data;
    }
  } catch (err) {
    console.warn('Gagal memuat setting branding SafarTrust:', err);
  }
};

const fetchAgencyData = async () => {
  try {
    const resPackages = await api.get('/travels/my-website/packages');
    if (resPackages.data && resPackages.data.data) {
      packages.value = resPackages.data.data;
    }
    
    if (props.agency && props.agency.reviews) {
      reviews.value = props.agency.reviews;
    }
  } catch (err) {
    console.error('Gagal mengambil data demo website:', err);
  } finally {
    loading.value = false;
  }
};

watch(() => props.agency, (newAgency) => {
  if (newAgency) {
    fetchAgencyData();
    fetchSafarTrustSettings();
  }
}, { immediate: true });

const fetchUmrahAirlines = () => {
  fetch('https://cdn.safartrust.com/api/v1/airlines?umrah=true&per_page=24')
    .then(r => r.json())
    .then(res => {
      const list = (res.data && res.data.data) ? res.data.data : (res.data || []);
      const seen = new Set();
      umrahAirlines.value = list.filter(a => {
        if (!a.logo_url) return false;
        const key = a.iata_code || a.name?.toLowerCase().replace(/\s+/g,'');
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    })
    .catch(() => {});
};

onMounted(() => {
  checkMobile();
  window.addEventListener('resize', checkMobile);
  // Defer airline fetch agar tidak block interaksi awal halaman
  setTimeout(fetchUmrahAirlines, 1500);
});

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile);
  stopAutoplay();
});

const formatNumber = (val) => {
  if (!val) return '0';
  return new Intl.NumberFormat('id-ID').format(val);
};

const formatDate = (val) => {
  if (!val) return '';
  const date = new Date(val);
  return date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
};

// getAssetUrl is imported from ../lib/api
</script>

<style scoped>
/* ============================
   HERO: CENTERED
   ============================ */
.hero-section {
  position: relative;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  padding: 160px 0 80px;
  text-align: center;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(4, 44, 36, 0.78) 0%,
    rgba(4, 44, 36, 0.65) 60%,
    rgba(4, 44, 36, 0.85) 100%
  );
}

.hero-container {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 760px;
  margin: 0 auto;
}

.hero-verified-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: rgba(251, 191, 36, 0.12);
  border: 1px solid rgba(251, 191, 36, 0.3);
  color: #fbbf24;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 6px 16px;
  border-radius: 999px;
  margin-bottom: 20px;
}

.hero-agency-label {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: rgba(255,255,255,0.4);
  margin-bottom: 14px;
}

.hero-headline {
  font-size: 3.4rem;
  font-weight: 900;
  line-height: 1.15;
  color: #ffffff;
  letter-spacing: -0.02em;
  margin-bottom: 20px;
  font-family: var(--font-heading);
}

.hero-headline-accent {
  color: hsl(var(--accent));
}

.hero-desc {
  font-size: 1rem;
  color: rgba(255,255,255,0.6);
  line-height: 1.75;
  margin-bottom: 36px;
  max-width: 48ch;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 52px;
}

.hero-btn-main {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 28px;
  font-size: 0.9rem;
  font-weight: 800;
  border-radius: 10px;
  text-decoration: none;
  transition: all 0.25s ease;
}

.hero-btn-wa {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 13px 24px;
  background: #25D366;
  color: #ffffff;
  font-size: 0.88rem;
  font-weight: 700;
  border-radius: 10px;
  text-decoration: none;
  transition: all 0.25s ease;
}

.hero-btn-wa:hover {
  background: #22c55e;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(37, 211, 102, 0.35);
}

/* Stats row */
.hero-stats {
  display: flex;
  align-items: center;
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 14px;
  background: rgba(255,255,255,0.06);
  backdrop-filter: blur(8px);
  overflow: hidden;
}

.hero-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 16px 28px;
}

.hero-stat-num {
  font-size: 1.5rem;
  font-weight: 900;
  color: #ffffff;
  font-family: var(--font-heading);
  line-height: 1;
}

.hero-stat-lbl {
  font-size: 0.65rem;
  font-weight: 700;
  color: rgba(255,255,255,0.4);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.hero-stat-sep {
  width: 1px;
  height: 40px;
  background: rgba(255,255,255,0.1);
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .hero-section {
    padding: 120px 0 60px;
  }
  .hero-headline {
    font-size: 2.2rem;
  }
  .hero-stat {
    padding: 14px 18px;
  }
}

@media (max-width: 480px) {
  .hero-headline {
    font-size: 1.8rem;
  }
  .hero-actions {
    flex-direction: column;
    width: 100%;
  }
  .hero-btn-main, .hero-btn-wa {
    width: 100%;
    justify-content: center;
  }
}

/* Stats Strip */
.stats-strip {
  background-color: #ffffff;
  border-bottom: 1px solid hsl(var(--border));
  padding: 24px 0;
}

.stats-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

@media (min-width: 768px) {
  .stats-container {
    grid-template-columns: repeat(3, 1fr);
  }
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 16px;
}

@media (min-width: 768px) {
  .stat-item:not(:last-child) {
    border-right: 1px solid hsl(var(--border));
  }
}

.stat-icon {
  font-size: 2rem;
}

.stat-item h3 {
  font-size: 1.4rem;
  color: hsl(var(--primary));
  font-weight: 800;
}

.stat-item p {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 600;
}

/* USP section */
.usp-section {
  padding: 80px 0;
  background-color: hsl(var(--background));
}

.section-title {
  margin-bottom: 50px;
}

.section-tag {
  color: hsl(var(--accent));
  font-weight: 800;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 8px;
}

.section-title h2 {
  font-size: 2.2rem;
}

.usp-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 30px;
}

@media (min-width: 768px) {
  .usp-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.usp-card {
  background-color: #ffffff;
  border-radius: var(--radius-lg);
  padding: 40px 30px;
  text-align: center;
  border: 1px solid hsl(var(--border));
  transition: all 0.3s ease;
}

.usp-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
  border-color: rgba(217, 119, 6, 0.15);
}

.usp-icon {
  width: 60px;
  height: 60px;
  border-radius: var(--radius-md);
  background-color: rgba(217, 119, 6, 0.08);
  color: hsl(var(--accent));
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
}

.usp-card h3 {
  font-size: 1.25rem;
  margin-bottom: 12px;
}

.usp-card p {
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}

/* Packages list */
.packages-section {
  position: relative;
  padding: 96px 0;
  background: linear-gradient(180deg, #fffdf9 0%, #fffaf2 100%);
  overflow: hidden;
}

.packages-section::before,
.packages-section::after {
  content: '';
  position: absolute;
  pointer-events: none;
  opacity: 0.5;
}

.packages-section::before {
  inset: 0;
  background-image: url("../assets/islamic-pattern.svg");
  background-size: 220px 220px;
  background-position: center;
  opacity: 0.11;
}

.packages-section::after {
  inset: 26px;
  border: 1px solid rgba(193, 161, 107, 0.14);
  border-radius: 28px;
}

.packages-section .container {
  position: relative;
  z-index: 1;
}

.section-title-row {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 48px;
  padding: 28px 32px;
  border-radius: 28px;
  border: 1px solid rgba(217, 119, 6, 0.12);
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.92), rgba(255, 249, 240, 0.92)),
    #ffffff;
  box-shadow: 0 18px 45px rgba(54, 34, 16, 0.08);
}

@media (min-width: 768px) {
  .section-title-row {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-end;
  }
}

.section-title-row h2 {
  font-size: 2.2rem;
}

.packages-heading {
  max-width: 720px;
}

.section-lead {
  margin-top: 12px;
  color: hsl(var(--text-muted));
  font-size: 0.98rem;
  line-height: 1.8;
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
  border-radius: 24px;
  border: 1px solid rgba(217, 119, 6, 0.12);
  background: linear-gradient(180deg, #fffefb 0%, #ffffff 100%);
  box-shadow: 0 18px 40px rgba(51, 34, 18, 0.09);
  overflow: hidden;
}

.package-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 28px 54px rgba(51, 34, 18, 0.14);
}

.card-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 0.68;
  overflow: hidden;
  background-color: #f7efe4;
}

.card-img-wrap::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(17, 24, 39, 0) 0%, rgba(17, 24, 39, 0.1) 58%, rgba(17, 24, 39, 0.45) 100%),
    linear-gradient(135deg, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0));
  pointer-events: none;
}

.package-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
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
  background: linear-gradient(135deg, #f59e0b, #d97706);
  color: #ffffff;
  font-weight: 800;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  box-shadow: 0 10px 24px rgba(217, 119, 6, 0.28);
  z-index: 1;
}

.package-body {
  --package-title-font-size: 1.15rem;
  --package-title-line-height: 1.35;
  --package-title-lines: 2;
  padding: 22px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  background:
    linear-gradient(180deg, rgba(255, 252, 246, 0.88), rgba(255, 255, 255, 1));
}

.package-title-wrap {
  height: calc(var(--package-title-font-size) * var(--package-title-line-height) * var(--package-title-lines) + 10px);
  padding-bottom: 14px;
  margin-bottom: 14px;
  border-bottom: 1px solid rgba(217, 119, 6, 0.12);
  display: flex;
  align-items: flex-start;
}

.package-title {
  font-size: var(--package-title-font-size);
  margin-bottom: 0;
  line-height: var(--package-title-line-height);
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: var(--package-title-lines);
  overflow: hidden;
}

.package-meta {
  flex-wrap: wrap;
  display: flex;
  gap: 10px;
  margin-bottom: 18px;
  font-size: 0.82rem;
  color: hsl(var(--text-muted));
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  padding: 8px 12px;
  border-radius: 999px;
  background: rgba(255, 248, 236, 0.95);
  border: 1px solid rgba(217, 119, 6, 0.14);
}

.hotels-info {
  display: none;
}

.package-stays {
  display: grid;
  gap: 10px;
  margin-bottom: 18px;
}

.stay-item {
  padding: 12px 14px;
  border-radius: 16px;
  border: 1px solid rgba(217, 119, 6, 0.12);
  background: linear-gradient(135deg, rgba(255, 252, 247, 0.96), rgba(255, 255, 255, 0.96));
  box-shadow: 0 10px 24px rgba(70, 45, 20, 0.05);
}

.stay-item-makkah {
  border-color: rgba(217, 119, 6, 0.18);
}

.stay-item-madinah {
  border-color: rgba(4, 120, 87, 0.16);
  background: linear-gradient(135deg, rgba(248, 255, 252, 0.96), rgba(255, 255, 255, 0.96));
}

.stay-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 7px;
  flex-wrap: wrap;
}

.stay-city {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: hsl(var(--primary));
}

.stay-city::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: linear-gradient(135deg, #f59e0b, #d97706);
  box-shadow: 0 0 0 4px rgba(217, 119, 6, 0.12);
}

.stay-item-madinah .stay-city::before {
  background: linear-gradient(135deg, #10b981, #047857);
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.12);
}

.stay-stars {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(255, 248, 236, 0.95);
  border: 1px solid rgba(217, 119, 6, 0.14);
  color: #d97706;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7);
}

.stay-star-icon {
  fill: currentColor;
  stroke: currentColor;
  flex-shrink: 0;
}

.stay-item-madinah .stay-stars {
  background: rgba(236, 253, 245, 0.95);
  border-color: rgba(16, 185, 129, 0.16);
  color: #059669;
}

.stay-name {
  font-size: 0.9rem;
  line-height: 1.45;
  font-weight: 700;
  color: hsl(var(--primary));
}

.package-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  border-top: 1px solid rgba(217, 119, 6, 0.12);
  padding-top: 18px;
}

.price-lbl {
  font-size: 0.75rem;
  color: var(--text-muted);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.price-val {
  font-weight: 800;
  font-size: 1.35rem;
  color: #78350f;
}

/* SafarTrust Verified Badge & Logo Styling */
.safartrust-mini-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background-color: hsl(var(--primary)); /* theme dark charcoal color */
  border-radius: 8px;
  padding: 5px;
  flex-shrink: 0;
}

.safartrust-badge-img,
.safartrust-badge-svg {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 4px;
}

.brand-safar {
  color: hsl(var(--text));
  font-weight: 800;
}

.brand-trust {
  color: #d97706;
  font-weight: 800;
}

/* Loading & states */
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

.gallery-section {
  padding: 80px 0;
  background-color: #ffffff;
}

.gallery-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

@media (min-width: 768px) {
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
  position: relative;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  border-radius: 22px;
  border: 1px solid hsl(var(--border));
  background: #f7efe4;
  box-shadow: 0 18px 36px rgba(51, 34, 18, 0.08);
}

.gallery-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  transition: transform 0.4s ease;
}

.gallery-item:hover .gallery-img {
  transform: scale(1.08);
}

.gallery-actions {
  display: flex;
  justify-content: center;
  margin-top: 32px;
}

/* Partners & Associations Section */
/* ============================
   AIRLINE MARQUEE
   ============================ */
.airline-marquee-section {
  padding: 40px 0;
  background: #ffffff;
  border-bottom: 1px solid hsl(var(--border));
  overflow: hidden;
}

.airline-marquee-title {
  text-align: center;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: var(--text-muted);
  margin-bottom: 24px;
}

.marquee-track-wrap {
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
  mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-scroll 35s linear infinite;
  will-change: transform;
  transform: translateZ(0);
}

.marquee-track:hover {
  animation-play-state: paused;
}

@keyframes marquee-scroll {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.marquee-list {
  display: flex;
  align-items: center;
  gap: 36px;
  padding: 0 18px;
}

.airline-chip {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 44px;
}

.airline-chip img {
  height: 36px;
  width: auto;
  max-width: 120px;
  object-fit: contain;
  opacity: 0.85;
  transition: opacity 0.2s;
}

.airline-chip:hover img {
  opacity: 1;
}

/* ============================
   TRUST SCORE SECTION
   ============================ */
.trust-score-section {
  position: relative;
  padding: 96px 0;
  background: linear-gradient(180deg, #fffdf8 0%, #faf5ec 100%);
  border-top: 1px solid rgba(217, 119, 6, 0.1);
  border-bottom: 1px solid rgba(217, 119, 6, 0.08);
  overflow: hidden;
}

.trust-score-section::before,
.trust-score-section::after {
  content: '';
  position: absolute;
  pointer-events: none;
}

.trust-score-section::before {
  inset: 0;
  background-image: url("../assets/islamic-pattern.svg");
  background-size: 220px 220px;
  background-position: center;
  opacity: 0.12;
}

.trust-score-section::after {
  inset: 28px;
  border: 1px solid rgba(193, 161, 107, 0.14);
  border-radius: 30px;
}

.trust-score-section .container {
  position: relative;
  z-index: 1;
}

.score-card-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 50px;
  padding: 52px;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.96), rgba(255, 249, 240, 0.96)),
    #ffffff;
  border-radius: 32px;
  border: 1px solid rgba(217, 119, 6, 0.12);
  box-shadow:
    0 30px 70px rgba(54, 34, 16, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
  overflow: hidden;
}

@media (min-width: 992px) {
  .score-card-layout {
    grid-template-columns: 1fr 1.2fr;
  }
}

.score-left {
  display: flex;
  flex-direction: column;
  position: relative;
  padding: 8px 6px 8px 0;
}

.score-left::after {
  content: '';
  position: absolute;
  inset: 0 6% 0 auto;
  width: 1px;
  background: linear-gradient(180deg, rgba(217, 119, 6, 0), rgba(217, 119, 6, 0.16), rgba(217, 119, 6, 0));
  display: none;
}

@media (min-width: 992px) {
  .score-left::after {
    display: block;
  }
}

.badge-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, rgba(236, 253, 245, 0.95), rgba(255, 251, 235, 0.9));
  border: 1px solid rgba(16, 185, 129, 0.24);
  border-radius: 999px;
  padding: 8px 14px;
  font-size: 0.72rem;
  font-weight: 800;
  color: #065f46;
  width: fit-content;
  margin-bottom: 22px;
  box-shadow: 0 10px 24px rgba(16, 185, 129, 0.08);
}

.score-left h2 {
  font-size: 2.35rem;
  font-weight: 950;
  color: hsl(var(--primary));
  margin-bottom: 14px;
  letter-spacing: -0.03em;
  max-width: 12ch;
}

.score-subtitle {
  font-size: 0.96rem;
  color: hsl(var(--text-muted));
  line-height: 1.85;
  margin-bottom: 22px;
  max-width: 48ch;
}

.score-chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 30px;
}

.score-chip {
  display: inline-flex;
  align-items: center;
  padding: 8px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(217, 119, 6, 0.12);
  color: hsl(var(--primary));
  font-size: 0.78rem;
  font-weight: 700;
  box-shadow: 0 10px 24px rgba(48, 27, 8, 0.05);
}

.circle-gauge-wrap {
  display: flex;
  flex-direction: column;
  gap: 22px;
  margin-top: auto;
  padding: 30px;
  border-radius: 28px;
  background:
    radial-gradient(circle at top left, rgba(255, 255, 255, 0.96), rgba(255, 249, 240, 0.9));
  border: 1px solid rgba(217, 119, 6, 0.1);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.75);
}

.score-summary-row {
  display: flex;
  align-items: center;
  gap: 34px;
}

.relative-circle {
  position: relative;
  width: 120px;
  height: 120px;
  flex-shrink: 0;
}

.circle-halo {
  position: absolute;
  inset: -28px;
  border-radius: 50%;
  pointer-events: none;
}

.circle-svg {
  width: 120px;
  height: 120px;
  transform: rotate(-90deg);
}

.circle-bg {
  fill: none;
  stroke: rgba(15, 23, 42, 0.08);
}

.circle-progress {
  fill: none;
  stroke-linecap: round;
  transition: stroke-dashoffset 1s ease-in-out;
  filter: drop-shadow(0 8px 10px rgba(0, 0, 0, 0.08));
}

.score-text-inner {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-heading);
}

.score-val {
  font-size: 2.45rem;
  font-weight: 900;
  color: hsl(var(--primary));
}

.score-max {
  font-size: 0.9rem;
  color: var(--text-muted);
  font-weight: 600;
  margin-left: 2px;
  margin-top: 8px;
}

.status-desc {
  flex: 1;
  max-width: 360px;
}

.status-kicker {
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: hsl(var(--accent));
  margin-bottom: 10px;
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.animate-pulse-fast {
  animation: pulse 1.5s infinite ease-in-out;
}

@keyframes pulse {
  0%, 100% { opacity: 0.6; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.15); }
}

.status-lbl {
  font-family: var(--font-heading);
  font-weight: 900;
  font-size: 1.25rem;
  line-height: 1.3;
}

.status-p {
  font-size: 0.86rem;
  line-height: 1.8;
  margin-bottom: 0;
}

.score-right {
  display: flex;
  flex-direction: column;
}

.score-panel-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.score-overline {
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: hsl(var(--accent));
  margin-bottom: 8px;
}

.score-right h3 {
  font-size: 1.5rem;
  font-weight: 900;
  color: hsl(var(--primary));
  letter-spacing: -0.02em;
}

.score-panel-seal {
  display: inline-flex;
  align-items: center;
  padding: 10px 14px;
  border-radius: 999px;
  white-space: nowrap;
  background: linear-gradient(135deg, rgba(255, 251, 235, 0.95), rgba(254, 242, 242, 0.9));
  border: 1px solid rgba(217, 119, 6, 0.16);
  color: #92400e;
  font-size: 0.76rem;
  font-weight: 800;
  box-shadow: 0 12px 28px rgba(217, 119, 6, 0.08);
}

.verification-sheet {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.sheet-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.94), rgba(255, 249, 240, 0.94));
  border: 1px solid rgba(217, 119, 6, 0.1);
  border-radius: 20px;
  gap: 20px;
  box-shadow: 0 14px 32px rgba(54, 34, 16, 0.05);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.sheet-row:hover {
  transform: translateY(-3px);
  border-color: rgba(217, 119, 6, 0.22);
  box-shadow: 0 18px 38px rgba(54, 34, 16, 0.08);
}

.row-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.row-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 14px;
  flex-shrink: 0;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
}

.green-bg {
  background-color: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.gold-bg {
  background-color: rgba(217, 119, 6, 0.1);
  color: hsl(var(--accent));
}

.blue-bg {
  background-color: rgba(59, 130, 246, 0.1);
  color: #3b82f6;
}

.purple-bg {
  background-color: rgba(139, 92, 246, 0.1);
  color: #8b5cf6;
}

.teal-bg {
  background-color: rgba(20, 184, 166, 0.1);
  color: #20b8a6;
}

.row-left h4 {
  font-size: 0.94rem;
  font-weight: 850;
  color: hsl(var(--primary));
  margin-bottom: 4px;
}

.row-sub {
  font-size: 0.76rem;
  color: hsl(var(--text-muted));
  font-weight: 600;
  line-height: 1.5;
}

.row-badge {
  font-size: 0.74rem;
  font-weight: 800;
  padding: 8px 12px;
  border-radius: 12px;
  white-space: nowrap;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6);
}

.ppiu-badge {
  background-color: #ecfdf5;
  color: #065f46;
  border: 1px solid #a7f3d0;
}

.pihk-badge {
  background-color: #fffbeb;
  color: #92400e;
  border: 1px solid #fde68a;
}

.inactive-badge {
  background-color: #f1f5f9;
  color: #475569;
  border: 1px solid #cbd5e1;
}

.pt-name-badge {
  font-size: 0.76rem;
  font-weight: 800;
  color: #1e3a8a;
  background-color: #eff6ff;
  border: 1px solid #bfdbfe;
  padding: 8px 12px;
  border-radius: 12px;
  text-align: right;
  max-width: 60%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.assoc-badge {
  font-size: 0.74rem;
  font-weight: 800;
  color: #5b21b6;
  background-color: #f5f3ff;
  border: 1px solid #ddd6fe;
  padding: 8px 12px;
  border-radius: 12px;
  white-space: nowrap;
}

.verified-web-badge {
  font-size: 0.74rem;
  font-weight: 800;
  color: #0f766e;
  background-color: #f0fdfa;
  border: 1px solid #99f6e4;
  padding: 8px 12px;
  border-radius: 12px;
  text-transform: uppercase;
}

@media (max-width: 991px) {
  .score-card-layout {
    padding: 34px 24px;
    gap: 34px;
  }

  .score-left::after {
    display: none;
  }

  .circle-gauge-wrap {
    padding: 24px;
  }

  .score-summary-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
  }

  .score-panel-header {
    flex-direction: column;
  }
}

@media (max-width: 767px) {
  .trust-score-section,
  .packages-section {
    padding: 72px 0;
  }

  .score-left h2,
  .section-title-row h2 {
    font-size: 1.8rem;
  }

  .section-title-row {
    padding: 24px 20px;
    border-radius: 22px;
  }

  .sheet-row {
    align-items: flex-start;
    flex-direction: column;
  }

  .score-summary-row {
    align-items: center;
    text-align: left;
  }

  .status-desc {
    max-width: 100%;
  }

  .pt-name-badge {
    max-width: 100%;
    text-align: left;
  }

  .package-footer {
    gap: 14px;
    align-items: flex-start;
    flex-direction: column;
  }
}

/* ============================
   REVIEWS & TESTIMONIALS SECTION
   ============================ */
.reviews-section {
  padding: 100px 0;
  background-color: hsl(var(--background));
  position: relative;
  overflow: hidden;
  border-top: 1px solid hsl(var(--border));
}

.reviews-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
  margin-top: 48px;
}

@media (min-width: 640px) {
  .reviews-grid {
    grid-template-columns: repeat(var(--cols, 3), 1fr);
  }
}

.reviews-carousel-wrapper {
  position: relative;
  margin-top: 48px;
  padding-bottom: 40px;
}

.reviews-viewport {
  overflow: hidden;
  width: 100%;
}

.reviews-slider {
  display: flex;
  transition: transform 0.5s cubic-bezier(0.25, 1, 0.5, 1);
  width: 100%;
}

.review-slide-item {
  flex-shrink: 0;
  padding: 0 14px;
  box-sizing: border-box;
}

.w-full {
  width: 100%;
}

.w-third {
  width: 33.333333%;
}

.review-grid-item {
  width: 100%;
}

/* Card Styling */
.review-card {
  background-color: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: 24px;
  padding: 32px;
  box-shadow: var(--shadow-sm);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  min-height: 250px;
}

.review-card:hover {
  transform: translateY(-6px);
  border-color: hsl(var(--accent));
  box-shadow: var(--shadow-lg);
}

.rev-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  border-bottom: 1px solid hsl(var(--border));
  padding-bottom: 14px;
}

.rev-agency-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rev-agency-name {
  font-size: 0.9rem;
  font-weight: 700;
  color: hsl(var(--text));
}

.rating-stars-right {
  display: flex;
  gap: 2px;
  color: #fbbf24;
  font-size: 0.9rem;
}

.rev-author-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.rev-author-name {
  font-size: 1.05rem;
  font-weight: 800;
  color: hsl(var(--primary));
  margin: 0;
}

.rev-status-badge {
  font-size: 0.62rem;
  font-weight: 800;
  background-color: rgba(16, 185, 129, 0.08);
  color: #059669;
  border: 1px solid rgba(16, 185, 129, 0.16);
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.rev-comment {
  font-size: 0.92rem;
  line-height: 1.7;
  color: hsl(var(--text));
  font-style: italic;
  margin-bottom: 24px;
  flex: 1;
}

.rev-footer-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px dashed hsl(var(--border));
  padding-top: 16px;
  margin-top: auto;
}

.rev-verified-text-footer {
  font-size: 0.76rem;
  color: hsl(var(--text-muted));
  font-weight: 500;
}

.brand-safar-footer {
  color: hsl(var(--primary));
  font-weight: 800;
  margin-left: 2px;
}

.brand-trust-footer {
  color: hsl(var(--accent));
  font-weight: 800;
}

.rev-badge-footer {
  font-size: 0.76rem;
  font-weight: 700;
  color: #d97706;
}

.rev-verified-text-footer-container {
  display: flex;
  align-items: center;
  gap: 6px;
}

.safartrust-badge-img-direct {
  width: 16px;
  height: 16px;
  object-fit: contain;
  flex-shrink: 0;
}

.safartrust-badge-svg-direct {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

/* Controls */
.carousel-nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 36px;
}

.nav-btn {
  background-color: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  color: hsl(var(--primary));
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: all 0.25s ease;
  font-size: 1rem;
}

.nav-btn:hover {
  background-color: hsl(var(--accent));
  color: #ffffff;
  border-color: hsl(var(--accent));
  transform: scale(1.05);
  box-shadow: var(--shadow-md);
}

.carousel-indicator {
  font-size: 0.85rem;
  font-weight: 700;
  color: hsl(var(--text-muted));
  font-variant-numeric: tabular-nums;
}
</style>
