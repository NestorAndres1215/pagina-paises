<script setup>
defineProps({
  modelo: String
})

const emit = defineEmits(["buscar"])
</script>

<template>
  <div class="search-wrapper">
    <div class="search-container" :class="{ focused: isFocused }">

      <!-- Icono lupa -->
      <svg class="icon-search" viewBox="0 0 24 24" fill="none">
        <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" stroke-width="1.8"/>
        <path d="M15.5 15.5L20 20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </svg>

      <input
        type="text"
        class="search-input"
        placeholder="Buscar país, capital, región..."
        :value="modelo"
        @input="emit('buscar', $event.target.value)"
        @focus="isFocused = true"
        @blur="isFocused = false"
      />

      <!-- Botón limpiar -->
      <button
        v-if="modelo"
        class="btn-clear"
        @click="emit('buscar', '')"
        aria-label="Limpiar"
      >
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      </button>

    </div>


  </div>
</template>

<script>
export default {
  data() {
    return { isFocused: false }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap');

.search-wrapper {
  position: relative;
  width: 100%;
  max-width: 560px;
  margin: 0 auto;
}

.search-container {
  position: relative;
  display: flex;
  align-items: center;
  background: rgba(6, 13, 26, 0.8);
  border: 1px solid rgba(100, 255, 218, 0.18);
  border-radius: 10px;
  padding: 0 1rem;
  gap: 0.65rem;
  transition: border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
  backdrop-filter: blur(8px);
  overflow: hidden;
}

.search-container.focused,
.search-container:focus-within {
  border-color: rgba(100, 255, 218, 0.55);
  background: rgba(6, 13, 26, 0.95);
  box-shadow:
    0 0 0 3px rgba(100, 255, 218, 0.07),
    0 0 24px rgba(100, 255, 218, 0.08);
}

/* Línea glow interna al hacer focus */
.search-container::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 10px;
  background: linear-gradient(135deg, rgba(100,255,218,0.04) 0%, transparent 60%);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.3s;
}

.search-container:focus-within::before {
  opacity: 1;
}

/* ICONO LUPA */
.icon-search {
  width: 18px;
  height: 18px;
  color: #64ffda;
  opacity: 0.55;
  flex-shrink: 0;
  transition: opacity 0.2s;
}

.search-container:focus-within .icon-search {
  opacity: 1;
}

/* INPUT */
.search-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #ddeeff;
  font-family: 'Space Mono', monospace;
  font-size: 0.82rem;
  letter-spacing: 0.03em;
  padding: 0.85rem 0;
  min-width: 0;
}

.search-input::placeholder {
  color: #334455;
  font-style: italic;
}

/* BOTÓN LIMPIAR */
.btn-clear {
  background: rgba(100, 255, 218, 0.08);
  border: 1px solid rgba(100, 255, 218, 0.2);
  border-radius: 5px;
  cursor: pointer;
  padding: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.2s, border-color 0.2s, transform 0.15s;
  color: #64ffda;
}

.btn-clear svg {
  width: 12px;
  height: 12px;
}

.btn-clear:hover {
  background: rgba(100, 255, 218, 0.18);
  border-color: rgba(100, 255, 218, 0.45);
  transform: scale(1.1);
}

/* ATAJO TECLADO */
.kbd-hint {
  flex-shrink: 0;
  display: flex;
  align-items: center;
}

kbd {
  font-family: 'Space Mono', monospace;
  font-size: 0.65rem;
  color: #445566;
  background: rgba(100, 255, 218, 0.05);
  border: 1px solid rgba(100, 255, 218, 0.12);
  border-radius: 4px;
  padding: 2px 6px;
  line-height: 1.4;
  letter-spacing: 0;
}

/* LÍNEA DE ESCANEO */
.scan-line {
  position: absolute;
  bottom: -1px;
  left: 0;
  height: 2px;
  width: 0%;
  background: linear-gradient(to right, transparent, #64ffda, transparent);
  border-radius: 2px;
  transition: width 0s;
  pointer-events: none;
}

.search-container:focus-within ~ .scan-line {
  animation: scan 0.4s ease forwards;
}

@keyframes scan {
  from { width: 0%; left: 0; }
  to   { width: 100%; left: 0; }
}
</style>