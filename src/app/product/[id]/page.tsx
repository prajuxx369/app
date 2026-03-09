import Header from "../../components/Header"
import BottomNav from "../../components/BottomNav"
import Image from "next/image"

export default function ProductDetail() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header title="LOUIS VUITTON" backButton />

      <main className="flex-1 pb-24">
        {/* Hero Gallery */}
        <div className="@container">
          <div className="w-full">
            <div className="relative aspect-[4/5] w-full bg-slate-200 dark:bg-slate-800">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkXBasJ-U3J2DxCtuSFbVAMc16tH0Pd_Ni4Y3e3k6DkreEq4pLXhWPh1riUg8SU_g56Yg_nQHhn1TtDXDD1JQxyUzNNRHnHQDmznUR6TRPY8NXrI72Z1H9Fvk6R8tblq3kMWM8E0Mj_mGvryEk1yHIGPBZAIVPnTstDezyGfeoqprWujs8-OjhMQmWfQHShq22kjPm_Ve8TOkuSN4CHCSbc3nilAsks4swfcqwimf3b-13Bk4_PQmtmgim_Ay3DcpUs_j4sGmPxig"
                alt="Louis Vuitton Capucines Handbag in Black Leather"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
                <div className="size-1.5 rounded-full bg-slate-900 dark:bg-white"></div>
                <div className="size-1.5 rounded-full bg-slate-900/30 dark:bg-white/30"></div>
                <div className="size-1.5 rounded-full bg-slate-900/30 dark:bg-white/30"></div>
                <div className="size-1.5 rounded-full bg-slate-900/30 dark:bg-white/30"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">Handbags</p>
              <h2 className="text-2xl font-bold leading-tight">Capucines MM</h2>
            </div>
            <span className="material-symbols-outlined text-slate-400 cursor-pointer">favorite</span>
          </div>
          <p className="text-xl font-semibold text-slate-900 dark:text-slate-100">₹ 5,85,000</p>

          <div className="mt-8 space-y-6">
            {/* Size Selection */}
            <div>
              <p className="text-sm font-bold mb-3 uppercase tracking-wider">Size</p>
              <div className="flex gap-3">
                <button className="flex-1 py-3 border-2 border-slate-900 dark:border-white text-sm font-bold">MM</button>
                <button className="flex-1 py-3 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-500">BB</button>
                <button className="flex-1 py-3 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-500">Mini</button>
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <p className="text-sm font-bold mb-3 uppercase tracking-wider">Colors</p>
              <div className="flex gap-4">
                <div className="size-8 rounded-full bg-slate-900 ring-2 ring-offset-2 ring-slate-900 dark:ring-offset-background-dark cursor-pointer"></div>
                <div className="size-8 rounded-full bg-[#E5D5C5] cursor-pointer"></div>
                <div className="size-8 rounded-full bg-[#8B4513] cursor-pointer"></div>
                <div className="size-8 rounded-full bg-[#DC143C] cursor-pointer"></div>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="pt-4 space-y-3">
              <button className="w-full bg-[#135bec] py-4 text-white font-bold rounded-lg uppercase tracking-widest text-sm flex items-center justify-center gap-2">
                Add to Bag
              </button>
              <button className="w-full border border-slate-900 dark:border-white py-4 text-slate-900 dark:text-white font-bold rounded-lg uppercase tracking-widest text-sm flex items-center justify-center gap-2">
                Check In-Store Availability
              </button>
            </div>
          </div>
        </div>

        {/* Detail Grid */}
        <div className="px-6 py-8 bg-white dark:bg-slate-900/50 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square relative bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
              <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuA94GNU49QBKlN1UxCZYSZ9qG1Zfella99c_s4uUMHBwGyZwoR5rDBFTGUfEdcw7sTG5Cty_j-DuhJFGWNBYFl-BckcjIkJKnQ5mLyAllwIzd6EUzNN_nhAi8Kma-5GfsO26P06G-PnjrUtF4CY6wDmwtl-Q_-lpOrN5pI8vG-c7UlWcXkCPb2_2DSIfoTG3TKgXQkEoMUDUpScyjtUVhwNUTyVwy2M6JBkCN5ZDB862A3hBfFVtPGowStYMQYvH3Yce54aidT_mTg" alt="Detail 1" fill className="object-cover" />
            </div>
            <div className="aspect-square relative bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
              <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQcaLGnpKSEmnPEjVdKAAY8Pdql0Fo1XqmYK9NhWvMQsyg5F_z9kfuswxAyO6PWewE_MvPxEYe_phHGy_QwjaqRF-R4AQQOvNRglYxa4nLiRIu8Z0P2n7KfByzcb6SUKNoOcluJgGVFI5p0bnYc4iforU5-Vq4ZHy90qn5obs_3KJPUeDVtYf_mJPTWDWvPNOXwxL6nil33HYjGdwnYT_iyed72Y1Is9t0NBWaHazbOqc1ukB2CB4Ptk_UM-XGovtTSTxVcoEKbwY" alt="Detail 2" fill className="object-cover" />
            </div>
          </div>
        </div>

        {/* Story Section */}
        <section className="p-6 space-y-8">
          <div>
            <h3 className="text-lg font-bold mb-4 uppercase tracking-wider">The Story</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Named after the Rue des Capucines in Paris, where Louis Vuitton opened his first store in 1854, the Capucines handbag was first introduced in 2013. A testament to fine leather craftsmanship, it features a unique flap that can be worn two ways: outside to reveal the Monogram Flower, or inside to display the leather-wrapped LV Initials.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4 uppercase tracking-wider">Craftsmanship</h3>
            <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-4">
              <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgJ2SvrO3uQKhUgIT59iDkdkQ1c6gbaw9a0NgSLl9PQ1zfN9tzIf2iR3nD1nUAY01zfQsA2XNET7dY_rrB1OGoHoj_EAzfaWt0Hq4PargHeMaQ3XOvBDlGHIZnmWulp6yfWhfxN4jmZ72QxrghaXF-ShWqU_N3AB_5MXzVUqg0AVkCxHMMDQWoXP4WDgUvbM9lkSOvzPJFhTP6Ixx-dwvzdZx4whyTLywk94hoJqqXI3df9306LronqxxQhd-vIh-T02Or8EG_K-A" alt="Craftsmanship" fill className="object-cover" />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-5xl">play_circle</span>
              </div>
            </div>
          </div>
        </section>

      </main>

      <BottomNav />
    </div>
  )
}
