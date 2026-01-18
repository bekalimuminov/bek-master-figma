<template>
  <section class="relative w-full min-h-screen bg-[#050505] flex items-center overflow-hidden py-20">

    <div class="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-500/10 blur-[150px] rounded-full animate-pulse"></div>
    <div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[130px] rounded-full animate-pulse delay-700"></div>

    <div class="max-w-7xl mx-auto px-6 w-full">
      <div class="relative group">

        <div class="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-500 rounded-[3rem] blur-lg opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-500"></div>

        <div class="relative bg-black/40 border border-white/10 backdrop-blur-3xl rounded-[3rem] overflow-hidden shadow-2xl">

          <div class="flex flex-col lg:flex-row">

            <div class="flex-1 p-8 md:p-16 flex flex-col justify-center space-y-8 order-2 lg:order-1">
              <div class="space-y-4">
                <div class="flex items-center gap-3">
                  <span class="w-12 h-[2px] bg-cyan-500"></span>
                  <span class="text-cyan-400 font-black uppercase tracking-[0.3em] text-xs">Featured Project</span>
                </div>
                <h2 class="text-5xl md:text-7xl font-black text-white leading-none tracking-tighter italic">
                  Bekali <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Portfolio</span>
                </h2>
              </div>

              <p class="text-xl text-gray-400 max-w-xl leading-relaxed">
                Ushbu loyiha zamonaviy <span class="text-white">Glassmorphism</span> dizayn tilida yaratilgan bo'lib, eng so'nggi Vue 3 texnologiyalari va murakkab CSS animatsiyalarini o'z ichiga oladi.
              </p>

              <div class="flex flex-wrap gap-3">
                <span class="px-5 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-bold text-gray-300 hover:border-cyan-500/50 transition-colors">Vue 3</span>
                <span class="px-5 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-bold text-gray-300 hover:border-cyan-500/50 transition-colors">Tailwind CSS</span>
                <span class="px-5 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-bold text-gray-300 hover:border-cyan-500/50 transition-colors">GSAP</span>
              </div>

              <div class="pt-6">
                <button class="relative px-10 py-5 bg-cyan-500 text-black font-black rounded-2xl overflow-hidden group/btn hover:scale-105 transition-transform">
                  <span class="relative z-10">LOYIHANI KO'RISH</span>
                  <div class="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-500"></div>
                </button>
              </div>
            </div>

            <div class="flex-1 relative min-h-[400px] lg:min-h-[600px] overflow-hidden order-1 lg:order-2">
              <div class="absolute inset-0 scale-100 group-hover:scale-110 transition-transform duration-1000 ease-out">
                <img
                    src="../assets/image/img.png"
                    alt="Bekali"
                    class="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 transition-all duration-700"
                />
                <div class="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent hidden lg:block"></div>
                <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent lg:hidden"></div>
              </div>

              <div class="absolute top-10 right-10 p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl animate-float hidden md:block">
                <div class="text-3xl font-black text-white">100%</div>
                <div class="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Performance</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

/* Matnlar uchun silliq kirib kelish effekti */
section {
  animation: fadeIn 1.5s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>