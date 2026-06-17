/* ==========================================================================
   AMUL KOOL ROSE - CORE INTERACTIVE ENGINE
   ========================================================================== */

import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Configuration Constants
const TOTAL_FRAMES = 235;
const FRAMES_DIR = '/frames/';
const FRAME_FILE_PREFIX = 'ezgif-frame-';
const FRAME_EXTENSION = '.jpg';

// Core State Variables
let images = [];
let loadedCount = 0;
let currentFrameIndex = 1;
let canvas, context;

// Generate URLs for all frames
const getFrameUrl = (index) => {
  const paddedIndex = String(index).padStart(3, '0');
  return `${FRAMES_DIR}${FRAME_FILE_PREFIX}${paddedIndex}${FRAME_EXTENSION}`;
};

// --------------------------------------------------------------------------
// 1. LIQUID PRELOADER & APPLICATION LAUNCHER
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  canvas = document.getElementById('animation-canvas');
  context = canvas.getContext('2d');
  
  // Begin Preloading Images
  preloadFrames();
});

function preloadFrames() {
  const progressBar = document.getElementById('progress-bar');
  const progressPercentage = document.getElementById('progress-percentage');
  const loaderSubtitle = document.querySelector('.loader-subtitle');
  
  for (let i = 1; i <= TOTAL_FRAMES; i++) {
    const img = new Image();
    img.src = getFrameUrl(i);
    
    img.onload = () => {
      loadedCount++;
      const percent = Math.floor((loadedCount / TOTAL_FRAMES) * 100);
      
      // Update UI Progress Bar
      if (progressBar) progressBar.style.width = `${percent}%`;
      if (progressPercentage) progressPercentage.textContent = `${percent}%`;
      
      // Fun dynamic brand subtitles
      if (loaderSubtitle) {
        if (percent < 20) loaderSubtitle.textContent = "Chilling the Milk...";
        else if (percent < 45) loaderSubtitle.textContent = "Whisking Sweet Cream...";
        else if (percent < 70) loaderSubtitle.textContent = "Extracting Organic Damask Petals...";
        else if (percent < 90) loaderSubtitle.textContent = "Homogenizing the Liquid Vortex...";
        else loaderSubtitle.textContent = "Serving Ice-Cold Kool...";
      }
      
      if (loadedCount === TOTAL_FRAMES) {
        launchApp();
      }
    };
    
    img.onerror = () => {
      console.warn(`Failed to load frame asset: ${getFrameUrl(i)}`);
      loadedCount++;
      if (loadedCount === TOTAL_FRAMES) {
        launchApp();
      }
    };
    
    images.push(img);
  }
}

function launchApp() {
  // Fade out loader
  const loader = document.getElementById('loader-wrapper');
  if (loader) {
    loader.classList.add('fade-out');
  }
  
  // Initialize canvas sizes
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  // Initialize particle drifting environment
  spawnPetalsAndBubbles();
  
  // Start the automatic intro animation sequence
  playIntroAnimation();
  
  // Register Interactive Features
  setupNavbarScroll();
  setupMobileMenu();
  setupInteractiveForm();
  setupFlavorSelectionLinkage();
  
  // Custom Redesign Components
  setupCard3DTilt();
  updateVisualizerBottle('Rose'); // Initialize live preview
  
  // Setup Premium Cinematic Additions
  setupCursorGlow();
  setupCinematicScrollReveals();
}

// --------------------------------------------------------------------------
// 2. CANVAS RENDERING ENGINE (OBJECT-FIT COVER STYLE)
// --------------------------------------------------------------------------
function resizeCanvas() {
  if (!canvas || !context) return;
  
  canvas.width = 1280;
  canvas.height = 720;
  
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  
  renderFrame(currentFrameIndex);
}

function renderFrame(index) {
  const img = images[index - 1];
  if (!img || !context || !canvas) return;
  
  context.clearRect(0, 0, 1280, 720);
  
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  
  context.drawImage(img, 0, 0, 1280, 720);
}

// --------------------------------------------------------------------------
// 3. INTRO ANIMATION PLAYBACK ENGINE (AUTO-PLAY ON LAUNCH)
// --------------------------------------------------------------------------
let animPlaying = false;

function playIntroAnimation() {
  if (animPlaying) return;
  animPlaying = true;
  
  currentFrameIndex = 1;
  renderFrame(currentFrameIndex);
  
  let lastTime = 0;
  const fps = 32; // Perfect speed to watch the splash merge and form the bottle (~7.3s)
  const frameInterval = 1000 / fps;
  
  function animate(timestamp) {
    if (!animPlaying) return;
    
    if (!lastTime) lastTime = timestamp;
    const elapsed = timestamp - lastTime;
    
    if (elapsed >= frameInterval) {
      lastTime = timestamp - (elapsed % frameInterval);
      
      currentFrameIndex++;
      if (currentFrameIndex > TOTAL_FRAMES) {
        currentFrameIndex = 1;
      }
      
      renderFrame(currentFrameIndex);
      updateStoryOverlays(currentFrameIndex);
    }
    
    requestAnimationFrame(animate);
  }
  
  requestAnimationFrame(animate);
}

function updateStoryOverlays(frame) {
  const cards = [
    document.getElementById('story-card-1'),
    document.getElementById('story-card-2'),
    document.getElementById('story-card-3'),
    document.getElementById('story-card-4')
  ];
  
  let activeIndex = 0;
  let fillPercent = 0;
  
  if (frame < 55) {
    activeIndex = 0;
    fillPercent = ((frame - 1) / 54) * 100;
  } else if (frame < 115) {
    activeIndex = 1;
    fillPercent = ((frame - 55) / 60) * 100;
  } else if (frame < 175) {
    activeIndex = 2;
    fillPercent = ((frame - 115) / 60) * 100;
  } else {
    activeIndex = 3;
    fillPercent = Math.min(100, ((frame - 175) / 60) * 100);
  }
  
  cards.forEach((card, index) => {
    if (!card) return;
    
    if (index === activeIndex) {
      card.classList.add('active');
      const barFill = card.querySelector('.story-indicator-bar .fill');
      if (barFill) barFill.style.width = `${fillPercent}%`;
    } else {
      card.classList.remove('active');
      const barFill = card.querySelector('.story-indicator-bar .fill');
      if (barFill) barFill.style.width = '0%';
    }
  });
}

// --------------------------------------------------------------------------
// 4. FLOATING PARTICLES Drift Environment
// --------------------------------------------------------------------------
function spawnPetalsAndBubbles() {
  const container = document.getElementById('floating-petals-container');
  if (!container) return;
  
  setInterval(() => {
    if (document.hidden) return;
    if (container.children.length > 35) return;
    
    const petal = document.createElement('div');
    petal.className = 'rose-petal';
    
    const size = Math.random() * 16 + 8;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${Math.random() * 10 + 10}s`;
    petal.style.opacity = `${Math.random() * 0.5 + 0.4}`;
    
    petal.style.borderRadius = Math.random() > 0.5 ? '50% 0 50% 50%' : '0 50% 50% 50%';
    
    container.appendChild(petal);
    setTimeout(() => petal.remove(), 20000);
  }, 1200);
  
  setInterval(() => {
    if (document.hidden) return;
    if (container.children.length > 35) return;
    
    const bubble = document.createElement('div');
    bubble.className = 'milk-bubble';
    
    const size = Math.random() * 6 + 3;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${Math.random() * 100}%`;
    bubble.style.animationDuration = `${Math.random() * 8 + 6}s`;
    
    container.appendChild(bubble);
    setTimeout(() => bubble.remove(), 14000);
  }, 1800);
}

// --------------------------------------------------------------------------
// 5. REDESIGN COMPONENT: INGREDIENTS INTERACTIVE ACCORDION
// --------------------------------------------------------------------------
// 6. REDESIGN COMPONENT: CARDS 3D COORDINATE PARALLAX (FLAVORS & INGREDIENTS)
// --------------------------------------------------------------------------
function setupCard3DTilt() {
  const cards = document.querySelectorAll('.flavor-card, .ingredient-3d-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Translate to rotations (-12 to 12 degrees max)
      const rotateX = ((centerY - y) / centerY) * 12;
      const rotateY = ((x - centerX) / centerX) * 12;
      
      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        transformPerspective: 1200,
        ease: "power2.out",
        duration: 0.4
      });
      
      // Float inner elements using their custom depth variables
      const depthItems = card.querySelectorAll('[data-depth]');
      depthItems.forEach(item => {
        const depth = parseFloat(item.getAttribute('data-depth')) || 0.2;
        const moveX = ((x - centerX) / centerX) * (depth * 30);
        const moveY = ((y - centerY) / centerY) * (depth * 30);
        
        gsap.to(item, {
          x: moveX,
          y: moveY,
          z: depth * 55,
          ease: "power2.out",
          duration: 0.4
        });
      });
    });
    
    card.addEventListener('mouseleave', () => {
      // Smooth reset back to flat baseline
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        ease: "power2.out",
        duration: 0.6
      });
      
      const depthItems = card.querySelectorAll('[data-depth]');
      depthItems.forEach(item => {
        gsap.to(item, {
          x: 0,
          y: 0,
          z: 0,
          ease: "power2.out",
          duration: 0.6
        });
      });
    });
  });
}

// --------------------------------------------------------------------------
// 7. CUSTOM BOTTLE CUSTOMIZER & FLAVOR CONFIG MAP
// --------------------------------------------------------------------------
const flavorData = {
  'Rose': {
    cap: '#E91E63',
    liquid: '#FFE5E8',
    liquidTop: '#FFA2B6',
    text: 'Rose',
    sub: 'DAMASK SYRUP EXTRACT',
    glow: 'radial-gradient(circle, rgba(233, 30, 99, 0.28) 0%, rgba(233, 30, 99, 0) 70%)',
    particle: '#E91E63',
    rgb: '233, 30, 99'
  },
  'Kesar': {
    cap: '#FFB300',
    liquid: '#FFF4D4',
    liquidTop: '#FFE28A',
    text: 'Kesar',
    sub: 'ROYAL SAFFRON INFUSION',
    glow: 'radial-gradient(circle, rgba(255, 179, 0, 0.28) 0%, rgba(255, 179, 0, 0) 70%)',
    particle: '#FFB300',
    rgb: '255, 179, 0'
  },
  'Badam': {
    cap: '#8D6E63',
    liquid: '#F3ECE2',
    liquidTop: '#E6D6C3',
    text: 'Badam',
    sub: 'ROASTED ALMOND BITS',
    glow: 'radial-gradient(circle, rgba(141, 110, 99, 0.28) 0%, rgba(141, 110, 99, 0) 70%)',
    particle: '#8D6E63',
    rgb: '141, 110, 99'
  },
  'Coco': {
    cap: '#3E2723',
    liquid: '#E3D5CA',
    liquidTop: '#D5C3B2',
    text: 'Coco',
    sub: 'RICH INDULGENT COCOA',
    glow: 'radial-gradient(circle, rgba(62, 39, 35, 0.28) 0%, rgba(62, 39, 35, 0) 70%)',
    particle: '#3E2723',
    rgb: '62, 39, 35'
  }
};

function updateVisualizerBottle(flavor) {
  const data = flavorData[flavor];
  if (!data) return;
  
  // Transition cap & liquid colors inside the SVG
  gsap.to('#preview-cap', { fill: data.cap, duration: 0.6, ease: "power2.out" });
  gsap.to('#preview-liquid', { fill: data.liquid, duration: 0.6, ease: "power2.out" });
  gsap.to('#preview-liquid-top', { fill: data.liquidTop, duration: 0.6, ease: "power2.out" });
  
  // Spectacular squash-and-stretch fluid slosh bounce
  const bottleEl = document.querySelector('.live-preview-bottle-svg');
  if (bottleEl) {
    gsap.fromTo(bottleEl, 
      { scaleX: 1.08, scaleY: 0.92, transformOrigin: "bottom center" },
      { scaleX: 1, scaleY: 1, duration: 1.0, ease: "elastic.out(1.25, 0.4)", clearProps: "transform" }
    );
  }
  
  // Update visualizer label text
  const tText = document.getElementById('preview-flavor-text');
  const tSub = document.getElementById('preview-flavor-subtitle');
  if (tText) {
    tText.textContent = data.text;
    tText.style.fill = data.cap;
  }
  if (tSub) tSub.textContent = data.sub;
  
  // Transition backlight neon radial wash
  const backlight = document.querySelector('.chamber-backlight');
  if (backlight) {
    backlight.style.background = data.glow;
    backlight.style.boxShadow = `0 0 50px rgba(${data.rgb}, 0.25)`;
  }
  
  // Inject radio color context to checkout card border glows
  const checkoutCard = document.getElementById('checkout-container-card');
  if (checkoutCard) {
    checkoutCard.style.setProperty('--active-flavor-rgb', data.rgb);
  }
  
  // Trigger customizer chamber bubbles
  triggerVisualizerBubbles(data.particle);
}

function triggerVisualizerBubbles(color) {
  const emitter = document.getElementById('chamber-emitter');
  if (!emitter) return;
  
  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      const bubble = document.createElement('div');
      bubble.className = 'visualizer-particle';
      bubble.style.setProperty('--particle-bg', color);
      
      const size = Math.random() * 8 + 4; // 4px to 12px
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      bubble.style.left = `${Math.random() * 80 + 10}%`;
      bubble.style.animationDuration = `${Math.random() * 2 + 2}s`;
      
      emitter.appendChild(bubble);
      setTimeout(() => bubble.remove(), 4000);
    }, i * 140);
  }
}

// --------------------------------------------------------------------------
// 8. TACTILE ORDER FORM & COMPLEX CONFETTI/PETALS physics
// --------------------------------------------------------------------------
function setupInteractiveForm() {
  const checkoutCard = document.getElementById('checkout-container-card');
  const successCard = document.getElementById('checkout-success-card');
  const form = document.getElementById('checkout-form');
  
  const minusBtn = document.getElementById('qty-minus');
  const plusBtn = document.getElementById('qty-plus');
  const qtyInput = document.getElementById('order-quantity');
  
  if (!minusBtn || !plusBtn || !qtyInput) return;
  
  minusBtn.addEventListener('click', () => {
    let currentVal = parseInt(qtyInput.value) || 1;
    if (currentVal > 1) qtyInput.value = currentVal - 1;
  });
  
  plusBtn.addEventListener('click', () => {
    let currentVal = parseInt(qtyInput.value) || 1;
    if (currentVal < 12) qtyInput.value = currentVal + 1;
  });
  
  // Radio option click synchronizer
  const radioOptions = document.querySelectorAll('.radio-option');
  
  radioOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      radioOptions.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      const input = opt.querySelector('input[type="radio"]');
      if (input) {
        input.checked = true;
        updateVisualizerBottle(input.value);
      }
    });
  });
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const userNameInput = document.getElementById('cust-name');
      const selectedFlavorInput = document.querySelector('input[name="order-flavor"]:checked');
      
      const userName = userNameInput ? userNameInput.value : 'Friend';
      const flavorName = selectedFlavorInput ? selectedFlavorInput.value : 'Rose';
      
      const namePlaceholder = document.getElementById('success-user-name');
      const flavorPlaceholder = document.getElementById('success-flavor-name');
      if (namePlaceholder) namePlaceholder.textContent = userName;
      if (flavorPlaceholder) flavorPlaceholder.textContent = `Amul Kool ${flavorName}`;
      
      // Play 3D flip card animation
      if (checkoutCard && successCard) {
        checkoutCard.classList.add('hidden');
        successCard.classList.add('active');
      }
      
      // Explode rich multi-colored confetti particles and petals
      triggerConfettiExplosion(flavorName);
    });
  }
  
  const resetBtn = document.getElementById('success-reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (checkoutCard && successCard && form) {
        form.reset();
        qtyInput.value = 1;
        
        radioOptions.forEach(o => o.classList.remove('active'));
        const defaultRadio = radioOptions[0];
        if (defaultRadio) {
          defaultRadio.classList.add('active');
          const input = defaultRadio.querySelector('input[type="radio"]');
          if (input) {
            input.checked = true;
            updateVisualizerBottle('Rose');
          }
        }
        
        successCard.classList.remove('active');
        checkoutCard.classList.remove('hidden');
      }
    });
  }
}

function triggerConfettiExplosion(flavor) {
  const cardWrapper = document.querySelector('.checkout-card-wrapper');
  if (!cardWrapper) return;
  
  const selectedThemeColor = flavorData[flavor] ? flavorData[flavor].particle : '#E91E63';
  const themeColors = [selectedThemeColor, '#FFFDF9', '#FFB300', '#FF80AB', '#00BCD4', '#FFFDF9'];
  const confettiCount = 85;
  
  for (let i = 0; i < confettiCount; i++) {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = `${Math.random() * 8 + 5}px`;
    particle.style.height = `${Math.random() * 8 + 5}px`;
    particle.style.backgroundColor = themeColors[Math.floor(Math.random() * themeColors.length)];
    particle.style.left = '50%';
    particle.style.top = '40%';
    
    // Mix shapes: circles, squares, leaf-like rose petals
    const shapeType = Math.random();
    if (shapeType < 0.3) {
      particle.style.borderRadius = '50%';
    } else if (shapeType < 0.6) {
      particle.style.borderRadius = '50% 0 50% 50%'; // petal shape
    } else {
      particle.style.borderRadius = '2px';
    }
    
    particle.style.zIndex = '999';
    particle.style.pointerEvents = 'none';
    
    cardWrapper.appendChild(particle);
    
    // Physics parameters
    const angle = Math.random() * Math.PI * 2;
    const force = Math.random() * 190 + 100;
    const vx = Math.cos(angle) * force;
    const vy = Math.sin(angle) * force - 100; // Launch upward
    
    let px = 0;
    let py = 0;
    const gravity = 6.2;
    let t = 0;
    
    const loop = setInterval(() => {
      t += 0.045;
      px = vx * t;
      py = vy * t + 0.5 * gravity * t * t * 90;
      
      particle.style.transform = `translate(${px}px, ${py}px) rotate(${t * 450}deg)`;
      particle.style.opacity = Math.max(0, 1 - t / 3.4);
      
      if (t > 3.4) {
        clearInterval(loop);
        particle.remove();
      }
    }, 16);
  }
}

// --------------------------------------------------------------------------
// 9. CAROUSEL FLAVOR CLICK LINKAGE & FLYING EMOJI SYSTEM
// --------------------------------------------------------------------------
function setupFlavorSelectionLinkage() {
  const btns = document.querySelectorAll('.flavor-select-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const flavorSelected = btn.getAttribute('data-flavor');
      if (!flavorSelected) return;
      
      const card = btn.closest('.flavor-card');
      const emojiSpan = card ? card.querySelector('.flavor-emoji') : null;
      const emojiStr = emojiSpan ? emojiSpan.textContent : '🌹';
      
      // Trigger the spectacular flying emoji particle animation
      animateFlyingEmoji(btn, emojiStr, flavorSelected);
    });
  });
}

function animateFlyingEmoji(startElement, emojiStr, flavorSelected) {
  const rect = startElement.getBoundingClientRect();
  const targetCard = document.getElementById('checkout-container-card');
  if (!targetCard) return;
  const targetRect = targetCard.getBoundingClientRect();
  
  const flying = document.createElement('div');
  flying.textContent = emojiStr;
  flying.style.position = 'fixed';
  flying.style.left = `${rect.left + rect.width / 2}px`;
  flying.style.top = `${rect.top}px`;
  flying.style.fontSize = '2.8rem';
  flying.style.zIndex = '9999';
  flying.style.pointerEvents = 'none';
  flying.style.transform = 'translate(-50%, -50%)';
  
  document.body.appendChild(flying);
  
  // Calculate relative flying positions
  const targetX = targetRect.left + targetRect.width / 2;
  const targetY = window.innerHeight / 2; // Midpoint of viewport target
  
  gsap.to(flying, {
    left: targetX,
    top: targetY,
    scale: 1.6,
    rotation: 720,
    duration: 1.1,
    ease: "power2.inOut",
    onComplete: () => {
      flying.remove();
      
      // small shockwave burst of particles
      triggerMiniConfetti(targetX, targetY, flavorSelected);
      
      // Auto-click form option
      const formRadio = document.querySelector(`input[name="order-flavor"][value="${flavorSelected}"]`);
      if (formRadio) {
        const optionLabel = formRadio.closest('.radio-option');
        if (optionLabel) {
          optionLabel.click();
        }
      }
      
      // Highlight form card
      const checkoutWrapper = document.querySelector('.checkout-card');
      if (checkoutWrapper) {
        checkoutWrapper.scrollIntoView({ behavior: 'smooth' });
        
        checkoutWrapper.style.transition = 'box-shadow 0.5s ease, border-color 0.5s ease';
        checkoutWrapper.style.boxShadow = `0 0 40px rgba(${flavorData[flavorSelected].rgb}, 0.5)`;
        
        setTimeout(() => {
          checkoutWrapper.style.boxShadow = '';
        }, 1500);
      }
    }
  });
}

function triggerMiniConfetti(x, y, flavor) {
  const selectedThemeColor = flavorData[flavor] ? flavorData[flavor].particle : '#E91E63';
  const colors = [selectedThemeColor, '#FFFDF9', '#FFA2B6', '#FFFDF9'];
  
  for (let i = 0; i < 18; i++) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.width = '7px';
    particle.style.height = '7px';
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.borderRadius = '50%';
    particle.style.zIndex = '9998';
    particle.style.pointerEvents = 'none';
    
    document.body.appendChild(particle);
    
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 90 + 50;
    
    gsap.to(particle, {
      x: Math.cos(angle) * speed,
      y: Math.sin(angle) * speed - 15,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
      onComplete: () => particle.remove()
    });
  }
}

// --------------------------------------------------------------------------
// 10. NAVIGATION DESK SCROLL HEADERS
// --------------------------------------------------------------------------
function setupNavbarScroll() {
  const header = document.getElementById('main-header');
  if (!header) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

// --------------------------------------------------------------------------
// 11. MOBILE MENU DRAWERS
// --------------------------------------------------------------------------
function setupMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  if (!menuBtn || !navLinks) return;
  
  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('open');
    navLinks.classList.toggle('active');
  });
  
  const links = navLinks.querySelectorAll('a');
  links.forEach(l => {
    l.addEventListener('click', () => {
      menuBtn.classList.remove('open');
      navLinks.classList.remove('active');
    });
  });
}

// --------------------------------------------------------------------------
// 12. IMMERSIVE MOUSE GLOW TRAIL
// --------------------------------------------------------------------------
function setupCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;
  
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;
  
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });
  
  function updateGlowPosition() {
    const easeFactor = 0.085;
    currentX += (mouseX - currentX) * easeFactor;
    currentY += (mouseY - currentY) * easeFactor;
    
    glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    requestAnimationFrame(updateGlowPosition);
  }
  
  requestAnimationFrame(updateGlowPosition);
  
  const flavorCards = document.querySelectorAll('.flavor-card');
  const cardColors = [
    'rgba(233, 30, 99, 0.085)',  // Rose
    'rgba(255, 179, 0, 0.085)',   // Kesar
    'rgba(141, 110, 99, 0.085)',  // Badam
    'rgba(62, 39, 35, 0.085)'     // Coco
  ];
  
  flavorCards.forEach((card, index) => {
    card.addEventListener('mouseenter', () => {
      const colorVal = cardColors[index] || 'rgba(233, 30, 99, 0.085)';
      glow.style.background = `radial-gradient(circle, ${colorVal} 0%, rgba(233, 30, 99, 0) 70%)`;
      glow.style.width = '460px';
      glow.style.height = '460px';
    });
    
    card.addEventListener('mouseleave', () => {
      glow.style.background = '';
      glow.style.width = '380px';
      glow.style.height = '380px';
    });
  });
  
  const radioOptions = document.querySelectorAll('.radio-option');
  const radioColors = {
    'Rose': 'rgba(233, 30, 99, 0.08)',
    'Kesar': 'rgba(255, 179, 0, 0.08)',
    'Badam': 'rgba(141, 110, 99, 0.08)',
    'Coco': 'rgba(62, 39, 35, 0.08)'
  };
  
  radioOptions.forEach(opt => {
    opt.addEventListener('mouseenter', () => {
      const input = opt.querySelector('input[type="radio"]');
      if (input) {
        const val = input.value;
        const color = radioColors[val] || 'rgba(233, 30, 99, 0.08)';
        glow.style.background = `radial-gradient(circle, ${color} 0%, rgba(233, 30, 99, 0) 70%)`;
      }
    });
    opt.addEventListener('mouseleave', () => {
      glow.style.background = '';
    });
  });
}

// --------------------------------------------------------------------------
// 13. DYNAMIC GSAP SCROLL REVEALS
// --------------------------------------------------------------------------
function setupCinematicScrollReveals() {
  // Staggered blur-in and slide-up of active ingredients cards
  gsap.from(".ingredient-3d-card", {
    y: 80,
    opacity: 0,
    stagger: 0.16,
    filter: "blur(8px)",
    duration: 1.3,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#ingredients",
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });

  // Staggered pop and 3D scale-up of Flavor Cards
  gsap.from(".flavor-card", {
    scale: 0.85,
    y: 70,
    opacity: 0,
    duration: 1.2,
    ease: "back.out(1.4)",
    stagger: 0.16,
    scrollTrigger: {
      trigger: ".flavor-carousel-track",
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });

  // Order customizer panels reveals
  gsap.from(".checkout-visual-panel", {
    x: -60,
    opacity: 0,
    filter: "blur(6px)",
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".checkout-grid-container",
      start: "top 80%",
      toggleActions: "play none none none"
    }
  });

  gsap.from(".checkout-card-wrapper", {
    x: 60,
    opacity: 0,
    filter: "blur(6px)",
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".checkout-grid-container",
      start: "top 80%",
      toggleActions: "play none none none"
    }
  });

  const headers = document.querySelectorAll('.section-header');
  headers.forEach(h => {
    gsap.from(h.querySelectorAll('.section-tagline, .section-title, .section-subtitle'), {
      y: 40,
      opacity: 0,
      filter: "blur(6px)",
      duration: 1,
      ease: "power3.out",
      stagger: 0.15,
      scrollTrigger: {
        trigger: h,
        start: "top 88%",
        toggleActions: "play none none none"
      }
    });
  });
}
