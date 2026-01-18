<template>
  <footer class="relative border-t border-white/5 bg-[#050505] pt-16 md:pt-20 pb-10 overflow-hidden">
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50 animate-pulse"></div>
    <div class="absolute -top-24 left-1/2 -translate-x-1/2 w-72 md:w-96 h-48 bg-cyan-500/10 blur-[80px] md:blur-[100px] rounded-full animate-blob"></div>

    <div class="max-w-6xl mx-auto px-6 relative z-10">
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-16">

        <div class="col-span-1 sm:col-span-2 space-y-6 text-center sm:text-left animate-fade-in-left">
          <div class="flex items-center justify-center sm:justify-start gap-3 group cursor-pointer">
            <div class="w-10 h-10 bg-gradient-to-tr from-cyan-500 to-emerald-500 rounded-xl flex items-center justify-center font-black text-white shadow-lg shadow-cyan-500/20 group-hover:rotate-12 transition-transform duration-500">B</div>
            <span class="text-white font-bold tracking-tighter text-2xl">Bek<span class="text-cyan-500">Master</span></span>
          </div>
          <p class="text-gray-400 max-w-sm mx-auto sm:mx-0 leading-relaxed text-sm md:text-base">
            Sizning g'oyalaringizni yuqori sifatli mahsulotlarga aylantiramiz.
          </p>
          <div class="flex justify-center sm:justify-start gap-4">
            <a v-for="social in ['TG', 'IG', 'GH']" :key="social" href="#" class="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-cyan-500/10 hover:border-cyan-500/50 transition-all text-gray-400 hover:text-cyan-400 group/icon">
              <span class="text-[10px] font-black group-hover/icon:scale-125 transition-transform">{{ social }}</span>
            </a>
          </div>
        </div>

        <div class="space-y-6 text-center sm:text-left animate-fade-in-up delay-100">
          <h4 class="text-white font-bold uppercase tracking-widest text-[10px]">Menu</h4>
          <ul class="space-y-3 text-gray-400 text-sm">
            <li><a href="#" class="hover:text-cyan-400 transition-all hover:pl-2 flex items-center justify-center sm:justify-start gap-2 group"><span class="w-0 h-px bg-cyan-500 transition-all group-hover:w-3"></span>{{props.asosiy || 'Asosiy'}}</a></li>
            <li><a href="#" class="hover:text-cyan-400 transition-all hover:pl-2 flex items-center justify-center sm:justify-start gap-2 group"><span class="w-0 h-px bg-cyan-500 transition-all group-hover:w-3"></span>{{props.loyihalar || 'Loyihalar'}}</a></li>
            <li><a href="#" class="hover:text-cyan-400 transition-all hover:pl-2 flex items-center justify-center sm:justify-start gap-2 group"><span class="w-0 h-px bg-cyan-500 transition-all group-hover:w-3"></span>{{props.xizmatlar || 'Xizmatlar'}}</a></li>
          </ul>
        </div>

        <div class="space-y-6 text-center sm:text-left animate-fade-in-up delay-200">
          <h4 class="text-white font-bold uppercase tracking-widest text-[10px]">Aloqa</h4>
          <ul class="space-y-4 text-gray-400 text-sm">
            <li class="group flex items-center justify-center sm:justify-start gap-3 cursor-pointer">
              <span class="text-cyan-500 group-hover:scale-125 transition-transform">📧</span>
              <span class="group-hover:text-white transition-colors">info@bekmaster.uz</span>
            </li>
            <li class="group flex items-center justify-center sm:justify-start gap-3 cursor-pointer">
              <span class="text-emerald-500 group-hover:scale-125 transition-transform">📍</span>
              <span class="group-hover:text-white transition-colors">Uzbekistan</span>
            </li>
          </ul>
        </div>

      </div>

      <div class="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p class="text-gray-500 text-[10px] uppercase tracking-widest">© 2024 BekMaster Studio.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const props = defineProps({
  asosiy: String,
  loyihalar: String,
  xizmatlar: String,
  blog: String,
})
</script>

<style scoped>
@keyframes blob {
  0%, 100% { transform: translate(-50%, 0) scale(1); opacity: 0.3; }
  50% { transform: translate(-50%, -20px) scale(1.1); opacity: 0.5; }
}
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-blob { animation: blob 8s infinite ease-in-out; }
.animate-fade-in-up { animation: fadeInUp 1s ease-out forwards; }
.delay-100 { animation-delay: 100ms; }
.delay-200 { animation-delay: 200ms; }
.hover\:pl-2:hover { padding-left: 0.5rem; }
</style>