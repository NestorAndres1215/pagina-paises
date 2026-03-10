<script setup>
defineProps({
  pais: Object
})
</script>

<template>
  <div class="card">

    <div class="flag-container">
      <img :src="pais.bandera.url" :alt="`Bandera de ${pais.nombre}`" class="flag-img" />
      <div class="flag-shimmer"></div>
    </div>

    <div class="card-body">
      <h2 class="country-name">{{ pais.nombre }}</h2>

      <div class="meta">
        <div class="meta-row">
          <svg viewBox="0 0 16 16" fill="none" class="meta-icon">
            <path d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6c0 3.5 4.5 8.5 4.5 8.5S12.5 9.5 12.5 6c0-2.5-2-4.5-4.5-4.5z"
              stroke="currentColor" stroke-width="1.4" />
            <circle cx="8" cy="6" r="1.5" stroke="currentColor" stroke-width="1.4" />
          </svg>
          <span class="meta-label">Capital</span>
          <span class="meta-value">{{ pais.capital }}</span>
        </div>

        <div class="meta-row">
          <svg viewBox="0 0 16 16" fill="none" class="meta-icon">
            <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.4" />
            <path d="M2 8h12M8 2c-2 2-2.5 4-2.5 6S6 12 8 14M8 2c2 2 2.5 4 2.5 6S10 12 8 14" stroke="currentColor"
              stroke-width="1.4" />
          </svg>
          <span class="meta-label">Región</span>
          <span class="meta-value">{{ pais.region }}</span>
        </div>
      </div>
    </div>
    <router-link :to="`/pais/${pais.nombre}`" class="card-link">
      <span>Explorar</span>
      <svg viewBox="0 0 16 16" fill="none" class="arrow-icon">
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"
          stroke-linejoin="round" />
      </svg>
    </router-link>
    <div class="corner-glow"></div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;800&family=Space+Mono:wght@400&display=swap');

.card {
  position: relative;
  background: rgba(8, 16, 30, 0.85);
  border: 1px solid rgba(100, 255, 218, 0.1);
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
  backdrop-filter: blur(10px);
  cursor: pointer;
}

.card:hover {
  border-color: rgba(100, 255, 218, 0.38);
  transform: translateY(-5px);
  box-shadow:
    0 12px 40px rgba(0, 0, 0, 0.4),
    0 0 0 1px rgba(100, 255, 218, 0.08),
    0 0 30px rgba(100, 255, 218, 0.06);
}

.flag-container {
  position: relative;
  width: 100%;
  height: 160px;
  overflow: hidden;
  background: #060d1a;
}

.flag-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease, filter 0.3s ease;
  filter: saturate(0.85) brightness(0.9);
}

.card:hover .flag-img {
  transform: scale(1.06);
  filter: saturate(1.1) brightness(1);
}

.flag-shimmer {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg,
      transparent 40%,
      rgba(8, 16, 30, 0.7) 100%);
  pointer-events: none;
}

.card-body {
  padding: 1.1rem 1.2rem 0.6rem;
  flex: 1;
}

.country-name {
  font-family: 'Syne', sans-serif;
  font-size: 1.15rem;
  font-weight: 800;
  color: #e2eaf5;
  letter-spacing: -0.02em;
  margin-bottom: 0.85rem;
  line-height: 1.2;
}

.meta {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.meta-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.meta-icon {
  width: 13px;
  height: 13px;
  color: #64ffda;
  opacity: 0.6;
  flex-shrink: 0;
}

.meta-label {
  font-family: 'Space Mono', monospace;
  font-size: 0.62rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #445566;
  flex-shrink: 0;
}

.meta-value {
  font-family: 'Space Mono', monospace;
  font-size: 0.75rem;
  color: #8899bb;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0.8rem 1.2rem 1.2rem;
  padding: 0.6rem 0.9rem;
  background: rgba(100, 255, 218, 0.05);
  border: 1px solid rgba(100, 255, 218, 0.14);
  border-radius: 8px;
  text-decoration: none;
  color: #64ffda;
  font-family: 'Space Mono', monospace;
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  transition: background 0.2s, border-color 0.2s, gap 0.2s;
  gap: 0.5rem;
}

.card-link:hover {
  background: rgba(100, 255, 218, 0.12);
  border-color: rgba(100, 255, 218, 0.35);
}

.arrow-icon {
  width: 15px;
  height: 15px;
  transition: transform 0.25s ease;
  flex-shrink: 0;
}

.card-link:hover .arrow-icon {
  transform: translateX(4px);
}

.corner-glow {
  position: absolute;
  top: -30px;
  right: -30px;
  width: 90px;
  height: 90px;
  background: radial-gradient(circle, rgba(100, 255, 218, 0.08) 0%, transparent 70%);
  pointer-events: none;
  transition: opacity 0.3s;
  opacity: 0;
}

.card:hover .corner-glow {
  opacity: 1;
}
</style>