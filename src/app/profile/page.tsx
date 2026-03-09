import Link from "next/link"
import Header from "../components/Header"
import BottomNav from "../components/BottomNav"

export default function Profile() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden antialiased">
      <Header title="Louis Vuitton" showBag showMenu />

      <main className="max-w-md mx-auto w-full pb-24">
        {/* Header / Profile Section */}
        <section className="flex flex-col items-center p-8 bg-white dark:bg-slate-900 mb-2">
          <div className="relative mb-6">
            <div className="size-28 rounded-full border-2 border-primary/20 p-1">
              <div
                className="w-full h-full rounded-full bg-center bg-cover"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCp8IMKARTqkYBfA4d-J_yMli3_UiTanuSZISnX1nCm3HxlaNdM89luhGS2bTufkQ1h952m1yzvUlet-LZJuuhawoHLbxLd1yc3i0CwwKSqLlHrqw38d7Yxq4SqF37JSZz4_d-Rk_e1AW0sonV8UHPNoJR4GWMreFSw-Knx49GNQ2jjuBSbKIoNQyYe4DR_EsuhNAIO-vHpWQPntP7Ff2_7gm4DfiZ-zlc2eMtClVzH2_y2udiYpXeNpKtGUS9ajPPMD4cVyz2Z6Tc")' }}
              ></div>
            </div>
            <div className="absolute bottom-0 right-0 bg-primary text-white p-1 rounded-full border-2 border-white dark:border-slate-900">
              <span className="material-symbols-outlined text-xs">verified</span>
            </div>
          </div>
          <h2 className="text-2xl font-light tracking-tight text-center">Namaste, Arjun</h2>
          <p className="text-primary font-medium text-sm tracking-widest uppercase mt-1">Discovery Member</p>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Client since 2021</p>
        </section>

        {/* Main Quick Links Grid */}
        <div className="grid grid-cols-2 gap-px bg-slate-200 dark:bg-slate-800 mb-2">
          <Link href="#" className="flex flex-col gap-3 bg-white dark:bg-slate-900 p-6 items-center hover:bg-slate-50 transition-colors">
            <span className="material-symbols-outlined text-primary text-3xl">package_2</span>
            <span className="text-sm font-medium uppercase tracking-wider">My Orders</span>
          </Link>
          <Link href="/wishlist" className="flex flex-col gap-3 bg-white dark:bg-slate-900 p-6 items-center hover:bg-slate-50 transition-colors">
            <div className="relative">
              <span className="material-symbols-outlined text-primary text-3xl">favorite</span>
              <span className="absolute -top-1 -right-2 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">5</span>
            </div>
            <span className="text-sm font-medium uppercase tracking-wider">My Wishlist</span>
          </Link>
          <Link href="#" className="flex flex-col gap-3 bg-white dark:bg-slate-900 p-6 items-center hover:bg-slate-50 transition-colors">
            <span className="material-symbols-outlined text-primary text-3xl">location_on</span>
            <span className="text-sm font-medium uppercase tracking-wider">Addresses</span>
          </Link>
          <Link href="#" className="flex flex-col gap-3 bg-white dark:bg-slate-900 p-6 items-center hover:bg-slate-50 transition-colors">
            <span className="material-symbols-outlined text-primary text-3xl">calendar_month</span>
            <span className="text-sm font-medium uppercase tracking-wider">Appointments</span>
          </Link>
        </div>

        {/* Personal Advisors Section */}
        <section className="p-6 bg-white dark:bg-slate-900 mb-2">
          <h3 className="text-lg font-light uppercase tracking-widest mb-6 border-b border-slate-100 dark:border-slate-800 pb-2">My Personal Advisor</h3>
          <div className="flex items-center gap-4 p-4 rounded-xl bg-primary/5 border border-primary/10">
            <div
              className="size-16 rounded-full bg-center bg-cover"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB5RX1aT9z3pAOeffsYr4kFjI3PPfAeIf__Geo8H_2M2klgmPrOLycBwSfxt7yCCDFrD-gyDormtrD70JYd1YomktqWc1KJjXjiC3uQRCXOfwnuIXYWwIdUHJ1QpbmsyYkXq1eUqb5gUYAWD-R8ffOba5bgPQExT7-8KF6fRch7OwxlA5Eok2K6fQ3GxREYSzAcV_Q7FFvPgTH_QtawdyUzWGHyijbZmalD0S2fGqey_VlA8BeCuwhYIrPXEn7kc9DJBuyu5xC6-ag")' }}
            ></div>
            <div className="flex-1">
              <h4 className="font-semibold text-slate-800 dark:text-slate-100">Ananya Sharma</h4>
              <p className="text-sm text-slate-500">Available at DLF Emporio</p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <span className="material-symbols-outlined text-primary">chat</span>
              </button>
            </div>
          </div>
        </section>

        {/* Repairs & Care */}
        <section className="p-6 bg-white dark:bg-slate-900 mb-2">
          <h3 className="text-lg font-light uppercase tracking-widest mb-6 border-b border-slate-100 dark:border-slate-800 pb-2">Care & Repairs</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-slate-100 dark:border-slate-800 rounded-lg">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400">shopping_bag</span>
                <div>
                  <p className="text-sm font-medium">Keepall Bandoulière 50</p>
                  <p className="text-xs text-primary font-semibold">Repair in Progress</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300">chevron_right</span>
            </div>
            <button className="w-full py-4 border border-slate-200 dark:border-slate-700 rounded-lg text-sm uppercase tracking-widest font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              Request a new repair
            </button>
          </div>
        </section>

        {/* Exclusive Services Section */}
        <section className="p-6">
          <h3 className="text-lg font-light uppercase tracking-widest mb-6 border-b border-slate-200 dark:border-slate-700 pb-2">Exclusive Services</h3>
          <div className="grid grid-cols-1 gap-4">
            <Link href="/services" className="group relative overflow-hidden rounded-xl h-48 block">
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors z-10"></div>
              <div
                className="absolute inset-0 bg-center bg-cover transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDATy8Ge71LJ8MpQkTbhcTlQOz2sNENT4D1tg7eQovNRmWnqmnvd-x2jDsV-M-_piKAeMLHSsJTuLfi-7qbCqBeywZNclYAwVKq2oWCzK4enCDxiC5VDp54R9wNbVQTaiZOom2SX37nZBYb9dW5g9sEEaOBVseuiCtNBu5j7Hcb_Sy3e3LCAAuFGPoLJJN4XiDasQr0SP_CNZd2lmvFG5GTFISPQg_pHfBUPGELuZiDI5gaZI8U_Cu5T0Ct0k3FYJa9WGlOXw48uHk")' }}
              ></div>
              <div className="absolute bottom-6 left-6 z-20">
                <h4 className="text-white text-xl font-light uppercase tracking-widest">Louis Vuitton Watch Care</h4>
                <p className="text-white/80 text-xs mt-1">Book an expert consultation</p>
              </div>
            </Link>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
