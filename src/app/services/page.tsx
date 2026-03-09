import Link from "next/link"
import Header from "../components/Header"
import BottomNav from "../components/BottomNav"
import Image from "next/image"

export default function Services() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden antialiased">
      <Header title="Louis Vuitton" showBag showMenu />

      {/* Hero Section */}
      <header className="@container">
        <div className="@[480px]:px-4 @[480px]:py-4">
          <div
            className="bg-cover bg-center flex flex-col justify-end overflow-hidden bg-slate-200 dark:bg-slate-800 @[480px]:rounded-xl min-h-[450px] relative"
            style={{ backgroundImage: 'linear-gradient(to top, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 50%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDrbejuP3beY7tCBERpTwqx9NcTYD_qF57qozcEBL7khChEcmWDVBtJ0QPLiWouh_D06hvevua-pRQfqZM7l0_FJEeav92yG05XpYesXMpL5tkFZVoXJJXTTbbGhric8argoYxZqdrKyUDdJo8-tho5SZO0ovYUH4IaUD86XS3bKxkcKXbgwcXqYmUBosf0ggmRxwHx2ABbQJbNOB2wDzyhpB51Bv8OUNntDlRXz_ECCQR9s1au77SxWfX1BVSrWfGvTgbgwCIS_UE")' }}
          >
            <div className="flex flex-col p-6 gap-2 relative z-10">
              <p className="text-white/80 text-xs font-bold tracking-[0.3em] uppercase">The World of LV</p>
              <h2 className="text-white text-4xl font-light leading-tight">Client Services</h2>
              <p className="text-white/90 text-sm max-w-xs mt-2 font-light">Experience the height of personalization and care, tailored specifically for our Indian clientele.</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto pb-24 w-full">
        {/* Personal Advisors Section */}
        <section className="px-4 pt-10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-medium tracking-tight">Personal Advisors</h3>
            <div className="h-[1px] flex-1 bg-slate-200 dark:bg-slate-800 mx-4"></div>
          </div>
          <div className="group relative overflow-hidden rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <div
              className="aspect-[16/9] w-full bg-cover bg-center"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAieMuebF7JxYI3sLadQmDKm43qYq0fnOHt4CheYhhqWAik5iezISdYxQ48of867C_aDZVilNkQrhtm3tA32u10tZKNKxaov5OGPD2jsMPkl1WDRnuiGjarbI5BsnVsJt53PaKXMQzEM9UVHvZ8ohpGoSAlA2Xs0lzRdf811N7fYtqUIMjzxPjLyEhADxkEwVGklE1OaMW3irlJcVE_b6Kqmh-3-ehLUDhM4e1q0uGqIsO5pZ7SDATHgqnvr8G8sjRCDFDGL8BnWcA")' }}
            ></div>
            <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h4 className="text-lg font-semibold">Your Dedicated Advisor</h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">Exclusive styling sessions and private virtual appointments with our luxury specialists.</p>
              </div>
              <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full text-sm font-medium transition-colors shrink-0">
                Contact Now
              </button>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="px-4 pt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Repairs & Care */}
            <div className="flex flex-col gap-4">
              <div className="aspect-square relative rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9dhXI69QggFC-vcfV5c1dcna2_SMbQ65OgSNVCEQPkHlwd6loiKaSTe-LEGXWzI1_GfNT5pyyqYnLqgm7Trot-oPxBqUUSykWCqXrJ0XhlHS3FLfq5gXulmhqtmSEHwqBMUFSqQezJrQssy5LO62ERPofnfPqlGL2YvBMuVW_93NathpBhloijQ0ZXhOyReEsSGcIdxQ8BYaNuSrL4ZIunZlTtzEQS-5yd5LqjUvT7NXK0GA8blcd77CSLCvBRZSHb5zkZlgbLas" alt="Repairs & Care" fill className="object-cover" />
              </div>
              <div>
                <h4 className="text-lg font-medium mb-1">Repairs & Care</h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-3">Entrust your creations to our artisans. Track your repair status or book a maintenance consultation.</p>
                <Link href="#" className="text-primary text-sm font-medium flex items-center gap-1 group">
                  Discover the process
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Personalization */}
            <div className="flex flex-col gap-4">
              <div className="aspect-square relative rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLpvBZK_GCjuInKMp3FYWjqX97B-4-KyUmyoDg6ezl1VeQVmVhsYWgRUSdFVXV9Yu92oiUM1sJR5r-Nf4yN4ZoC6hzR3Sug_Ifw7ncbuhSVRQvGo1uqHWdHvJkYwBi5GvjUw2rqqIP4MdnYD-6qsF3T6HAUw6Y56zha5mWq_vILF8Si6r8Kdjmzq7Dw95Y3aFkyHCV49K3tLfHQPFEHAWKIPykPQhExAxGp1Xt047Gl0YFDq2fOSytKb52BfP_OwUxALfI2mVgc7o" alt="Personalization" fill className="object-cover" />
              </div>
              <div>
                <h4 className="text-lg font-medium mb-1">Personalization</h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-3">Hot stamping, hand-painting, and bespoke engraving. Make your Louis Vuitton uniquely yours.</p>
                <Link href="/services/personalization" className="text-primary text-sm font-medium flex items-center gap-1 group">
                  Personalize your piece
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Art of Gifting */}
        <section className="px-4 pt-12 mb-12">
          <div className="relative overflow-hidden rounded-xl bg-slate-900 text-white min-h-[300px] flex items-center p-8">
            <div className="absolute inset-0 z-0 opacity-60">
              <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDi9GLoGvrIy6tsRqsXzFbiD15GljhH5VsoZv9ib5xHkN8jrUYxbcPGXQmbkHiCQWE3oj0zMFu6sqSY5Ma4XVaztqjF4BxktF3VnXkK-AkZJVeFkc-2P6QeC5H7xy88hdnwDlUWUVvDZY2e_st9qgFLM7JoRzf596Bflo9ydNsnWnKk4zakzKOwsB9FuAcfnOS1igTZgdvSgg6GbFmXTKe7hueoyjYulztv6C0T1mL2aJsD3-hbiXey8Lwm1mzwsL224h0psRS0wsI" alt="Art of Gifting" fill className="object-cover" />
            </div>
            <div className="relative z-10 max-w-md">
              <h3 className="text-3xl font-light mb-4">The Art of Gifting</h3>
              <p className="text-white/80 text-sm mb-6 leading-relaxed">Whether for a loved one or a special occasion, discover our complimentary iconic packaging and personalized notes.</p>
              <button className="bg-white text-slate-900 px-6 py-2.5 rounded-full text-sm font-medium hover:bg-slate-100 transition-colors">
                Select a Gift
              </button>
            </div>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
