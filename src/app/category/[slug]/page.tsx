import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CATEGORIES, type CategoryId } from "@/lib/data";
import ShopClient from "@/components/ShopClient";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.id }));
}

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#a7a7a7]">…</div>}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!CATEGORIES.some((c) => c.id === slug)) notFound();
  return <ShopClient initialCategory={slug as CategoryId} />;
}
