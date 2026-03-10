<template>
    <nav class="navbar">
        <div class="navbar-inner">
            <div class="brand">
                <div class="globe-icon">
                    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="20" cy="20" r="17" stroke="#64ffda" stroke-width="1.5" />
                        <ellipse cx="20" cy="20" rx="8" ry="17" stroke="#64ffda" stroke-width="1.5" />
                        <line x1="3" y1="20" x2="37" y2="20" stroke="#64ffda" stroke-width="1.5" />
                        <line x1="5" y1="13" x2="35" y2="13" stroke="#64ffda" stroke-width="1" stroke-dasharray="2 2" />
                        <line x1="5" y1="27" x2="35" y2="27" stroke="#64ffda" stroke-width="1" stroke-dasharray="2 2" />
                    </svg>
                </div>
                <div class="brand-text">
                    <span class="brand-label">EXPLORADOR</span>
                    <span class="brand-title">de Países</span>
                </div>
            </div>
        </div>
        <div class="navbar-line"></div>
    </nav>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Space+Mono:wght@400;700&display=swap');

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.navbar {
    background: #060d1a;
    position: sticky;
    top: 0;
    z-index: 100;
    padding: 0 2rem;
    border-bottom: 1px solid rgba(100, 255, 218, 0.08);
}

.navbar-inner {
    max-width: 1280px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 68px;
    gap: 2rem;
}

.brand {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    text-decoration: none;
    flex-shrink: 0;
}

.globe-icon {
    width: 40px;
    height: 40px;
    animation: spin 18s linear infinite;
    filter: drop-shadow(0 0 6px rgba(100, 255, 218, 0.4));
}

@keyframes spin {
    from {
        transform: rotateY(0deg);
    }

    to {
        transform: rotateY(360deg);
    }
}

.brand-text {
    display: flex;
    flex-direction: column;
    line-height: 1;
}

.brand-label {
    font-family: 'Space Mono', monospace;
    font-size: 0.6rem;
    letter-spacing: 0.25em;
    color: #64ffda;
    font-weight: 700;
}

.brand-title {
    font-family: 'Syne', sans-serif;
    font-size: 1.25rem;
    font-weight: 800;
    color: #e2eaf5;
    letter-spacing: -0.02em;
    margin-top: 2px;
}
</style>