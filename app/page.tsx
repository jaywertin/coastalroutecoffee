import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/app/_components/site-footer";
import { SiteHeader } from "@/app/_components/site-header";
import { getPublicProducts } from "@/lib/product-catalog";
import { formatPrice } from "@/lib/products";
import { productShopHref, productSizeLabel } from "@/lib/product-shopping";
import { getWebsiteContent } from "@/lib/site-content";

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default async function Home() {
  const [content, products] = await Promise.all([getWebsiteContent(), getPublicProducts()]);
  const holidayBlend = products.find((product) => product.id === "holiday-blend");
  const featured = holidayBlend
    ? {
        image: holidayBlend.image,
        imageAlt: holidayBlend.imageAlt,
        eyebrow: "Limited seasonal release",
        title: holidayBlend.name,
        body: holidayBlend.description,
        highlights: [holidayBlend.notes, "12-ounce whole-bean bags", "Seasonal release · Limited quantity"],
        href: "/shop",
        cta: "Shop Holiday Blend",
      }
    : {
        image: "/images/coffee-of-the-month-black.png",
        imageAlt: "Black 12-ounce Coffee of the Month bag with a gold world map label",
        eyebrow: content.featuredEyebrow,
        title: content.featuredTitle,
        body: content.featuredBody,
        highlights: [
          "Mostly single-origin, light or medium roast",
          "Freshly roasted in San Clemente",
          "Manage, skip, or cancel your subscription",
        ],
        href: "/shop/coffee-of-the-month",
        cta: "Choose your subscription",
      };
  return (
    <main className="overflow-hidden bg-[#f6f0e5]">
      <section className="relative min-h-[820px] bg-[#0f1f2e] text-white">
        <Image src="/images/coastal-hero.png" alt="Coffee beside a winding road overlooking the California coast" fill priority className="object-cover object-[62%_center]" sizes="100vw" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,20,30,.92)_0%,rgba(8,20,30,.68)_44%,rgba(8,20,30,.12)_80%)]" />
        <div className="relative z-10"><SiteHeader dark largeBrand /></div>
        <div className="relative z-10 mx-auto flex min-h-[690px] max-w-7xl items-center px-6 pb-16 lg:px-10">
          <div className="max-w-2xl pt-8">
            <p className="eyebrow mb-6 text-[#e2b45d]">{content.heroEyebrow}</p>
            <h1 className="font-display text-[3.25rem] leading-[0.86] tracking-[-0.055em] sm:text-7xl lg:text-[7.3rem]">{content.heroTitle}<br /><em className="font-normal">{content.heroEmphasis}</em></h1>
            <p className="mt-8 max-w-lg text-base leading-7 text-white/76 sm:text-lg">{content.heroBody}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/shop" className="button-primary">Shop whole-bean coffee <Arrow /></Link>
              <Link href="/our-story" className="button-secondary">Our story</Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Our promises" className="border-b border-[#102638]/12 bg-[#e8decd]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#102638]/12 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-10">
          {["Small-batch roasted", "Always whole bean", "Delivered fresh"].map((label, index) => (
            <div key={label} className="flex items-center gap-4 py-5 sm:justify-center"><span className="font-display text-xl text-[#9b6a2d]">0{index + 1}</span><span className="text-xs font-bold tracking-[0.12em] uppercase">{label}</span></div>
          ))}
        </div>
      </section>

      <section className="px-6 py-24 sm:py-32 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><p className="eyebrow text-[#9b6a2d]">{content.productsEyebrow}</p><h2 className="font-display mt-4 max-w-2xl text-5xl leading-[0.95] tracking-[-0.035em] sm:text-6xl">{content.productsTitle}</h2></div>
            <Link href="/shop" className="text-xs font-extrabold tracking-[0.12em] uppercase">Shop all coffee <span className="ml-2" aria-hidden="true">→</span></Link>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {products.map((product) => {
              const startingPrice = Math.min(...product.options.map((option) => option.price));
              return (
                <Link href={productShopHref(product.id)} key={product.id} className="product-card overflow-hidden rounded-[1.6rem] bg-[#fffdf8]">
                  <div className="relative aspect-[4/4.4] overflow-hidden bg-[#e8dfcf]">
                    <div className="absolute inset-x-0 top-0 z-10 h-2" style={{ backgroundColor: product.accent }} />
                    <Image src={product.image} alt={product.imageAlt} fill className="object-contain p-8 transition-transform duration-500 hover:scale-[1.025]" sizes="(max-width: 768px) 100vw, 33vw" />
                    <span className="absolute top-5 left-5 rounded-full bg-[#fffdf8]/92 px-3 py-2 text-[0.6rem] font-bold tracking-[0.14em] uppercase">{product.roast}</span>
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4"><h3 className="font-display text-2xl tracking-[-0.02em]">{product.name}</h3><span className="text-sm font-bold">From {formatPrice(startingPrice)}</span></div>
                    <p className="mt-3 min-h-12 text-sm leading-6 text-[#102638]/60">{product.notes}</p>
                    <div className="mt-6 flex items-center justify-between border-t border-[#102638]/10 pt-5 text-[0.68rem] font-bold tracking-[0.13em] uppercase"><span>{productSizeLabel(product.options)}</span><span aria-hidden="true">→</span></div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#17364f] text-white">
        <div className="grid min-h-[650px] lg:grid-cols-2">
          <div className="relative min-h-[430px] overflow-hidden lg:min-h-full">
            <Image src={featured.image} alt={featured.imageAlt} fill className="bg-[#e8dfcf] object-contain p-9 sm:p-14" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          <div className="flex items-center px-7 py-20 sm:px-14 lg:px-20">
            <div className="max-w-xl">
              <p className="eyebrow text-[#e2b45d]">{featured.eyebrow}</p>
              <h2 className="font-display mt-5 text-5xl leading-[0.95] tracking-[-0.04em] sm:text-6xl">{featured.title}</h2>
              <p className="mt-7 text-base leading-7 text-white/72">{featured.body}</p>
              <ul className="mt-8 grid gap-4 text-sm text-white/85">
                {featured.highlights.map((highlight) => <li key={highlight} className="flex gap-3"><span className="text-[#e2b45d]">✓</span> {highlight}</li>)}
              </ul>
              <Link href={featured.href} className="button-primary mt-10">{featured.cta} <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-6 py-24 sm:py-32 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.65fr_1.35fr] lg:items-start">
          <div><p className="eyebrow text-[#9b6a2d]">{content.storyEyebrow}</p><p className="mt-5 max-w-xs text-sm leading-6 text-[#102638]/60">{content.storyIntro}</p></div>
          <div><blockquote className="font-display text-4xl leading-[1.08] tracking-[-0.035em] sm:text-6xl">“{content.storyQuote}”</blockquote><Link href="/our-story" className="button-dark mt-8">Read our story <span aria-hidden="true">→</span></Link></div>
        </div>
      </section>

      <section className="px-5 pb-5 sm:px-8 sm:pb-8">
        <div className="rounded-[2rem] bg-[#d5a04d] px-7 py-16 text-center sm:py-20">
          <p className="eyebrow">{content.localEyebrow}</p>
          <h2 className="font-display mx-auto mt-4 max-w-3xl text-5xl leading-none tracking-[-0.04em] sm:text-7xl">{content.localTitle}</h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-6 text-[#102638]/70">{content.localBody}</p>
          <Link href="/shipping" className="mt-9 inline-flex rounded-full bg-[#102638] px-7 py-4 text-xs font-bold tracking-[0.13em] text-white uppercase">Check your ZIP code <span className="ml-3" aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
