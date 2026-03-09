import Link from "next/link"
import Header from "../../components/Header"
import BottomNav from "../../components/BottomNav"

export default function ReviewAndPay() {
  return (
    <div className="relative max-w-md mx-auto bg-white dark:bg-background-dark min-h-screen shadow-xl flex flex-col">
      <Header title="Review and Pay" backButton />

      <div className="flex-1 overflow-y-auto">
        {/* Order Summary Section */}
        <section className="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-slate-900 dark:text-slate-100 text-base font-bold leading-tight tracking-tight mb-4 uppercase text-xs tracking-[0.2em]">Order Summary</h3>
          <div className="flex items-start gap-4 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl">
            <div
              className="w-24 h-24 bg-center bg-no-repeat bg-cover rounded-lg shrink-0 border border-slate-200 dark:border-slate-700"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCw8RrjJSIOVsR6hMWa0FudDem1Vwcq4Yq7cj9qb17GrTzO2yc9IRl_fE7Se0_EHrUu8YEnfC_jd5WBIWklQsYskFAnMCNtB6B3Q4NE4qJ7W8cD3VkFvta8ictDc7_7_4QfFcJBq5mJjojIFzChnSC1IDpS7NmUqev9M4rjJqLs7X-4YdvrsgSrjkEqE4QHCun8rCoqZVp7kA3eCSoHS5Rns1XXAT2_01aNQRu_y3-5oOHbiU--pqrCKVPwoAVO6y6CYEZfxdYcQeM")' }}
            ></div>
            <div className="flex flex-col flex-1 py-1">
              <p className="text-slate-900 dark:text-slate-100 text-base font-bold leading-tight">Capucines MM</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-normal mt-1">Noir, Taurillon Leather</p>
              <p className="text-slate-900 dark:text-slate-100 text-sm font-semibold mt-auto">₹6,50,000.00</p>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex justify-between items-center">
              <p className="text-slate-500 dark:text-slate-400 text-sm">Subtotal</p>
              <p className="text-slate-900 dark:text-slate-100 text-sm font-medium">₹6,50,000.00</p>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-slate-500 dark:text-slate-400 text-sm">Shipping</p>
              <p className="text-primary text-sm font-medium">Complimentary</p>
            </div>
            <div className="pt-2 mt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <p className="text-slate-900 dark:text-slate-100 text-base font-bold">Total</p>
              <p className="text-slate-900 dark:text-slate-100 text-xl font-bold">₹6,50,000.00</p>
            </div>
          </div>
        </section>

        {/* Payment Methods Section */}
        <section className="p-4">
          <h3 className="text-slate-900 dark:text-slate-100 text-base font-bold leading-tight tracking-tight mb-4 uppercase text-xs tracking-[0.2em]">Payment Method</h3>
          <div className="space-y-3">
            {/* Credit/Debit Card */}
            <label className="relative flex items-center p-4 rounded-xl border-2 border-primary bg-primary/5 cursor-pointer">
              <input type="radio" name="payment" className="hidden" defaultChecked />
              <div className="flex items-center gap-3 w-full">
                <span className="material-symbols-outlined text-primary">credit_card</span>
                <div className="flex-1">
                  <p className="text-slate-900 dark:text-slate-100 text-sm font-bold">Credit / Debit Card</p>
                  <p className="text-slate-500 dark:text-slate-400 text-xs">Visa, Mastercard, Amex</p>
                </div>
                <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
                </div>
              </div>
            </label>

            {/* UPI */}
            <label className="relative flex items-center p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-colors cursor-pointer">
              <input type="radio" name="payment" className="hidden" />
              <div className="flex items-center gap-3 w-full">
                <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">account_balance_wallet</span>
                <div className="flex-1">
                  <p className="text-slate-900 dark:text-slate-100 text-sm font-bold">UPI</p>
                  <p className="text-slate-500 dark:text-slate-400 text-xs">Google Pay, PhonePe, Paytm</p>
                </div>
                <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-600"></div>
              </div>
            </label>

            {/* Net Banking */}
            <label className="relative flex items-center p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-colors cursor-pointer">
              <input type="radio" name="payment" className="hidden" />
              <div className="flex items-center gap-3 w-full">
                <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">account_balance</span>
                <div className="flex-1">
                  <p className="text-slate-900 dark:text-slate-100 text-sm font-bold">Net Banking</p>
                  <p className="text-slate-500 dark:text-slate-400 text-xs">All major Indian banks</p>
                </div>
                <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-600"></div>
              </div>
            </label>
          </div>

          {/* Card Form */}
          <div className="mt-6 space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">Card Number</label>
              <input type="text" placeholder="xxxx xxxx xxxx xxxx" className="w-full bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg p-3 text-sm focus:ring-primary focus:border-primary" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">Expiry Date</label>
                <input type="text" placeholder="MM/YY" className="w-full bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg p-3 text-sm focus:ring-primary focus:border-primary" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">CVV</label>
                <input type="password" placeholder="123" className="w-full bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg p-3 text-sm focus:ring-primary focus:border-primary" />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer Action */}
      <div className="p-4 bg-white dark:bg-background-dark border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2 mb-4 text-[10px] text-slate-400 dark:text-slate-500 justify-center">
          <span className="material-symbols-outlined text-xs">lock</span>
          <span>SECURE ENCRYPTED TRANSACTION</span>
        </div>
        <Link href="/splash" className="w-full flex justify-center bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] uppercase tracking-widest text-sm">
          Place Order • ₹6,50,000.00
        </Link>
        <p className="text-center text-[10px] text-slate-400 dark:text-slate-500 mt-3">
          By clicking "Place Order", you agree to our Terms & Conditions.
        </p>
      </div>

      <BottomNav />
    </div>
  )
}
