<template>
  <section class="relative py-32 bg-[#050505] overflow-hidden">
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-cyan-500/5 blur-[120px] rounded-full -z-10 rotate-12"></div>

    <div class="max-w-5xl mx-auto px-6">
      <div class="text-center mb-20 space-y-4">
        <h2 class="text-5xl md:text-7xl font-black text-white tracking-tighter italic">
          Mening <span class="text-cyan-500">Yo'lim</span>
        </h2>
        <p class="text-gray-500 uppercase tracking-[0.4em] text-xs font-bold">Work Experience Timeline</p>
      </div>

      <div class="relative">
        <div class="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-500 via-emerald-500 to-transparent opacity-20 md:-translate-x-1/2"></div>

        <div class="space-y-12 md:space-y-24">
          <div class="relative flex flex-col md:flex-row items-center group">
            <div class="absolute left-[2px] md:left-1/2 w-4 h-4 bg-[#050505] border-2 border-cyan-500 rounded-full z-10 md:-translate-x-1/2 shadow-[0_0_15px_rgba(6,182,212,0.5)] group-hover:scale-150 transition-transform duration-500"></div>

            <div class="md:w-1/2 w-full pl-12 md:pl-0 md:pr-20 text-left md:text-right order-2 md:order-1">
              <div class="p-8 bg-white/[0.02] border border-white/5 backdrop-blur-xl rounded-[2.5rem] hover:bg-white/[0.05] transition-all duration-500 group-hover:-translate-y-2 group-hover:border-cyan-500/30">
                <span class="text-cyan-500 font-black text-sm tracking-widest italic">2024 — HOZIR</span>
                <h3 class="text-2xl font-bold text-white mt-2">Senior Full-Stack Developer</h3>
                <p class="text-gray-400 mt-4 leading-relaxed">
                  BekMaster Studio’da murakkab web-tizimlarni loyihalash va Liquid Glass dizayn trendlarini joriy qilish bo'yicha bosh ishlab chiquvchi.
                </p>
              </div>
            </div>
            <div class="md:w-1/2 hidden md:block order-2"></div>
          </div>

          <div class="relative flex flex-col md:flex-row items-center group">
            <div class="absolute left-[2px] md:left-1/2 w-4 h-4 bg-[#050505] border-2 border-emerald-500 rounded-full z-10 md:-translate-x-1/2 shadow-[0_0_15px_rgba(16,185,129,0.5)] group-hover:scale-150 transition-transform duration-500"></div>

            <div class="md:w-1/2 hidden md:block order-1"></div>
            <div class="md:w-1/2 w-full pl-12 md:pl-20 order-2">
              <div class="p-8 bg-white/[0.02] border border-white/5 backdrop-blur-xl rounded-[2.5rem] hover:bg-white/[0.05] transition-all duration-500 group-hover:-translate-y-2 group-hover:border-emerald-500/30">
                <span class="text-emerald-500 font-black text-sm tracking-widest italic">2023 — 2024</span>
                <h3 class="text-2xl font-bold text-white mt-2">Freelance Web Architect</h3>
                <p class="text-gray-400 mt-4 leading-relaxed">
                  Global mijozlar uchun Vue 3 va Tailwind ekotizimida yuqori tezlikka ega bo'lgan korporativ saytlar va dashboardlar yaratish.
                </p>
              </div>
            </div>
          </div>

          <div class="relative flex flex-col md:flex-row items-center group">
            <div class="absolute left-[2px] md:left-1/2 w-4 h-4 bg-[#050505] border-2 border-purple-500 rounded-full z-10 md:-translate-x-1/2 shadow-[0_0_15px_rgba(168,85,247,0.5)] group-hover:scale-150 transition-transform duration-500"></div>

            <div class="md:w-1/2 w-full pl-12 md:pl-0 md:pr-20 text-left md:text-right order-2 md:order-1">
              <div class="p-8 bg-white/[0.02] border border-white/5 backdrop-blur-xl rounded-[2.5rem] hover:bg-white/[0.05] transition-all duration-500 group-hover:-translate-y-2 group-hover:border-purple-500/30">
                <span class="text-purple-500 font-black text-sm tracking-widest italic">2022 — 2023</span>
                <h3 class="text-2xl font-bold text-white mt-2">Junior Frontend Dev</h3>
                <p class="text-gray-400 mt-4 leading-relaxed">
                  Dastlabki qadamlar va JavaScript fundamental bilimlarini mustahkamlash. Kichik loyihalar va UI komponentlar ustida ishlash.
                </p>
              </div>
            </div>
            <div class="md:w-1/2 hidden md:block order-2"></div>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Timeline kirib kelish animatsiyasi */
section {
  animation: slideIn 1s ease-out;
}

@keyframes slideIn {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Scroll bo'lganda elementlar uchun silliq transition */
.group div {
  will-change: transform, border-color;
}
</style>