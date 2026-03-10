<script setup>
const emit = defineEmits(["filtrar"])
</script>

<template>
  <div class="select-wrapper">
    <svg class="icon-region" viewBox="0 0 20 20" fill="none">
      <path d="M10 2C5.58 2 2 5.58 2 10s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8z" stroke="currentColor" stroke-width="1.5" />
      <path d="M2 10h16M10 2c-2.5 2.5-3 5.5-3 8s.5 5.5 3 8M10 2c2.5 2.5 3 5.5 3 8s-.5 5.5-3 8" stroke="currentColor"
        stroke-width="1.5" />
    </svg>

    <select class="region-select" @change="emit('filtrar', $event.target.value)">
      <option value="">Todas las regiones</option>
      <option value="Asia">Asia</option>
      <option value="Europa">Europa</option>
      <option value="África">África</option>
      <option value="América">América</option>
      <option value="Oceanía">Oceanía</option>
    </select>

    <svg class="icon-chevron" viewBox="0 0 16 16" fill="none">
      <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
    </svg>

  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap');

.select-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0;
}

.icon-region {
  position: absolute;
  left: 0.9rem;
  width: 16px;
  height: 16px;
  color: #64ffda;
  opacity: 0.5;
  pointer-events: none;
  z-index: 1;
  transition: opacity 0.2s;
}

.select-wrapper:focus-within .icon-region {
  opacity: 1;
}

.region-select {
  appearance: none;
  -webkit-appearance: none;
  background: rgba(6, 13, 26, 0.85);
  border: 1px solid rgba(100, 255, 218, 0.18);
  border-radius: 10px;
  color: #8899aa;
  font-family: 'Space Mono', monospace;
  font-size: 0.78rem;
  letter-spacing: 0.05em;
  padding: 0.75rem 2.6rem 0.75rem 2.5rem;
  cursor: pointer;
  outline: none;
  min-width: 200px;
  transition: border-color 0.25s, box-shadow 0.25s, color 0.2s, background 0.25s;
  backdrop-filter: blur(8px);
}

.region-select:hover {
  border-color: rgba(100, 255, 218, 0.32);
  color: #c8d8e8;
}

.region-select:focus {
  border-color: rgba(100, 255, 218, 0.55);
  background: rgba(6, 13, 26, 0.97);
  color: #ddeeff;
  box-shadow:
    0 0 0 3px rgba(100, 255, 218, 0.07),
    0 0 20px rgba(100, 255, 218, 0.07);
}

.region-select option {
  background: #0d1b2e;
  color: #c8d8e8;
  font-family: 'Space Mono', monospace;
  padding: 0.5rem;
}

.icon-chevron {
  position: absolute;
  right: 0.85rem;
  width: 14px;
  height: 14px;
  color: #64ffda;
  opacity: 0.45;
  pointer-events: none;
  transition: opacity 0.2s, transform 0.25s ease;
}

.select-wrapper:focus-within .icon-chevron {
  opacity: 1;
  transform: rotate(180deg);
}
</style>