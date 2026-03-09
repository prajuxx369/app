import Header from "../components/Header"
import BottomNav from "../components/BottomNav"
import Link from "next/link"

export default function Wishlist() {
  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-md mx-auto bg-white dark:bg-background-dark shadow-2xl antialiased">
      <Header title="Wishlist" backButton />

      {/* Tabs */}
      <nav className="bg-white dark:bg-background-dark sticky top-[73px] z-10">
        <div className="flex border-b border-slate-200 dark:border-slate-800 px-4">
          <Link href="#" className="flex flex-1 flex-col items-center justify-center border-b-2 border-primary pb-3 pt-4 text-primary">
            <p className="text-xs font-bold uppercase tracking-wider">All Items (4)</p>
          </Link>
          <Link href="#" className="flex flex-1 flex-col items-center justify-center border-b-2 border-transparent pb-3 pt-4 text-slate-500 dark:text-slate-400">
            <p className="text-xs font-bold uppercase tracking-wider">Available</p>
          </Link>
        </div>
      </nav>

      <main className="flex-1 pb-24">
        {/* Item 1 */}
        <section className="p-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex flex-col gap-4">
            <div className="relative group aspect-[4/5] w-full bg-slate-100 dark:bg-slate-900 rounded-lg overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuASuoP7ksFhb2K9w-0EpP04jI6sP6Efbskc3vI4gjA2waKOXYeDtV0XF7wmqVM-pvkt9Hg5u974Gnf0OlHqvk3dZLl1dQ3Gb051cwM_EhUARfELzk3TSNRlQRWxRZkbxU2OPV14E3vyJZ4P1i_nZCszn9VYQM16pC847RHfLmQYbOPQiuDm-LU4MQDjp2uOjI9rxGjQku4VpL0XFxIIJYKw6meMd7Hpjeumk-N-pmCkAgewTGqLv0R42Xia1-vX6Exjvg0SMezJng8")' }}
              ></div>
              <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-black/40 rounded-full shadow-sm backdrop-blur-sm">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              </button>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-slate-900 dark:text-white text-lg font-medium">Capucines MM</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Taurillon Leather • Noir</p>
                </div>
                <p className="text-slate-900 dark:text-white font-semibold">₹ 5,85,000</p>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 bg-primary hover:bg-primary/90 text-white rounded-lg h-12 flex items-center justify-center gap-2 font-semibold transition-all shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined text-sm">shopping_bag</span>
                  ADD TO BAG
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Item 2 */}
        <section className="p-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex flex-col gap-4">
            <div className="relative group aspect-[4/5] w-full bg-slate-100 dark:bg-slate-900 rounded-lg overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAAsDlGFHp63ZotBtv2-RaKTml2OQOu5IQGV074Jbdk-CBUf9rqpXjNpyHAbKYaRg2CFDmgAdokzOQoSqFsNh1gTVUfAng4CFgPefGhN37MnYe_ZYDDuQ0rb92lOdgLjh5_BmxZXKQVu23Ps836TbqptshWpYOhBT0u8JZE_IV6E3s6gpUeEtDEXxXBX5--Wpg9CmIEI4Vfpa0QpdosvdrUGOzyN_n7vI7TFWOUJ-Ys3HvLeeFLEVpDqH_XsTyw8xXB9qNcdZ3jNVQ")' }}
              ></div>
              <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-black/40 rounded-full shadow-sm backdrop-blur-sm">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              </button>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-slate-900 dark:text-white text-lg font-medium">Twist MM</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Epi Leather • Galet</p>
                </div>
                <p className="text-slate-900 dark:text-white font-semibold">₹ 3,95,000</p>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 bg-primary hover:bg-primary/90 text-white rounded-lg h-12 flex items-center justify-center gap-2 font-semibold transition-all shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined text-sm">shopping_bag</span>
                  ADD TO BAG
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Item 3 */}
        <section className="p-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex flex-col gap-4">
            <div className="relative group aspect-[4/5] w-full bg-slate-100 dark:bg-slate-900 rounded-lg overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCAZRPQxYy6a_x2eLvLKg8VxBlU_ldzKN47LedNfGYmgZaYJISW1RT9sT8naX1snhI4eQMHft40bUghhfv1XvSNeQdmgdRmFTJT1bKQS0OBetKZkb-Y42J9DmuvtsAVWSwVmOumhyKegez3uuieC2a_X35esDir0HdA-h88Lw_TRk3UCUlsPDaUSz23-3yVa8J9gcrdrurgqAYWKjhX4wlDOv-ShrlvAK0q7Rp7Gz3qIefi0dYwZ9vMKrPka4z3deP6dl2mbxC6m80")' }}
              ></div>
              <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-black/40 rounded-full shadow-sm backdrop-blur-sm">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              </button>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-slate-900 dark:text-white text-lg font-medium">Petite Malle</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Monogram Canvas</p>
                </div>
                <p className="text-slate-900 dark:text-white font-semibold">₹ 4,75,000</p>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 bg-primary hover:bg-primary/90 text-white rounded-lg h-12 flex items-center justify-center gap-2 font-semibold transition-all shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined text-sm">shopping_bag</span>
                  ADD TO BAG
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
