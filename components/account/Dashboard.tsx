"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import { useWishlist } from "@/context/WishlistContext";
import { formatPrice } from "@/lib/utils";

type Tab = "overview" | "orders" | "addresses" | "wishlist" | "settings";

const TABS: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "orders", label: "Orders" },
  { id: "addresses", label: "Addresses" },
  { id: "wishlist", label: "Wishlist" },
  { id: "settings", label: "Settings" },
];

const ORDERS: { id: string; date: string; status: string; total: number; items: number; image: string }[] = [];

export function Dashboard({ email, onSignOut }: { email: string; onSignOut: () => void }) {
  const [tab, setTab] = useState<Tab>("overview");
  const [showAddressForm, setShowAddressForm] = useState(false);
  const { wishlist } = useWishlist();

  return (
    <div className="w-full grid md:grid-cols-[220px_1fr] gap-10 md:gap-16">
      {/* Sidebar */}
      <aside>
        <div className="mb-8">
          <p className="font-heading text-lg text-[#F5F2EF]">Welcome back</p>
          <p className="font-sans text-xs text-[#F5F2EF]/40 truncate">{email}</p>
        </div>
        <nav className="flex flex-col gap-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`text-left px-4 py-2.5 font-sans text-xs uppercase tracking-widest transition-colors ${
                tab === t.id ? "bg-[#E50914]/10 text-[#E50914] border-l-2 border-[#E50914]" : "text-[#F5F2EF]/60 hover:text-[#F5F2EF] border-l-2 border-transparent"
              }`}
            >
              {t.label}
            </button>
          ))}
          <button
            onClick={onSignOut}
            className="text-left px-4 py-2.5 font-sans text-xs uppercase tracking-widest text-[#F5F2EF]/40 hover:text-[#E50914] transition-colors mt-4 border-t border-white/[0.06] pt-4"
          >
            Sign Out
          </button>
        </nav>
      </aside>

      {/* Content */}
      <div>
        {tab === "overview" && (
          <div className="space-y-8">
            <h2 className="font-heading text-2xl text-[#F5F2EF]">Account Overview</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Orders", value: ORDERS.length },
                { label: "Wishlist", value: wishlist.length },
              ].map((stat) => (
                <div key={stat.label} className="border border-white/[0.08] p-5 text-center">
                  <p className="font-heading text-3xl text-[#E50914]">{stat.value}</p>
                  <p className="font-sans text-[10px] uppercase tracking-widest text-[#F5F2EF]/50 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
            <div>
              <h3 className="font-heading text-lg text-[#F5F2EF] mb-4">Most Recent Order</h3>
              {ORDERS.length > 0 ? (
                <OrderRow order={ORDERS[0]} />
              ) : (
                <div className="border border-white/[0.08] p-6 text-center space-y-3">
                  <p className="font-sans text-sm text-[#F5F2EF]/50">No orders placed yet.</p>
                  <Link href="/shop" className="inline-block font-sans text-xs uppercase tracking-widest text-[#E50914] hover:underline">
                    Browse Shop →
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "orders" && (
          <div className="space-y-6">
            <h2 className="font-heading text-2xl text-[#F5F2EF] mb-2">Order History</h2>
            {ORDERS.length > 0 ? (
              ORDERS.map((order) => <OrderRow key={order.id} order={order} />)
            ) : (
              <div className="border border-white/[0.08] p-8 text-center space-y-3">
                <p className="font-sans text-sm text-[#F5F2EF]/50">You haven&apos;t placed any orders yet.</p>
                <Link href="/shop" className="inline-block font-sans text-xs uppercase tracking-widest text-[#E50914] hover:underline">
                  Explore Store →
                </Link>
              </div>
            )}
          </div>
        )}

        {tab === "addresses" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl text-[#F5F2EF]">Saved Addresses</h2>
              <Button variant="outline" size="sm" onClick={() => setShowAddressForm((s) => !s)}>
                {showAddressForm ? "Cancel" : "Add Address"}
              </Button>
            </div>

            {showAddressForm && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setShowAddressForm(false);
                }}
                className="border border-white/[0.08] p-6 grid sm:grid-cols-2 gap-4"
              >
                <input required placeholder="Full Name" className="bg-[#1A0A0A] border border-white/[0.08] px-3 py-2.5 text-sm text-[#F5F2EF] outline-none focus:border-[#E50914]/50 sm:col-span-2" />
                <input required placeholder="Street Address" className="bg-[#1A0A0A] border border-white/[0.08] px-3 py-2.5 text-sm text-[#F5F2EF] outline-none focus:border-[#E50914]/50 sm:col-span-2" />
                <input required placeholder="City" className="bg-[#1A0A0A] border border-white/[0.08] px-3 py-2.5 text-sm text-[#F5F2EF] outline-none focus:border-[#E50914]/50" />
                <input required placeholder="Postal Code" className="bg-[#1A0A0A] border border-white/[0.08] px-3 py-2.5 text-sm text-[#F5F2EF] outline-none focus:border-[#E50914]/50" />
                <Button type="submit" variant="filled" size="md" className="sm:col-span-2">
                  Save Address
                </Button>
              </form>
            )}

            <div className="border border-white/[0.08] p-6">
              <p className="font-sans text-xs uppercase tracking-widest text-[#E50914] mb-2">Default</p>
              <p className="font-sans text-sm text-[#F5F2EF]">Alex Sterling</p>
              <p className="font-sans text-sm text-[#F5F2EF]/60">14 Cathedral Row, Suite 3</p>
              <p className="font-sans text-sm text-[#F5F2EF]/60">New Haven Quarter, NH 06510</p>
            </div>
          </div>
        )}

        {tab === "wishlist" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl text-[#F5F2EF]">Wishlist</h2>
              <Link href="/wishlist" className="font-sans text-xs uppercase tracking-widest text-[#E50914] hover:text-[#660000]">
                View Full Wishlist →
              </Link>
            </div>
            {wishlist.length === 0 ? (
              <p className="font-sans text-sm text-[#F5F2EF]/50">You haven&apos;t saved any pieces yet.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {wishlist.slice(0, 6).map((item) => (
                  <Link key={item.productId} href={`/shop/${item.slug}`} className="border border-white/[0.08] p-3">
                    <div className="relative aspect-[4/5] bg-black rounded-sm overflow-hidden mb-2">
                      <ProductImage src={item.image} alt={item.name} fill />
                    </div>
                    <p className="font-sans text-xs text-[#F5F2EF] truncate">{item.name}</p>
                    <p className="font-sans text-xs text-[#E50914]">{formatPrice(item.price)}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "settings" && (
          <div className="space-y-6 max-w-md">
            <h2 className="font-heading text-2xl text-[#F5F2EF] mb-2">Settings</h2>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-[#F5F2EF]/50 mb-2">Email</label>
                <input defaultValue={email} className="w-full bg-[#1A0A0A] border border-white/[0.08] px-4 py-3 text-sm text-[#F5F2EF] outline-none focus:border-[#E50914]/50" />
              </div>
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-widest text-[#F5F2EF]/50 mb-2">New Password</label>
                <input type="password" placeholder="••••••••" className="w-full bg-[#1A0A0A] border border-white/[0.08] px-4 py-3 text-sm text-[#F5F2EF] outline-none focus:border-[#E50914]/50" />
              </div>
              <label className="flex items-center gap-2.5">
                <input type="checkbox" defaultChecked className="w-3.5 h-3.5 accent-[#E50914]" />
                <span className="font-sans text-xs text-[#F5F2EF]/70">Email me about restocks and new collections</span>
              </label>
              <Button type="submit" variant="filled" size="md">
                Save Changes
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

function OrderRow({ order }: { order: (typeof ORDERS)[number] }) {
  return (
    <div className="flex items-center gap-4 border border-white/[0.08] p-4">
      <div className="relative w-14 aspect-[4/5] bg-black rounded-sm overflow-hidden flex-shrink-0">
        <ProductImage src={order.image} alt="" fill />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-sans text-sm text-[#F5F2EF]">{order.id}</p>
        <p className="font-sans text-[10px] uppercase tracking-widest text-[#F5F2EF]/40">
          {order.date} · {order.items} item{order.items > 1 ? "s" : ""}
        </p>
      </div>
      <span
        className={`font-sans text-[10px] uppercase tracking-widest px-2.5 py-1 border ${
          order.status === "Delivered" ? "border-green-700 text-green-500" : "border-[#E50914]/40 text-[#E50914]"
        }`}
      >
        {order.status}
      </span>
      <span className="font-mono text-sm text-[#F5F2EF] flex-shrink-0">{formatPrice(order.total)}</span>
    </div>
  );
}
