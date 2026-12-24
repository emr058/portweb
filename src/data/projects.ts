import { currentlyBuildingProjects } from "./site";

type Text = { tr: string; en: string };
export interface ProjectCaseStudy {
  slug: string;
  title: string;
  name: Text;
  description: Text;
  group: "templates" | "ideas" | "work";
  technologies?: readonly string[];
  demo?: string;
  screens?: { desktop: string; mobile: string };
  features?: { tr: string[]; en: string[] };
}

const templates: ProjectCaseStudy[] = [
  { slug: "telefon-magazasi", title: "Phone repair and sales website", name: { tr: "Telefon servis ve satış sitesi", en: "Phone repair and sales website" }, description: { tr: "Bir telefon dükkânı için satış ve teknik servis sitesi. Dükkân sahibi ürünü telefonundan ekliyor, siparişler havale ve WhatsApp ile geliyor. Altyapıyı başka dükkânlara da kurulabilecek şekilde hazırladım.", en: "A sales and repair website for a phone shop. The owner adds products from their phone, and orders come in by bank transfer or WhatsApp. I built it so it can be set up for other shops too." }, technologies: ["Next.js", "Supabase", "Vercel"],
    group: "templates", screens: { desktop: "/projects/telefon-v2-desktop.jpg", mobile: "/projects/telefon-v2-mobile.jpg" },
    features: { tr: ["Kaydırınca açılan ürün tanıtım animasyonu", "Telefondan bir dakikada ürün ekleme, fiyat ve özellik önerileri", "Havale ve WhatsApp ile sipariş, sipariş takibi", "Teknik servis fiyatları ve randevu", "Yönetim paneli: stok, sipariş, mağaza ayarları"], en: ["Scroll-driven product animation", "Add a product from a phone in a minute, with price and feature hints", "Orders by bank transfer or WhatsApp, with order tracking", "Repair prices and appointments", "Admin panel: stock, orders, store settings"] } },
  { slug: "kesici-takim-magazasi", title: "Cutting tools store", name: { tr: "Kesici takım mağazası", en: "Cutting tools store" }, description: { tr: "Kesici takım ve teknik hırdavat satan bir tedarikçi için mağaza. Uç koduyla arama, kategori ve marka listeleri, mobilden ürün ekleme. Telefon mağazasıyla aynı altyapıyı kullanıyor.", en: "A store for a supplier of cutting tools and workshop supplies: search by insert code, category and brand lists, product entry from a phone. It runs on the same base as the phone store." }, technologies: ["Next.js", "Supabase", "Vercel"],
    group: "templates", screens: { desktop: "/projects/kesici-takim-v2-desktop.jpg", mobile: "/projects/kesici-takim-v2-mobile.jpg" },
    features: { tr: ["Uç kodu, ölçü veya markayla arama", "10 ana kategori, marka şeridi ve kampanyalı ürünler", "Ürün sayfasında ölçü ve kaplama listesi", "Telefona göre sıkı iki sütunlu katalog", "Aynı yönetim paneli ve mobilden ürün ekleme"], en: ["Search by insert code, size or brand", "10 main categories, brand strip and campaign products", "Dimensions and coating list on each product page", "Compact two-column catalog on phones", "Same admin panel and phone product entry"] } },
];

export const projectsData: ProjectCaseStudy[] = [
  ...templates,
  ...currentlyBuildingProjects.map((project, index) => ({
    slug: ["carryhub", "elem-ai", "b12-reminder", "mykar"][index],
    title: project.name, name: { tr: project.name, en: project.name },
    description: project.description, group: "ideas" as const,
  })),
  {
    slug: "dentechpro", title: "Product catalog",
    name: { tr: "Ürün kataloğu", en: "Product catalog" },
    description: { tr: "Ürün arama, katalog yönetimi ve WhatsApp üzerinden sipariş talebi için web uygulaması.", en: "A web app for product search, catalog management and order requests via WhatsApp." },
    group: "work", technologies: ["Next.js", "TypeScript", "Supabase"],
  },
  {
    slug: "ai-smart-tech-advisor", title: "Technology advisor",
    name: { tr: "Teknoloji danışmanı", en: "Technology advisor" },
    description: { tr: "İhtiyaçlara göre teknoloji önerileri sunan yapay zeka projesi.", en: "An AI project that suggests technology based on user needs." }, group: "work",
  },
  {
    slug: "ai-customer-support-agent", title: "Document support bot",
    name: { tr: "Belge tabanlı destek botu", en: "Document support bot" },
    description: { tr: "20 iş belgesinden 100’den fazla kurumsal soruyu yanıtlayan destek botu.", en: "A support bot that answers over 100 business questions using 20 company documents." },
    group: "work", technologies: ["JavaScript", "Node.js"],
  },
  {
    slug: "qr-attendance-automation", title: "QR participant tracking",
    name: { tr: "QR katılımcı takibi", en: "QR participant tracking" },
    description: { tr: "Google Workspace bağlantılı katılımcı takibi ve 75 kişilik yaka kartı üretimi.", en: "Participant tracking connected to Google Workspace, with badge generation for 75 people." },
    group: "work", technologies: ["JavaScript", "Google Workspace"],
  },
  {
    slug: "pyuztanima", title: "PyuzTanima",
    name: { tr: "PyuzTanima", en: "PyuzTanima" },
    description: { tr: "Yazılım mühendisliği bitirme projem: Flask ve OpenCV ile yüz tanıma uygulaması.", en: "My software engineering graduation project: a face recognition app built with Flask and OpenCV." },
    group: "work", technologies: ["Python", "Flask", "OpenCV"],
  },
];
