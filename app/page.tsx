import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/ProductCard";
import { HomeHero } from "@/components/HomeHero";
import { TrustStrip } from "@/components/TrustStrip";
import { SectionHeading } from "@/components/SectionHeading";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  const keyProducts = products.filter((p) => p.kind === "key");
  const otherProducts = products.filter((p) => p.kind !== "key");

  return (
    <div className="space-y-16 lg:space-y-24">
      <HomeHero />

      <TrustStrip />

      <section id="anahtarlar" className="scroll-mt-28">
        <SectionHeading
          eyebrow="Katalog"
          title="Dijital anahtarlar & lisanslar"
          description="Oyun, platform ve kod ürünleri. Admin panelinde ürün türünü «Dijital anahtar» olarak işaretlediğinde burada listelenir."
        />
        <div className="mt-12">
          {keyProducts.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
              {keyProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-brand-200/80 bg-gradient-to-b from-white/80 to-brand-50/30 px-8 py-16 text-center shadow-inner">
              <p className="font-display text-lg font-bold text-slate-900">
                Henüz anahtar ürünü yok
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                Admin → Ürünler’den yeni ürün eklerken türü «Dijital anahtar» seçerek bu
                vitrine dahil et.
              </p>
            </div>
          )}
        </div>
      </section>

      <section id="diger" className="scroll-mt-28">
        <SectionHeading
          eyebrow="Genel"
          title="Diğer ürünler"
          description="Katalog genişlemesi için varsayılan ürün tipi. Fiziksel veya farklı dijital kalemler için uygundur."
        />
        <div className="mt-12">
          {otherProducts.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
              {otherProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white/60 px-8 py-16 text-center">
              <p className="text-slate-600">
                Bu vitrinde ürün yok. «Genel ürün» olarak eklenen kalemler burada görünür.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
