import type { ResourceLink } from "../types/database-status-type";

export const DATABASE_STATUS_MESSAGES = {
  connected: {
    description: "MongoDB berhasil menerima ping dari server Next.js.",
    title: "Database terhubung",
  },
  disconnected: {
    description:
      "Koneksi MongoDB belum tersedia. Periksa MONGODB_URI dan akses jaringan database.",
    title: "Database belum terhubung",
  },
} as const;

export const DATABASE_RESOURCE_LINKS: ResourceLink[] = [
  {
    description: "Panduan konsep dan API routing untuk aplikasi Next.js.",
    href: "https://nextjs.org/docs",
    label: "Dokumentasi Next.js",
  },
  {
    description:
      "Referensi driver Node.js untuk query, collection, dan client.",
    href: "https://www.mongodb.com/docs/drivers/node/current/",
    label: "MongoDB Node Driver",
  },
  {
    description: "Template deployment aplikasi Next.js dengan MongoDB.",
    href: "https://vercel.com/templates/next.js",
    label: "Template Vercel",
  },
];
