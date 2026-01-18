<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const props = defineProps({
  home: { type: String, default: 'Home' },
  project: { type: String, default: 'Projects' },
  expreince: { type: String, default: 'Experience' },
})
</script>

<template>
  <header
      :class="[
      'fixed top-0 left-0 w-full z-[100] transition-all duration-700 ease-in-out px-4 md:px-6 animate-header-slide',
      isScrolled ? 'pt-2' : 'pt-4 md:pt-6'
    ]"
  >
    <div
        :class="[
        'max-w-6xl mx-auto flex justify-between items-center transition-all duration-500 border border-white/10 backdrop-blur-xl shadow-2xl relative overflow-hidden',
        isScrolled
          ? 'rounded-2xl bg-black/80 py-3 px-5 md:px-8 border-white/20'
          : 'rounded-3xl md:rounded-[2.5rem] bg-transparent py-4 md:py-5 px-6 md:px-10'
      ]"
    >
      <div class="flex items-center gap-3 group cursor-pointer relative z-[110]">
        <div class="w-10 h-10 bg-gradient-to-tr from-cyan-500 to-emerald-500 rounded-xl flex items-center justify-center font-black text-white shadow-lg shadow-cyan-500/20 group-hover:rotate-[360deg] transition-transform duration-700">
          B
        </div>
        <span class="text-white font-bold tracking-tighter text-xl group-hover:text-cyan-400 transition-colors">
          Bek<span class="text-cyan-500 group-hover:text-white transition-colors">Master</span>
        </span>
      </div>

      <nav class="hidden md:flex gap-8 text-sm font-medium text-gray-400">
        <RouterLink to="/" class="hover:text-white transition-colors relative group py-1">
          {{ props.home }}
          <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-500 transition-all group-hover:w-full"></span>
        </RouterLink>

        <RouterLink to="/Projects" class="hover:text-white transition-colors relative group py-1">
          {{ props.project }}
          <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-500 transition-all group-hover:w-full"></span>
        </RouterLink>

        <RouterLink to="/exprience" class="hover:text-white transition-colors relative group py-1">
          {{ props.expreince }}
          <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-500 transition-all group-hover:w-full"></span>
        </RouterLink>
      </nav>

      <div class="flex items-center gap-4 relative z-[110]">
        <button class="hidden sm:block relative overflow-hidden group/btn bg-white/5 border border-white/10 px-6 py-2 rounded-full transition-all active:scale-95">
          <span class="relative z-10 text-sm font-bold text-white group-hover/btn:text-black transition-colors">Contact</span>
          <div class="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
        </button>

        <button @click="toggleMobileMenu" class="md:hidden flex flex-col gap-1.5 p-2 focus:outline-none z-[120]">
          <span :class="['w-6 h-0.5 bg-white transition-all duration-300', isMobileMenuOpen ? 'rotate-45 translate-y-2 bg-cyan-500' : '']"></span>
          <span :class="['w-6 h-0.5 bg-white transition-all duration-300', isMobileMenuOpen ? 'opacity-0' : '']"></span>
          <span :class="['w-6 h-0.5 bg-white transition-all duration-300', isMobileMenuOpen ? '-rotate-45 -translate-y-2 bg-cyan-500' : '']"></span>
        </button>
      </div>

      <div
          :class="[
          'fixed inset-0 bg-black/98 backdrop-blur-3xl transition-all duration-500 md:hidden flex flex-col items-center justify-center gap-8 z-[100]',
          isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        ]"
      >
        <nav class="flex flex-col items-center gap-8 text-3xl font-black text-white italic">
          <RouterLink @click="isMobileMenuOpen = false" to="/" class="hover:text-cyan-500 transition-all hover:scale-110">HOME</RouterLink>
          <RouterLink @click="isMobileMenuOpen = false" to="/Projects" class="hover:text-cyan-400 transition-all hover:scale-110">PROJECTS</RouterLink>
          <RouterLink @click="isMobileMenuOpen = false" to="/exprience" class="hover:text-emerald-400 transition-all hover:scale-110">EXPERIENCE</RouterLink>

          <button @click="isMobileMenuOpen = false" class="mt-8 bg-gradient-to-r from-cyan-500 to-emerald-500 text-black px-12 py-4 rounded-2xl text-xl font-black shadow-2xl shadow-cyan-500/20 active:scale-95">
            CONTACT ME
          </button>
        </nav>
      </div>
    </div>
  </header>
</template>

<style scoped>
@keyframes headerSlide {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-header-slide {
  animation: headerSlide 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* Scroll bo'lganda silliq o'tish uchun */
header {
  will-change: padding, transform;
}

/* RouterLink aktiv bo'lganda stil berish (ixtiyoriy) */
.router-link-active {
  color: white !important;
}
.router-link-active span {
  width: 100% !important;
}
</style>