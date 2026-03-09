import Link from "next/link"

export default function Splash() {
  return (
    <div className="relative flex h-screen w-full flex-col bg-white dark:bg-background-dark overflow-hidden font-display">
      {/* Top Navigation / Close Action */}
      <div className="flex items-center bg-transparent p-6 justify-end relative z-10">
        <Link href="/" className="text-slate-900 dark:text-slate-100 flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          <span className="material-symbols-outlined text-2xl cursor-pointer">close</span>
        </Link>
      </div>

      {/* Brand Visual Section */}
      <div className="flex flex-col items-center justify-center flex-grow px-8 -mt-10">
        <div className="@container w-full max-w-sm">
          <div className="@[480px]:px-4 @[480px]:py-3">
            <div
              className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-center items-center overflow-hidden bg-white @[480px]:rounded-xl min-h-[400px] shadow-sm border border-slate-100 dark:border-slate-800"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD797i6cTBUXIOurU5avz4Iz-K8iNnDvk9ALmUl2oMilq1bSC_yisTW19Ri4O6L2FEomc_dNTJ3FS8M01DXqqWfAnxyjeGyEAbCym9bj4pSHR1EVpC8zPMks1By0MmXAQfGHUEf43UY_yAaR4SUF1Gq3t0xQ0Teu0f-k_8DJOo_9QO9xeMIZrKoDU9QgTjlBWhrVRLYsZbp5pWsiPiCl_NQtamWwnTknwCL1Gx92MNlCkrN-RgW8AbwlMvegUYLLKfWzTr_mrGL2-E")' }}
            >
              {/* LV Monogram Placeholder Overlay */}
              <div className="bg-white/90 backdrop-blur-sm p-8 rounded-full shadow-2xl border border-[#c6a35f]/20 flex items-center justify-center">
                <div className="text-[#19110b] font-bold text-5xl tracking-[0.2em]">LV</div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Typography */}
        <div className="mt-12 text-center">
          <h1 className="text-slate-900 dark:text-slate-100 tracking-[0.5em] text-3xl font-light leading-tight uppercase">
            Louis Vuitton
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-4 text-xs tracking-widest uppercase font-medium">
            Maison Fondée En 1854
          </p>
        </div>
      </div>

      {/* Loading / Progress Section */}
      <div className="flex flex-col gap-6 p-10 pb-16 max-w-md mx-auto w-full">
        <div className="flex flex-col items-center gap-4">
          <p className="text-slate-900 dark:text-slate-100 text-sm font-light tracking-widest uppercase">
            Loading Excellence
          </p>
          <div className="w-full h-[1px] bg-slate-200 dark:bg-slate-800 relative overflow-hidden">
            {/* Progress Bar Simulation */}
            <div className="absolute inset-y-0 left-0 bg-slate-900 dark:bg-[#c6a35f]" style={{ width: '35%' }}></div>
          </div>
        </div>

        {/* App Footer Info */}
        <div className="flex justify-center items-center gap-2">
          <span className="material-symbols-outlined text-[#c6a35f] text-lg">public</span>
          <p className="text-slate-400 text-[10px] tracking-widest uppercase">Paris • Tokyo • New York</p>
        </div>
      </div>
    </div>
  )
}
