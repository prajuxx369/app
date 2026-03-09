import Image from "next/image";
import Link from "next/link";
import Header from "./components/Header";
import BottomNav from "./components/BottomNav";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header title="LOUIS VUITTON" />

      <main>
        {/* Hero Section */}
        <section className="relative h-[85vh] w-full overflow-hidden bg-slate-200">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.4)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuAqQZgjtbWVNMcAxkBB6qSTzAfxaAb1a3F8T8eSniJLy7ZQxXUcINQmNYFRBWnYNbV4ZinQtZ2rBoRudjeyoYzel_SWOO_YzWJGLs-u-mpTaypvhMPBLk7aREI6Qi3kFbYRTUyIM5awgxgAyIYE1XLSGfKW0weo_kZVCP_Rn1vBzGcAbq2dou97VgzqwRxY_oy_9mewirDCydFZfrlLdpc-D2Y85lGPYQIT3kVmH_u0c8wFZ9SL3d1Kxcn6g7BAQuqGgBRp8kAUMlo')",
            }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-24 text-center px-4">
            <span className="text-white text-xs uppercase tracking-[0.3em] mb-4">
              India Exclusive Preview
            </span>
            <h2 className="text-white font-serif text-4xl md:text-6xl mb-8 tracking-tight">
              Women's Spring-Summer 2026
            </h2>
            <div className="flex flex-col md:flex-row gap-4">
              <button className="min-w-[200px] border border-white bg-white text-slate-900 px-8 py-3 text-xs uppercase tracking-[0.2em] font-bold hover:bg-transparent hover:text-white transition-all">
                Discover the Collection
              </button>
              <button className="min-w-[200px] border border-white text-white px-8 py-3 text-xs uppercase tracking-[0.2em] font-bold hover:bg-white hover:text-slate-900 transition-all">
                Watch the Show
              </button>
            </div>
          </div>
        </section>

        {/* Category Grid */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/handbags" className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden mb-4 bg-slate-100 relative">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFleV3hiHZwoHCqT6-hx-7jrDCSOmaG_5QP3tScBGapQeaRrPi9xKTtwzFT01LTLCDBASGMjUYUAbDbyqAjOR0_vj4v7Ao_A0RKWaVStnMYImgczQLF2tVGfs-afFDjezhBWLtImS2dKKhO1d86YvLToLoJ-yt-0_y19V2CPzLXH91tB49cm6GMya2VJr7FJzpxSzhgEG_Q9UbkFHmWY-j_grTHyiWncUfzeuuQhHB-pPBdOPMJ341NN8a2j-aLII3TQzjV2dhf6g"
                  alt="Women"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="font-serif text-xl mb-1 italic">Women</h3>
              <p className="text-[10px] uppercase tracking-widest text-slate-500">
                Explore Handbags & Accessories
              </p>
            </Link>

            <div className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden mb-4 bg-slate-100 relative">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXL36wJW2W4EKEF2np6Pz3R4QYGOhiXmv9jnuyCRCeu6LjvjisK43AEOwTko-RH1p-d8rXUAhqJD-X3REgxah6tkPPFi1MskQ2w9ulY6S_N0rPALhECkLdaM4x64i8OW7ba-smP1UM7NvfgVXDGWw6ebI2a66KniSvUPAPkIWUtRm23TQKEcxEDMpOsfO7EowCWdlLTkNItNlb47XOL_MmpBtZf37et4bPgyVg6NaJ4dq0R66q6JhJ8HQg3mRxJifgcOnZppNdnzg"
                  alt="Men"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="font-serif text-xl mb-1 italic">Men</h3>
              <p className="text-[10px] uppercase tracking-widest text-slate-500">
                New Ready-to-Wear
              </p>
            </div>

            <div className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden mb-4 bg-slate-100 relative">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBP1wGywpl4dL4bqvpUAEV3u-REv-HSExassucTsuV-SKlqum4gDDYrhHmcFeeuK14mZpHN7gfvzBCH-4eFawSKmO6EII5EX_scrLxB4mcAK0hVc0UuWg0R10MEY3EiE89eHFHjqo3s-00IpPnnsfxif_ch4DH0Jc8O21klMNyX7MY84_0TsPN7Wfm7zHXWL55cHi4w09Pn_2VoZISz_c-xENOvYsK59RSb18NLQyncwtsjYGdGBkq3bj9b_BHzi5elRqUewJaedZE"
                  alt="Perfumes"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="font-serif text-xl mb-1 italic">Perfumes</h3>
              <p className="text-[10px] uppercase tracking-widest text-slate-500">
                A Journey of Senses
              </p>
            </div>

            <div className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden mb-4 bg-slate-100 relative">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDR8ynIlniisuo_JBvRGTyDQoMdyvRz5_CZPw8RkaKoXsABz0Yo7pAC8gmGM_56054MDsfGXZewZxeI3Alt5LjIz7dNwK_dlJ5E1G6P1liSpRf7s-OkrF4R55eXRhVYX55ogPl8fA_k-pjqf9d16HttgOkh_ZUQ_WL4MdsKVMZNTmOeQ5zk6PVEoqb39-O7LtuQeKAccxZhrWFalmIYWQuBE2v42OjuXIZqNRhnwZy8xRV5cVTxhriam19EjtO-xGI8LL27hGnES3o"
                  alt="Gifts"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="font-serif text-xl mb-1 italic">Gifts</h3>
              <p className="text-[10px] uppercase tracking-widest text-slate-500">
                For Your Loved Ones
              </p>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-20 bg-slate-100 dark:bg-slate-900 mt-12 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold tracking-widest uppercase mb-4">
              The Maison Newsletter
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-lg mx-auto">
              Be the first to discover the latest collections and inspirations
              from the heart of the Maison.
            </p>
            <div className="flex max-w-md mx-auto">
              <input
                className="flex-1 bg-white dark:bg-slate-800 border-none px-6 py-4 rounded-l-lg focus:ring-2 focus:ring-primary outline-none"
                placeholder="Enter your email"
                type="email"
              />
              <button className="bg-[#135bec] text-white px-8 py-4 rounded-r-lg font-bold text-sm tracking-widest uppercase">
                Sign Up
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Space */}
      <footer className="bg-white dark:bg-[#101622] py-12 px-8 border-t border-slate-200 dark:border-slate-800 pb-24">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
          <p className="text-xs font-bold tracking-widest uppercase opacity-60">
            © 2024 Louis Vuitton Malletier
          </p>
          <div className="flex gap-8">
            <Link
              className="text-xs font-bold tracking-widest uppercase opacity-60 hover:opacity-100"
              href="#"
            >
              Legal Notice
            </Link>
            <Link
              className="text-xs font-bold tracking-widest uppercase opacity-60 hover:opacity-100"
              href="#"
            >
              Privacy Policy
            </Link>
            <Link
              className="text-xs font-bold tracking-widest uppercase opacity-60 hover:opacity-100"
              href="#"
            >
              Cookies
            </Link>
          </div>
        </div>
      </footer>

      <BottomNav />
    </div>
  );
}
