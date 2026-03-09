import Link from "next/link"
import Header from "../../components/Header"
import BottomNav from "../../components/BottomNav"

export default function Personalization() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header title="Personalization" backButton showBag />

      <main className="flex-1 pb-24 max-w-4xl mx-auto w-full">
        <section className="@container">
          <div className="@[480px]:px-4 @[480px]:py-4">
            <div
              className="bg-cover bg-center flex flex-col justify-end overflow-hidden bg-slate-200 dark:bg-slate-800 @[480px]:rounded-xl min-h-[420px] relative group"
              style={{ backgroundImage: 'linear-gradient(0deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 50%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBPo3CmAKVuzh2uv1QYrhf6CkFGSQIjzD9iTTFdLgoQpwmrjmG317yjOGQEK5LpVjq3ygSFxWUw1Je3ekbUz0DMO7csXGAG-Ws1w_3LdkVDGGtpcyVQgl9ZM7tQ6xEYqevX7bmgZRnMuVG5lXS_A2n_ZpBMfYWpEiEKsNsl9noOaFCmcCnUg4e2x9s8pyeVVtu715Cw-bN3WjDLzU8wHSR1scFRMdPbS69kUHtL6VACrXIfGU4VbWMM1z0m7SEIa_VXw_fvzgfCFns")' }}
            >
              <div className="flex flex-col p-6 gap-2 relative z-10">
                <span className="text-white/80 text-xs font-bold uppercase tracking-widest">Exclusively Yours</span>
                <h1 className="text-white text-4xl font-bold leading-tight">Make It Yours</h1>
                <p className="text-white/90 text-sm max-w-md">Elevate your Louis Vuitton pieces with our bespoke personalization services in India.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-8 text-center">
          <h2 className="text-slate-900 dark:text-slate-100 text-2xl font-bold mb-3">The Art of Personalization</h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-prose mx-auto">
            Discover the heritage of craftsmanship. From hand-painted stripes to precision heat-stamping, we offer unique ways to distinguish your most cherished travel companions and leather goods.
          </p>
        </section>

        <section className="px-4 py-6 grid gap-6 md:grid-cols-2">
          <div className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
            <div
              className="h-56 w-full bg-cover bg-center"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB6XuJL875x2fR25MOz1Fv3_DaSkbOkRLaBIjRihWkgfVCzkaa4KuH-oT18VIFIg_5v1dWcBZV5mfmo261wiXmWYoLpreIRp1_HYQyXftLHygBlNIK2sCnd0hgbZIG7CMlMlNCmzrcs55LQhh6KqneWIZUnc2HqNlg1fiqaIDybFDOz866LdHN-XVKJvJyZbExGFkOZYVJdRLxTVwOly8Hj4t0XVsj8sZpTwxVm_uLDnt5XpzGl3hcztObFHqYej7FJhcU1asj_-Yk")' }}
            ></div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">My LV Heritage</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">Select from 17 colors and create over 200 million possible combinations of initials and stripes, hand-aligned on your choice of Monogram or Damier canvas.</p>
              <button className="w-full bg-primary text-white font-semibold py-3 rounded-lg hover:bg-primary/90 transition-colors uppercase text-xs tracking-widest">
                Explore Heritage Bags
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
            <div
              className="h-56 w-full bg-cover bg-center"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAGnMwFN2l_y5sk_4LAe4n9SlUEP-9nVTLR8QLqHnWyirA9c9oIEuPAjW8Ae4xtfwLN5Ck1ix9mgFHRtl65DSwNsR6ruO-4_e1EoaNhfFgVR_ezmBa45dmtEDo4ujSNsEF3T7rmXb73Pm4ifyyy9Z0a-7oAx2MIAXBXJRV9W3D3sahZy-FLoabDYAP0pgTkVLRewthhMJLEFEfL7r-H-9lSz7n6H7qaIyBss-e2F2XNCQ6psJncBI2JoO34rtJkni02ZhtmBjCFEEA")' }}
            ></div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Hot Stamping</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">A timeless service for small leather goods and luggage tags. Choose your initials to be heat-pressed with gold, silver, or blind embossing for a subtle touch.</p>
              <button className="w-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-semibold py-3 rounded-lg hover:opacity-90 transition-colors uppercase text-xs tracking-widest">
                Book a Store Appointment
              </button>
            </div>
          </div>
        </section>

        <section className="px-4 py-8 bg-slate-100 dark:bg-slate-900/50 mt-4 rounded-xl mx-4 mb-4">
          <h3 className="text-slate-900 dark:text-slate-100 text-lg font-bold mb-6 px-2">How It Works</h3>
          <div className="grid gap-8">
            <div className="flex gap-4 items-start px-2">
              <div className="size-10 rounded-full bg-primary/10 text-primary flex shrink-0 items-center justify-center font-bold">1</div>
              <div>
                <h4 className="font-bold text-sm uppercase mb-1">Select Your Piece</h4>
                <p className="text-xs text-slate-500">Available on iconic Speedy, Keepall, Neverfull, and select Wallets or Luggage Tags.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start px-2">
              <div className="size-10 rounded-full bg-primary/10 text-primary flex shrink-0 items-center justify-center font-bold">2</div>
              <div>
                <h4 className="font-bold text-sm uppercase mb-1">Customize Online</h4>
                <p className="text-xs text-slate-500">Use our 3D configurator to choose colors, stripes, and initials in real-time.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start px-2">
              <div className="size-10 rounded-full bg-primary/10 text-primary flex shrink-0 items-center justify-center font-bold">3</div>
              <div>
                <h4 className="font-bold text-sm uppercase mb-1">Artisan Crafting</h4>
                <p className="text-xs text-slate-500">Your personalized order is sent to our workshops in France. Delivery takes 8-12 weeks.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-12 text-center">
          <div className="bg-primary/5 rounded-2xl p-8 border border-primary/10">
            <span className="material-symbols-outlined text-primary text-4xl mb-4">edit_note</span>
            <h3 className="text-2xl font-bold mb-4">Ready to Create?</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">Start your personalization journey today and own a piece of Louis Vuitton history, made unique by you.</p>
            <button className="bg-primary text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
              Start Personalizing
            </button>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
