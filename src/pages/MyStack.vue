<template>
  <section class="py-24 bg-[#050505] relative overflow-hidden">
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[150px] rounded-full -z-10"></div>

    <div class="max-w-6xl mx-auto px-6">
      <div class="text-center mb-16 space-y-4">
        <h2 class="text-5xl md:text-7xl font-black text-white tracking-tighter italic">
          Mening <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Stackim</span>
        </h2>
        <p class="text-gray-500 uppercase tracking-[0.4em] text-[10px] font-bold">Tools & Technologies</p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">

        <div v-for="tech in stack" :key="tech.name"
             class="relative group p-8 bg-white/[0.02] border border-white/5 rounded-[2.5rem] flex flex-col items-center justify-center gap-4 transition-all duration-500 hover:-translate-y-3 hover:bg-white/[0.05]">

          <div :class="['absolute inset-0 opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500 rounded-[2.5rem]', tech.glow]"></div>

          <div class="text-5xl group-hover:scale-125 transition-transform duration-500 z-10">
            {{ tech.icon }}
          </div>

          <div class="text-center z-10">
            <h3 class="text-xl font-bold text-white tracking-tight">{{ tech.name }}</h3>
            <span :class="['text-[9px] font-black uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity', tech.color]">
              {{ tech.level }}
            </span>
          </div>

          <div :class="['absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 group-hover:w-1/2 transition-all duration-500 rounded-t-full', tech.bg]"></div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
const stack = [
  {
    name: 'Vue.js',
    icon: '⚡',
    level: 'Advanced',
    color: 'text-emerald-400',
    glow: 'bg-emerald-500',
    bg: 'bg-emerald-500'
  },
  {
    name: 'JavaScript',
    icon: '🚀',
    level: 'Senior',
    color: 'text-yellow-400',
    glow: 'bg-yellow-500',
    bg: 'bg-yellow-500'
  },
  {
    name: 'Tailwind',
    icon: '🎨',
    level: 'Expert',
    color: 'text-cyan-400',
    glow: 'bg-cyan-500',
    bg: 'bg-cyan-500'
  },
  {
    name: 'Node.js',
    icon: '🟢',
    level: 'Intermediate',
    color: 'text-green-500',
    glow: 'bg-green-500',
    bg: 'bg-green-500'
  },
  {
    name: 'Vite',
    icon: '🔥',
    level: 'Fast',
    color: 'text-purple-400',
    glow: 'bg-purple-500',
    bg: 'bg-purple-500'
  },
  {
    name: 'Git',
    icon: '📂',
    level: 'Version Control',
    color: 'text-orange-400',
    glow: 'bg-orange-500',
    bg: 'bg-orange-500'
  },
  {
    name: 'Firebase',
    icon: '☁️',
    level: 'Backend',
    color: 'text-amber-500',
    glow: 'bg-amber-500',
    bg: 'bg-amber-500'
  },
  {
    name: 'Python',
    icon: '🐍',
    level: 'Basic',
    color: 'text-blue-400',
    glow: 'bg-blue-500',
    bg: 'bg-blue-500'
  },
]
</script>