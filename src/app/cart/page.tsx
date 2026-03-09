import Link from "next/link"
import Header from "../components/Header"
import BottomNav from "../components/BottomNav"

export default function ShoppingBag() {
  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-md mx-auto bg-white dark:bg-slate-900 shadow-xl overflow-x-hidden">
      <Header title="Shopping Bag" backButton showSearch />

      {/* Bag Summary Header */}
      <div className="px-6 pt-6 pb-2">
        <h2 className="text-slate-900 dark:text-slate-100 text-sm font-semibold uppercase tracking-widest">My Selection (1)</h2>
      </div>

      {/* Product Item */}
      <div className="flex gap-6 bg-white dark:bg-slate-900 px-6 py-6 border-b border-slate-50 dark:border-slate-800">
        <div
          className="bg-slate-100 dark:bg-slate-800 bg-center bg-no-repeat aspect-[4/5] bg-cover rounded-lg w-32 shrink-0 shadow-sm"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCj2Zk6uAJwUOpWLiMg4JsSzNhSnGWGNIi7M7Be2xXIMKkxs27MZ-3FjxgrkQ4DY8IgDt6Xnm-2aqScIk7A5eWcSkMTGe86B_cUdMv1Aka2RZ9mhgy1jPeTL2QjAobQ4SXicGPMBTGyb92vKj0AiR_QO7aXzfl0y76HL3H-mfv0w9BgAb4Sp1ISKjtwvqxsy8WKC0wGuKq9kGW-cGMczY_KElH2GT1-FmpDsfngmGeGtNy1TmD6U_-1y6ex1TII8honx9mwEM2PHk0")' }}
        ></div>

        <div className="flex flex-1 flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <p className="text-slate-900 dark:text-slate-100 text-lg font-medium leading-tight mb-1">Capucines MM</p>
              <button className="text-slate-400 hover:text-red-500">
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-normal mb-1">Black / Gold hardware</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-normal">M42259</p>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-4 text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-800 rounded-lg p-1">
              <button className="text-lg font-medium flex h-8 w-8 items-center justify-center rounded-md hover:bg-white dark:hover:bg-slate-700 transition-all shadow-sm">-</button>
              <span className="text-base font-semibold w-4 text-center">1</span>
              <button className="text-lg font-medium flex h-8 w-8 items-center justify-center rounded-md hover:bg-white dark:hover:bg-slate-700 transition-all shadow-sm">+</button>
            </div>
            <p className="text-slate-900 dark:text-slate-100 text-lg font-bold">$7,700.00</p>
          </div>
        </div>
      </div>

      {/* Gifting Section */}
      <div className="p-6">
        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined">featured_seasonal_and_gifts</span>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-slate-900 dark:text-slate-100 text-base font-bold leading-tight">Gifting Options</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">Each order is presented in a signature box with a personalized message.</p>
            </div>
          </div>
          <button className="flex w-full cursor-pointer items-center justify-center rounded-lg h-11 border-2 border-primary text-primary hover:bg-primary/5 text-sm font-bold uppercase tracking-widest transition-colors">
            Add Gift Message
          </button>
        </div>
      </div>

      {/* Delivery Info */}
      <div className="px-6 py-2">
        <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
          <span className="material-symbols-outlined text-slate-500">local_shipping</span>
          <div className="flex flex-col">
            <p className="text-slate-900 dark:text-slate-100 text-sm font-semibold">Estimated Delivery</p>
            <p className="text-slate-500 dark:text-slate-400 text-xs">Standard: Oct 24 - Oct 26 (Complimentary)</p>
          </div>
        </div>
      </div>

      {/* Order Summary & Checkout */}
      <div className="mt-auto p-6 bg-slate-50 dark:bg-slate-800/50 rounded-t-[2rem]">
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <p className="text-slate-500 dark:text-slate-400 text-sm">Subtotal</p>
            <p className="text-slate-900 dark:text-slate-100 text-sm font-medium">$7,700.00</p>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-slate-500 dark:text-slate-400 text-sm">Shipping</p>
            <p className="text-emerald-600 dark:text-emerald-400 text-sm font-medium uppercase tracking-tighter">Complimentary</p>
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-slate-200 dark:border-slate-700">
            <p className="text-slate-900 dark:text-slate-100 text-lg font-bold uppercase tracking-tight">Total</p>
            <p className="text-slate-900 dark:text-slate-100 text-xl font-bold">$7,700.00</p>
          </div>
        </div>

        <Link href="/checkout/shipping" className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 bg-primary text-white text-base font-bold uppercase tracking-widest shadow-lg shadow-primary/30 hover:brightness-110 active:scale-[0.98] transition-all">
          Proceed to Checkout
        </Link>
        <p className="text-center text-slate-400 dark:text-slate-500 text-[10px] mt-4 uppercase tracking-[0.2em]">Secure Checkout • 100% Guaranteed</p>
      </div>

      <BottomNav />
    </div>
  )
}
