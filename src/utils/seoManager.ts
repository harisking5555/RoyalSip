import {
  BRAND,
  DEAL_BUNDLES,
  PageId,
  PRICING_TIERS,
  SHOP_PRODUCTS,
} from '../data/royalsipData';

export interface PageSeoMeta {
  title: string;
  description: string;
  keywords: string;
  path: string;
  breadcrumbLabel: string;
}

export const PAGE_SEO: Record<PageId, PageSeoMeta> = {
  home: {
    title: 'RoyalSip – Custom Pure Drinking Water & Juices Lahore',
    description:
      'Turn water into your brand at royalsip.pk. Custom-label 500ml & 1.5L Pure Drinking Water and Fruit Juices delivered all over Lahore with COD.',
    keywords:
      'royalsip.pk, RoyalSip, Royal Sip, RoyalSip Beverages, Turn water into your brand, pure drinking water Lahore, custom label water bottles Lahore, customized water bottles Pakistan, shadi water bottles Lahore, wedding water bottles Pakistan, nikah water bottles, walima water bottles, mehndi water bottles, corporate logo water bottles Lahore, restaurant branded water bottles, marquee water bottles Lahore, 500ml custom water bottle, 1.5L drinking water Lahore, RoyalSip fruit juices, mango juice 500ml, kinnow juice Lahore, lemon mint drink, rose peach flavoured water, cash on delivery water Lahore, private label bottled water Pakistan',
    path: '/',
    breadcrumbLabel: 'Home',
  },
  shop: {
    title: 'Shop Water, Fruit Juices & Custom Packs | RoyalSip Lahore',
    description:
      'Order 500ml & 1.5L Pure Drinking Water cases, Mango, Kinnow, Lemon-Mint & Rose Peach water, plus Basic, Standard & Gold-Foil packs at royalsip.pk.',
    keywords:
      'royalsip.pk shop, buy pure drinking water Lahore, RoyalSip online shop, 500ml water bottle case price Pakistan, 1.5L drinking water Lahore, custom label bottle price PKR, basic silver water bottle, standard wedding water bottle, premium gold foil luxury bottle, Mango Glow juice case, Kinnow Zest orange juice, Lemon Mint shikanjvi bottle, Rose Peach flavoured water, custom water price calculator Lahore, cash on delivery beverages Lahore',
    path: '/shop',
    breadcrumbLabel: 'Shop',
  },
  deals: {
    title: 'Bulk Water Packages & Juice Combo Deals | RoyalSip Lahore',
    description:
      'Save with RoyalSip Bulk Water Packages, Shadi Royale Marquee Bundles, Restaurant Monthly Plans & Water + Fruit Juice Combos at royalsip.pk.',
    keywords:
      'royalsip.pk deals, bulk water packages Lahore, shadi royale marquee bundle, wedding water bottle deals Pakistan, corporate monthly water supply Lahore, restaurant table water plan, event drinks combo Lahore, water and juice combo deal, mehndi refreshment pack, birthday party water bottles, cheap custom water bottles Lahore, wholesale drinking water Lahore, 10% partner rate event planners',
    path: '/deals',
    breadcrumbLabel: 'Deals',
  },
  'custom-event': {
    title: 'Custom Event Label Designer & Upload | RoyalSip Lahore',
    description:
      'Upload your wedding monogram, couple names, or company logo for custom-label Pure Drinking Water bottles from 50 bottles at royalsip.pk.',
    keywords:
      'royalsip.pk custom event, custom wedding water bottle label Lahore, couple name water bottle Pakistan, shadi bottle label design free, corporate event branded water bottles, upload custom bottle label, personalised birthday water bottles, dholki bridal shower water bottles, marquee custom water supplier Lahore, gold foil monogram bottle, minimum 50 custom bottles',
    path: '/custom-event',
    breadcrumbLabel: 'Custom Event',
  },
  about: {
    title: 'About RoyalSip Beverages & Company Profile | royalsip.pk',
    description:
      'Learn about RoyalSip Beverages (royalsip.pk) — Lahore custom-label Pure Drinking Water & fruit juice partner for marquees, corporates & homes.',
    keywords:
      'royalsip.pk about, RoyalSip Beverages company profile, RoyalSip Beverages PDF profile, private label bottled water manufacturer Lahore, B2B marquee water supplier Pakistan, event planner beverage partner Lahore, restaurant private label water supplier, B2C home water delivery Lahore, pure drinking water bottling Pakistan',
    path: '/about',
    breadcrumbLabel: 'About Us',
  },
  contact: {
    title: 'Contact RoyalSip | Free Samples, Quotes & Care | royalsip.pk',
    description:
      'Book free branded sample bottles, request a custom order quote, or submit feedback to RoyalSip (royalsip.pk) all over Lahore via WhatsApp & Email.',
    keywords:
      'royalsip.pk contact, contact RoyalSip Beverages, RoyalSip WhatsApp 0321-4551473, info@royalsipbeverages.pk, free sample custom water bottles Lahore, custom water bottle quotation Lahore, RoyalSip customer care feedback, Cash on Delivery water order Lahore, book event water supplier Lahore',
    path: '/contact',
    breadcrumbLabel: 'Contact',
  },
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let gaInitialized = false;

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let link = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    if (hreflang) link.setAttribute('hreflang', hreflang);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(scriptId: string, payload: unknown): void {
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

function updateBreadcrumbSchema(page: PageId, canonicalUrl: string): void {
  const meta = PAGE_SEO[page];
  const itemListElement =
    page === 'home'
      ? [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${BRAND.websiteUrl}/`,
          },
        ]
      : [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${BRAND.websiteUrl}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: meta.breadcrumbLabel,
            item: canonicalUrl,
          },
        ];

  upsertJsonLd('royalsip-breadcrumb-ld', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  });
}

function updatePageEntitySchema(page: PageId, canonicalUrl: string): void {
  const meta = PAGE_SEO[page];

  if (page === 'shop') {
    upsertJsonLd('royalsip-page-ld', {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: meta.title,
      url: canonicalUrl,
      description: meta.description,
      mainEntity: {
        '@type': 'ItemList',
        name: 'RoyalSip Pure Drinking Water & Fruit Juice Store',
        numberOfItems: SHOP_PRODUCTS.length + PRICING_TIERS.length,
        itemListElement: [
          ...SHOP_PRODUCTS.map((product, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'Product',
              name: product.name,
              sku: product.sku,
              description: product.summary,
              brand: { '@type': 'Brand', name: BRAND.name },
              offers: {
                '@type': 'Offer',
                url: canonicalUrl,
                priceCurrency: 'PKR',
                price: String(product.price),
                priceValidUntil: '2027-12-31',
                availability: 'https://schema.org/InStock',
                itemCondition: 'https://schema.org/NewCondition',
                seller: { '@id': `${BRAND.websiteUrl}/#organization` },
              },
            },
          })),
          ...PRICING_TIERS.map((tier, idx) => ({
            '@type': 'ListItem',
            position: SHOP_PRODUCTS.length + idx + 1,
            item: {
              '@type': 'Product',
              name: `${tier.name} Custom Pure Drinking Water Package`,
              description: `${tier.subtitle} — ${tier.includedProducts}`,
              brand: { '@type': 'Brand', name: BRAND.name },
              offers: {
                '@type': 'AggregateOffer',
                url: canonicalUrl,
                priceCurrency: 'PKR',
                lowPrice: String(tier.minPrice),
                highPrice: String(tier.maxPrice),
                availability: 'https://schema.org/InStock',
              },
            },
          })),
        ],
      },
    });
    return;
  }

  if (page === 'deals') {
    upsertJsonLd('royalsip-page-ld', {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: meta.title,
      url: canonicalUrl,
      description: meta.description,
      mainEntity: {
        '@type': 'OfferCatalog',
        name: 'RoyalSip Bulk Water, Event & Juice Combo Deals',
        itemListElement: DEAL_BUNDLES.map((deal, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Offer',
            name: deal.name,
            description: deal.contents.join(' | '),
            url: canonicalUrl,
            priceCurrency: 'PKR',
            price: String(deal.priceNumeric),
            priceValidUntil: '2027-12-31',
            availability: 'https://schema.org/InStock',
            seller: { '@id': `${BRAND.websiteUrl}/#organization` },
          },
        })),
      },
    });
    return;
  }

  if (page === 'custom-event') {
    upsertJsonLd('royalsip-page-ld', {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Bespoke Custom-Label Pure Drinking Water for Events',
      serviceType: 'Custom Label Bottle Printing & Event Hydration',
      url: canonicalUrl,
      description: meta.description,
      provider: { '@id': `${BRAND.websiteUrl}/#organization` },
      areaServed: { '@type': 'City', name: 'Lahore' },
    });
    return;
  }

  if (page === 'about') {
    upsertJsonLd('royalsip-page-ld', {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: meta.title,
      url: canonicalUrl,
      description: meta.description,
      mainEntity: { '@id': `${BRAND.websiteUrl}/#organization` },
    });
    return;
  }

  if (page === 'contact') {
    upsertJsonLd('royalsip-page-ld', {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: meta.title,
      url: canonicalUrl,
      description: meta.description,
      mainEntity: { '@id': `${BRAND.websiteUrl}/#organization` },
    });
    return;
  }

  upsertJsonLd('royalsip-page-ld', {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: meta.title,
    url: canonicalUrl,
    description: meta.description,
    isPartOf: { '@id': `${BRAND.websiteUrl}/#website` },
    about: { '@id': `${BRAND.websiteUrl}/#organization` },
  });
}

export function initAnalyticsAndVerification(): void {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  const gscToken = env?.VITE_GSC_VERIFICATION?.trim();
  const gaId = env?.VITE_GA_MEASUREMENT_ID?.trim();

  if (gscToken) {
    upsertMetaTag('name', 'google-site-verification', gscToken);
  }

  if (gaId && !gaInitialized && typeof document !== 'undefined') {
    gaInitialized = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', gaId, { send_page_view: false });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);
  }
}

export function applyPageSeo(page: PageId): void {
  const meta = PAGE_SEO[page];
  const canonicalUrl = `${BRAND.websiteUrl}${meta.path}`;
  const runtimeUrl =
    typeof window !== 'undefined' && window.location.hostname === BRAND.domain
      ? window.location.origin + meta.path
      : canonicalUrl;

  document.title = meta.title;
  upsertMetaTag('name', 'description', meta.description);
  upsertMetaTag('name', 'keywords', meta.keywords);
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  upsertMetaTag('property', 'og:url', runtimeUrl);
  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);
  upsertLinkTag('canonical', runtimeUrl);
  upsertLinkTag('alternate', runtimeUrl, 'en-pk');
  upsertLinkTag('alternate', runtimeUrl, 'x-default');

  updateBreadcrumbSchema(page, runtimeUrl);
  updatePageEntitySchema(page, runtimeUrl);

  if (window.gtag) {
    window.gtag('event', 'page_view', {
      page_title: meta.title,
      page_location: runtimeUrl,
      page_path: meta.path,
    });
  }
}

export function trackSeoEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, params ?? {});
  }
}
