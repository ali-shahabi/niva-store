import { Suspense } from "react";
import ShopClient from "@/components/ShopClient";

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#a7a7a7]">…</div>}>
      <ShopClient />
    </Suspense>
  );
}
