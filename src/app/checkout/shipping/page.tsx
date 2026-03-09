import Link from "next/link"
import Header from "../../components/Header"
import BottomNav from "../../components/BottomNav"

export default function Shipping() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden">
      <Header title="Shipping" backButton />

      {/* Progress Indicator */}
      <div className="flex flex-col gap-3 p-6 bg-white dark:bg-slate-900">
        <div className="flex gap-6 justify-between items-end">
          <p className="text-slate-900 dark:text-slate-100 text-sm font-semibold uppercase tracking-wider">Delivery Details</p>
          <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">Step 2 of 3</p>
        </div>
        <div className="rounded-full bg-slate-100 dark:bg-slate-800 h-1">
          <div className="h-1 rounded-full bg-primary" style={{ width: '66%' }}></div>
        </div>
      </div>

      <main className="flex-1 max-w-2xl mx-auto w-full pb-20">
        {/* Delivery Method Toggle */}
        <div className="px-6 py-6">
          <h3 className="text-slate-900 dark:text-slate-100 text-sm font-bold uppercase tracking-widest mb-4">Delivery Method</h3>
          <div className="flex h-12 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
            <label className="flex cursor-pointer h-full grow items-center justify-center rounded-lg px-4 has-[:checked]:bg-white dark:has-[:checked]:bg-slate-700 has-[:checked]:shadow-sm text-slate-500 dark:text-slate-400 has-[:checked]:text-primary text-sm font-semibold transition-all">
              <span className="truncate">Home Delivery</span>
              <input type="radio" name="delivery_method" value="Ship to Address" className="invisible w-0" defaultChecked />
            </label>
            <label className="flex cursor-pointer h-full grow items-center justify-center rounded-lg px-4 has-[:checked]:bg-white dark:has-[:checked]:bg-slate-700 has-[:checked]:shadow-sm text-slate-500 dark:text-slate-400 has-[:checked]:text-primary text-sm font-semibold transition-all">
              <span className="truncate">Click & Collect</span>
              <input type="radio" name="delivery_method" value="Click & Collect" className="invisible w-0" />
            </label>
          </div>
        </div>

        {/* Shipping Address Form */}
        <section className="px-6 py-4 bg-white dark:bg-slate-900 rounded-xl mx-4 mb-6 shadow-sm">
          <h3 className="text-slate-900 dark:text-slate-100 text-sm font-bold uppercase tracking-widest mb-6">Shipping Address</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">First Name</label>
              <input type="text" placeholder="Enter first name" className="border-0 border-b border-slate-200 dark:border-slate-700 bg-transparent py-2 focus:ring-0 focus:border-primary text-slate-900 dark:text-slate-100 placeholder:text-slate-300" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Last Name</label>
              <input type="text" placeholder="Enter last name" className="border-0 border-b border-slate-200 dark:border-slate-700 bg-transparent py-2 focus:ring-0 focus:border-primary text-slate-900 dark:text-slate-100 placeholder:text-slate-300" />
            </div>
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Street Address</label>
              <input type="text" placeholder="Flat, house name/number, street" className="border-0 border-b border-slate-200 dark:border-slate-700 bg-transparent py-2 focus:ring-0 focus:border-primary text-slate-900 dark:text-slate-100 placeholder:text-slate-300" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Town / City</label>
              <input type="text" placeholder="Enter city" className="border-0 border-b border-slate-200 dark:border-slate-700 bg-transparent py-2 focus:ring-0 focus:border-primary text-slate-900 dark:text-slate-100 placeholder:text-slate-300" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Postcode</label>
              <input type="text" placeholder="Enter postcode" className="border-0 border-b border-slate-200 dark:border-slate-700 bg-transparent py-2 focus:ring-0 focus:border-primary text-slate-900 dark:text-slate-100 placeholder:text-slate-300" />
            </div>
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Phone Number</label>
              <input type="tel" placeholder="+1 (___) ___ ____" className="border-0 border-b border-slate-200 dark:border-slate-700 bg-transparent py-2 focus:ring-0 focus:border-primary text-slate-900 dark:text-slate-100 placeholder:text-slate-300" />
            </div>
          </div>
        </section>

        {/* Delivery Speed Options */}
        <section className="px-6 py-6">
          <h3 className="text-slate-900 dark:text-slate-100 text-sm font-bold uppercase tracking-widest mb-4">Delivery Speed</h3>
          <div className="flex flex-col gap-3">
            <label className="relative flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 transition-all hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:ring-1 has-[:checked]:ring-primary">
              <input type="radio" name="speed" value="standard" className="absolute opacity-0" defaultChecked />
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">Standard Delivery</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">Estimated 3-5 business days</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-tighter">Complimentary</span>
              </div>
            </label>
            <label className="relative flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 transition-all hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:ring-1 has-[:checked]:ring-primary">
              <input type="radio" name="speed" value="express" className="absolute opacity-0" />
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">Express Delivery</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">Estimated 1-2 business days</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">$35.00</span>
              </div>
            </label>
            <label className="relative flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 transition-all hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:ring-1 has-[:checked]:ring-primary">
              <input type="radio" name="speed" value="overnight" className="absolute opacity-0" />
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100">Premium Overnight</span>
                  <span className="bg-primary/10 text-primary text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Fastest</span>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Next business day delivery</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">$60.00</span>
              </div>
            </label>
          </div>
        </section>

        {/* Gift Options Hint */}
        <div className="px-6 py-4 mx-4 mb-12 bg-primary/5 rounded-xl border border-primary/10 flex items-start gap-3">
          <span className="material-symbols-outlined text-primary text-xl">featured_seasonal_and_gifts</span>
          <div>
            <h4 className="text-xs font-bold text-primary uppercase tracking-wider">Signature Packaging</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-1">All orders are delivered in our signature Louis Vuitton packaging, reflecting the Maison's heritage of excellence.</p>
          </div>
        </div>
      </main>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 p-4 border-t border-slate-200 dark:border-slate-800 z-20">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Amount</span>
            <span className="text-lg font-bold text-slate-900 dark:text-slate-100">$2,450.00</span>
          </div>
          <Link href="/checkout/payment" className="bg-primary hover:bg-primary/90 text-white font-bold py-4 px-10 rounded-lg transition-colors uppercase tracking-[0.2em] text-sm flex items-center gap-2">
            Payment
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
