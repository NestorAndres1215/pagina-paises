<script setup>
import { useRoute, useRouter } from "vue-router"
import { obtenerPaisPorNombre } from "../services/paisService"

const route  = useRoute()
const router = useRouter()
const pais   = obtenerPaisPorNombre(route.params.nombre)

const formatPoblacion = (n) =>
  new Intl.NumberFormat("es-ES").format(n)
</script>

<template>
  <div class="page">

    <!-- Fondos decorativos -->
    <div class="bg-grid"></div>
    <div class="bg-glow"></div>

    <div class="hero-flag" :style="{ backgroundImage: `url(${pais?.bandera?.url})` }">
      <div class="hero-overlay"></div>
    </div>

    <div v-if="pais" class="content">

      <button class="btn-back" @click="router.back()">
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M10 3L5 8l5 5" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Volver
      </button>

      <div class="detail-card">
        <div class="card-header">
          <img :src="pais.bandera.url" :alt="`Bandera de ${pais.nombre}`" class="flag-badge"/>
          <div>
            <div class="eyebrow">
              <span class="dot"></span>{{ pais.region }}
            </div>
            <h1 class="country-title">{{ pais.nombre }}</h1>
            <p class="subregion">{{ pais.subRegion }}</p>
          </div>
        </div>

        <div class="divider"></div>
        <div class="data-grid">

          <div class="data-item">
            <svg viewBox="0 0 16 16" fill="none" class="data-icon">
              <path d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6c0 3.5 4.5 8.5 4.5 8.5S12.5 9.5 12.5 6c0-2.5-2-4.5-4.5-4.5z"
                stroke="currentColor" stroke-width="1.4"/>
              <circle cx="8" cy="6" r="1.5" stroke="currentColor" stroke-width="1.4"/>
            </svg>
            <span class="data-label">Capital</span>
            <span class="data-value">{{ pais.capital }}</span>
          </div>

          <div class="data-item">
            <svg viewBox="0 0 16 16" fill="none" class="data-icon">
              <path d="M2 5l6-3 6 3v6l-6 3-6-3V5z" stroke="currentColor" stroke-width="1.4"/>
            </svg>
            <span class="data-label">Población</span>
            <span class="data-value highlight">{{ formatPoblacion(pais.poblacion) }}</span>
          </div>

          <div class="data-item">
            <svg viewBox="0 0 16 16" fill="none" class="data-icon">
              <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.4"/>
              <path d="M8 4v4l3 2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
            </svg>
            <span class="data-label">Zona Horaria</span>
            <span class="data-value">{{ pais.zonaHoraria }}</span>
          </div>

          <div class="data-item">
            <svg viewBox="0 0 16 16" fill="none" class="data-icon">
              <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.4"/>
              <path d="M5 8c0-1.7 1.3-3 3-3s3 1.3 3 3-1.3 3-3 3" stroke="currentColor" stroke-width="1.4"/>
              <path d="M8 5v6M5 8h6" stroke="currentColor" stroke-width="1.2" stroke-dasharray="1.5 1.5"/>
            </svg>
            <span class="data-label">Moneda</span>
            <span class="data-value">{{ pais.moneda }}</span>
          </div>

          <div class="data-item">
            <svg viewBox="0 0 16 16" fill="none" class="data-icon">
              <path d="M8 2a6 6 0 100 12A6 6 0 008 2z" stroke="currentColor" stroke-width="1.4"/>
              <path d="M8 2c-1.5 2-2 4-2 6s.5 4 2 6M8 2c1.5 2 2 4 2 6s-.5 4-2 6M2 8h12"
                stroke="currentColor" stroke-width="1.4"/>
            </svg>
            <span class="data-label">Gentilicio</span>
            <span class="data-value">{{ pais.gentilicio }}</span>
          </div>

          <div class="data-item">
            <svg viewBox="0 0 16 16" fill="none" class="data-icon">
              <path d="M3 4h10M3 8h6M3 12h8" stroke="currentColor" stroke-width="1.5"
                stroke-linecap="round"/>
            </svg>
            <span class="data-label">Idiomas</span>
            <span class="data-value">{{ pais.idiomas.join(", ") }}</span>
          </div>

        </div>

        <div class="tags">
          <span
            v-for="idioma in pais.idiomas"
            :key="idioma"
            class="tag"
          >{{ idioma }}</span>
        </div>

      </div>
    </div>
    <div v-else class="not-found">
      <p class="nf-title">País no encontrado</p>
      <router-link to="/" class="btn-back">← Volver al inicio</router-link>
    </div>

  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Syne:ital,wght@0,700;0,800;1,800&family=Space+Mono:wght@400&display=swap');

.page {
  position: relative;
  min-height: 100vh;
  background: #060d1a;
  overflow: hidden;
}

.bg-grid {
  position: fixed;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(100,255,218,0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(100,255,218,0.025) 1px, transparent 1px);
  background-size: 48px 48px;
  z-index: 0;
}

.bg-glow {
  position: fixed;
  width: 600px;
  height: 600px;
  top: -200px;
  right: -200px;
  border-radius: 50%;
  background: rgba(100,255,218,0.04);
  filter: blur(100px);
  pointer-events: none;
  z-index: 0;
}

.hero-flag {
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 340px;
  background-size: cover;
  background-position: center;
  z-index: 0;
  filter: saturate(0.5) brightness(0.35);
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 40%, #060d1a 100%);
}

.content {
  position: relative;
  z-index: 1;
  max-width: 820px;
  margin: 0 auto;
  padding: 2rem 1.5rem 5rem;
}

.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: 'Space Mono', monospace;
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #64ffda;
  background: rgba(100,255,218,0.06);
  border: 1px solid rgba(100,255,218,0.18);
  border-radius: 8px;
  padding: 0.55rem 1rem;
  cursor: pointer;
  text-decoration: none;
  transition: background 0.2s, border-color 0.2s, transform 0.2s;
  margin-bottom: 2rem;
}

.btn-back svg {
  width: 14px;
  height: 14px;
  transition: transform 0.2s;
}

.btn-back:hover {
  background: rgba(100,255,218,0.12);
  border-color: rgba(100,255,218,0.4);
  transform: translateX(-3px);
}

.btn-back:hover svg {
  transform: translateX(-2px);
}

.detail-card {
  background: rgba(8,16,30,0.88);
  border: 1px solid rgba(100,255,218,0.12);
  border-radius: 16px;
  padding: 2rem 2rem 1.8rem;
  backdrop-filter: blur(14px);
  box-shadow: 0 24px 64px rgba(0,0,0,0.5);
  animation: fadeUp 0.5s ease both;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

.card-header {
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.flag-badge {
  width: 110px;
  height: 72px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid rgba(100,255,218,0.15);
  box-shadow: 0 4px 20px rgba(0,0,0,0.4);
  flex-shrink: 0;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: 'Space Mono', monospace;
  font-size: 0.65rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #64ffda;
  opacity: 0.8;
  margin-bottom: 0.35rem;
}

.dot {
  width: 5px;
  height: 5px;
  background: #64ffda;
  border-radius: 50%;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%,100% { opacity:1; transform:scale(1); }
  50%      { opacity:.4; transform:scale(.7); }
}

.country-title {
  font-family: 'Syne', sans-serif;
  font-size: clamp(1.6rem, 4vw, 2.4rem);
  font-weight: 800;
  color: #e2eaf5;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

.subregion {
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  color: #445566;
  letter-spacing: 0.08em;
  margin-top: 0.3rem;
}

.divider {
  height: 1px;
  background: linear-gradient(to right, rgba(100,255,218,0.2), transparent);
  margin-bottom: 1.5rem;
}

.data-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 0.6rem;
  margin-bottom: 1.5rem;
}

.data-item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background: rgba(100,255,218,0.03);
  border: 1px solid rgba(100,255,218,0.08);
  border-radius: 9px;
  padding: 0.7rem 0.9rem;
  transition: border-color 0.2s, background 0.2s;
}

.data-item:hover {
  border-color: rgba(100,255,218,0.2);
  background: rgba(100,255,218,0.06);
}

.data-icon {
  width: 14px;
  height: 14px;
  color: #64ffda;
  opacity: 0.55;
  flex-shrink: 0;
}

.data-label {
  font-family: 'Space Mono', monospace;
  font-size: 0.6rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #445566;
  flex-shrink: 0;
  min-width: 60px;
}

.data-value {
  font-family: 'Space Mono', monospace;
  font-size: 0.75rem;
  color: #8899bb;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.data-value.highlight {
  color: #64ffda;
  font-weight: 700;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  font-family: 'Space Mono', monospace;
  font-size: 0.65rem;
  letter-spacing: 0.08em;
  color: #64ffda;
  background: rgba(100,255,218,0.06);
  border: 1px solid rgba(100,255,218,0.18);
  border-radius: 20px;
  padding: 0.3rem 0.75rem;
}

.not-found {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 1rem;
}

.nf-title {
  font-family: 'Syne', sans-serif;
  font-size: 1.5rem;
  color: #445566;
}
</style>