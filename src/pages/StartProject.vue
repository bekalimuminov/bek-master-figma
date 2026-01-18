<template>
  <div class="flex justify-center items-center py-10 w-full px-4">
    <div class="relative group w-full max-w-3xl cursor-pointer">

      <div class="absolute -inset-6 bg-gradient-to-r from-cyan-600/30 via-emerald-500/30 to-cyan-600/30 rounded-[4rem] blur-3xl opacity-30 group-hover:opacity-60 transition-all duration-1000 animate-pulse"></div>

      <div class="relative flex flex-col items-center text-center gap-8 p-10 md:p-16 bg-white/[0.02] border border-white/10 backdrop-blur-3xl rounded-[3.5rem] overflow-hidden group-hover:border-cyan-500/40 transition-all duration-700 shadow-2xl">

        <div class="relative w-28 h-28 mb-4">
          <div class="absolute inset-0 bg-cyan-500 rounded-[2rem] rotate-12 group-hover:rotate-[25deg] transition-transform duration-700 opacity-20"></div>
          <div class="absolute inset-0 bg-emerald-500 rounded-[2rem] -rotate-6 group-hover:-rotate-12 transition-transform duration-700 opacity-20"></div>

          <div class="relative w-full h-full bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-[2rem] flex items-center justify-center text-black shadow-2xl group-hover:scale-110 transition-transform duration-500">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-14 w-14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </div>

        <div class="space-y-4 relative z-10">
          <h2 class="text-4xl md:text-6xl font-black text-white tracking-tighter italic leading-tight">
            LOYIHANI <br/>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 uppercase">Hoziroq Boshlash</span>
          </h2>
          <p class="text-gray-400 font-medium text-lg md:text-xl max-w-lg mx-auto leading-relaxed">
            Sizning tasavvuringizdagi g'oyani biz <span class="text-white italic">"Liquid Glass"</span> uslubida professional reallikka aylantiramiz.
          </p>
        </div>

        <div class="mt-4 relative group/btn">
          <div class="absolute -inset-4 bg-cyan-500/20 rounded-full blur-xl group-hover/btn:opacity-100 opacity-0 transition-opacity"></div>
          <button class="relative px-12 py-5 bg-white text-black font-black rounded-2xl text-lg hover:bg-cyan-500 hover:text-white transition-all duration-500 flex items-center gap-3">
            start
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 animate-bounce-x" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        <div class="absolute inset-0 pointer-events-none">
          <div class="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent skew-x-[-30deg] group-hover:left-[100%] transition-all duration-[1.5s] ease-in-out"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes bounce-x {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(5px); }
}
.animate-bounce-x {
  animation: bounce-x 1s infinite;
}

/* Katta blok hover bo'lganda biroz kengayishi */
.group:hover {
  transform: scale(1.02);
  transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
</style>