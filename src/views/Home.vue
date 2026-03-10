<script setup>
import { ref } from "vue"

import Buscador from "../components/Buscador.vue"
import FiltroRegion from "../components/FiltroRegion.vue"
import PaisCard from "../components/PaisCard.vue"

import {
  obtenerPaises,
  buscarPais,
  filtrarPorRegion
} from "../services/paisService"

const paises = ref(obtenerPaises())

const buscar = (texto) => {
  paises.value = buscarPais(texto)
}

const filtrar = (region) => {
  paises.value = region === "" ? obtenerPaises() : filtrarPorRegion(region)
}
</script>

<template>
  <div class="page">
    <div class="bg-grid"></div>
    <div class="bg-glow bg-glow--1"></div>
    <div class="bg-glow bg-glow--2"></div>
    <header class="page-header">
      <div class="header-eyebrow">
        <span class="dot"></span>
        <span>{{ paises.length }} países encontrados</span>
      </div>
      <h1 class="page-title">Lista de <em>Países</em></h1>
    </header>
    <div class="controls">
      <Buscador @buscar="buscar" class="control-search" />
      <FiltroRegion @filtrar="filtrar" class="control-filter" />
    </div>
    <div v-if="paises.length > 0" class="grid">
      <PaisCard v-for="(pais, i) in paises" :key="pais.nombre" :pais="pais" :style="{ animationDelay: `${i * 40}ms` }"
        class="card-animated" />
    </div>
    <div v-else class="empty-state">
      <svg viewBox="0 0 64 64" fill="none" class="empty-icon">
        <circle cx="32" cy="32" r="28" stroke="currentColor" stroke-width="1.5" />
        <path d="M4 32h56M32 4c-8 8-10 18-10 28s2 20 10 28M32 4c8 8 10 18 10 28s-2 20-10 28" stroke="currentColor"
          stroke-width="1.5" />
        <path d="M20 48l8-8M44 20l-8 8M20 20l24 24" stroke="#64ffda" stroke-width="2" stroke-linecap="round" />
      </svg>
      <p class="empty-title">Sin resultados</p>
      <p class="empty-sub">Intenta con otro nombre o región</p>
    </div>

  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Syne:ital,wght@0,700;0,800;1,800&family=Space+Mono:wght@400&display=swap');

.page {
  position: relative;
  min-height: 100vh;
  background: #060d1a;
  padding: 3rem 2rem 5rem;
  margin: 0 auto;
  overflow: hidden;
}

.bg-grid {
  position: fixed;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(100, 255, 218, 0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(100, 255, 218, 0.025) 1px, transparent 1px);
  background-size: 48px 48px;
  z-index: 0;
}

.bg-glow {
  position: fixed;
  border-radius: 50%;
  pointer-events: none;
  filter: blur(90px);
  z-index: 0;
}

.bg-glow--1 {
  width: 500px;
  height: 500px;
  top: -150px;
  left: -150px;
  background: rgba(100, 255, 218, 0.04);
}

.bg-glow--2 {
  width: 400px;
  height: 400px;
  bottom: 0;
  right: -100px;
  background: rgba(56, 130, 246, 0.04);
}

/* ── HEADER ── */
.page-header {
  position: relative;
  z-index: 1;
  margin-bottom: 2.5rem;
}

.header-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #64ffda;
  margin-bottom: 0.6rem;
  opacity: 0.75;
}

.dot {
  width: 6px;
  height: 6px;
  background: #64ffda;
  border-radius: 50%;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {

  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }

  50% {
    opacity: 0.4;
    transform: scale(0.7);
  }
}

.page-title {
  font-family: 'Syne', sans-serif;
  font-size: clamp(2rem, 5vw, 3.2rem);
  font-weight: 800;
  color: #e2eaf5;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

.page-title em {
  font-style: italic;
  color: #64ffda;
}

/* ── CONTROLES ── */
.controls {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
  margin-bottom: 2.5rem;
}

.control-search {
  flex: 1;
  min-width: 260px;
}

/* ── GRID ── */
.grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1.25rem;
}

.card-animated {
  animation: fadeUp 0.45s ease both;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(18px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ── ESTADO VACÍO ── */
.empty-state {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 5rem 2rem;
  text-align: center;
  gap: 0.75rem;
}

.empty-icon {
  width: 72px;
  height: 72px;
  color: #223344;
  margin-bottom: 0.5rem;
}

.empty-title {
  font-family: 'Syne', sans-serif;
  font-size: 1.3rem;
  font-weight: 700;
  color: #445566;
}

.empty-sub {
  font-family: 'Space Mono', monospace;
  font-size: 0.72rem;
  color: #2a3a4a;
  letter-spacing: 0.05em;
}
</style>