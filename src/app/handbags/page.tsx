import Header from "../components/Header"
import BottomNav from "../components/BottomNav"
import Image from "next/image"
import Link from "next/link"

const products = [
  {
    id: '1',
    name: 'Neverfull MM',
    price: '$2,030.00',
    material: 'Monogram Canvas',
    tag: 'Iconic',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaL3LMKMPXlh9xlQX7RqE6eVqb-Erg0s-0z3CHtfGhKO2UGHgH3sHNGq8mvPFcjjop4pyXvPLHDvhuXp_ne8_lPUKPgyMInKl9fVr9dzXKwtoXjThRS0y7c1xmWIySJHhD3SNJ04jNNQB7giCWFEJ1eeaEA4akB514r13Qv8pHwAmlUDhXC4K7D-97paKWJs5fc4uoRc0RDLbe5QXfsriZcTpZfhxU-yQYL1Gu0BQtQf2ER7B5jVu7SXyzlDEsAxTU7IF3SmUuuhI'
  },
  {
    id: '2',
    name: 'Capucines Mini',
    price: '$6,100.00',
    material: 'Taurillon Leather',
    tag: 'Available in 3 Colors',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAVJptBi8Qk5G2fe2HESpz7q2koC20nlDOrnqrpetg_ByQUgSyZ1wkc6_tjCltHNPxJ4UVyerEEXzvAnvSvxgb57mKIsFfm3OPWzFrUM2F5QlTd6pY_Vw5DeZDWWnOe2usILUaY4JDe86QDZi5CZoT8tl6zvGeOkMGVpV4AdO_PGpNPSpfpjpSWsIzIWvxqm2u_NWWbVdW_mGjQmpZY4j7za8OVO1gCU0c86DiGdo8j2z9xZ24kZlpSgiKXMz9oYEa-MIIDO2Z1zI'
  },
  {
    id: '3',
    name: 'OnTheGo GM',
    price: '$3,100.00',
    material: 'Monogram Giant',
    tag: 'New',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAQ_r38eLAtrHU99H8-dv_N8NGYuweDfcAbo7QF6TOkrbhgI2-O-nx_ZDvN7bom3txT6gA8bo3mz3UZ7ze-wYDit7EPgzVg449dh-egkzBYZIY5w2dOzLcWd8-BRYgYdO_xG7fW53uoLSwO5mO1yv8Yz1VUj8NK9AocKbOIvQQEe0JGtr7teuoefWnbQMyQViFJ8PPaqXD9Cfx1uQ8yD-oAtdXMqow5bgFQRh47lZx-2ZnT8AgtewxIIrO8YZYeSDc_E61hFtsmZw'
  },
  {
    id: '4',
    name: 'Speedy Bandoulière 25',
    price: '$1,820.00',
    material: 'Monogram Canvas',
    tag: 'Iconic',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1Q9dZs13YewLD6tkhnClQFNIl284t9z2yz987oflNDF2pe7UlCxUpOCRgCqZU60Ok2bJEywy3iir-Bi0Vhoc7DU33EmiSfFhfyc-VJOxRUFQUVZwLyaXvqh98giDF548nUDJKqv0UBmNY8G9zMNazPEC9S0RVVM5Ps_qRgBT-ZFfT0doZvqnZDamUJy-KAHwJv9i7Ih_i40b1jilHKbu7f4YRpdkf86Mvts1LOXRaheXkOqd5v1A25sg0YlRj9GUVoi-OcnkiI-o'
  }
]

export default function HandbagsPage() {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      <Header title="Louis Vuitton" showBag showSearch showMenu />

      <div className="flex border-t border-slate-200 dark:border-slate-800 px-4 overflow-x-auto no-scrollbar justify-center">
        <Link href="#" className="flex flex-col items-center justify-center border-b-2 border-primary text-slate-900 dark:text-slate-100 px-4 py-3 whitespace-nowrap">
          <span className="text-xs font-bold uppercase tracking-wider">All Handbags</span>
        </Link>
        <Link href="#" className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 px-4 py-3 whitespace-nowrap">
          <span className="text-xs font-bold uppercase tracking-wider">New In</span>
        </Link>
        <Link href="#" className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 px-4 py-3 whitespace-nowrap">
          <span className="text-xs font-bold uppercase tracking-wider">Monogram</span>
        </Link>
      </div>

      <main className="max-w-7xl mx-auto pb-24">
        <div className="p-6 text-center">
          <h2 className="text-3xl font-light mb-2">Women's Handbags</h2>
          <p className="text-slate-500 text-sm">Discover the latest collections of iconic luxury bags.</p>
        </div>

        <div className="flex gap-3 px-4 pb-6 overflow-x-auto no-scrollbar items-center sticky top-[105px] z-40 bg-background-light/50 dark:bg-background-dark/50 backdrop-blur-sm py-2">
          <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 hover:border-primary">
            <span className="text-xs font-semibold uppercase tracking-tight">Material</span>
            <span className="material-symbols-outlined text-lg">expand_more</span>
          </button>
          <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 hover:border-primary">
            <span className="text-xs font-semibold uppercase tracking-tight">Color</span>
            <span className="material-symbols-outlined text-lg">expand_more</span>
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-slate-200 dark:bg-slate-800 border-y border-slate-200 dark:border-slate-800">
          {products.map(product => (
            <div key={product.id} className="group relative flex flex-col bg-white dark:bg-background-dark p-4 transition-all">
              <button className="absolute top-6 right-6 z-10 p-2 rounded-full bg-white/80 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-xl">favorite</span>
              </button>
              <Link href={`/product/${product.id}`} className="aspect-[3/4] overflow-hidden mb-4 bg-slate-50 dark:bg-slate-900 rounded-lg relative">
                <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </Link>
              <div className="space-y-1">
                <p className={`text-[10px] uppercase font-bold tracking-widest ${product.tag === 'New' || product.tag === 'Iconic' ? 'text-primary' : 'text-slate-400'}`}>{product.tag}</p>
                <h3 className="text-sm font-medium">{product.name}</h3>
                <p className="text-xs text-slate-500">{product.material}</p>
                <p className="text-sm font-bold pt-2">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
