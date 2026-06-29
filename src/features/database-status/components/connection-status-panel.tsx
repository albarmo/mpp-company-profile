import Image from "next/image";

import type { DatabaseConnectionResult } from "../types/database-status-type";

type ConnectionStatusPanelProps = {
  connection: DatabaseConnectionResult;
};

export function ConnectionStatusPanel({
  connection,
}: ConnectionStatusPanelProps) {
  const statusLabel = connection.isConnected ? "Online" : "Perlu konfigurasi";
  const statusClassName = connection.isConnected
    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
    : "border-rose-200 bg-rose-50 text-rose-700";

  return (
    <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex rounded-md border px-3 py-1 text-sm font-medium ${statusClassName}`}
          >
            {statusLabel}
          </span>
          <span className="text-sm text-neutral-500">
            Dicek pada {new Date(connection.checkedAt).toLocaleString("id-ID")}
          </span>
        </div>

        <div className="space-y-4">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-normal text-neutral-950 sm:text-5xl">
            Next.js dan MongoDB siap dipantau dari satu fitur.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-neutral-600">
            Halaman ini sudah dipisahkan menjadi service, type, constants, dan
            component feature agar page router hanya berperan sebagai komposisi.
          </p>
        </div>
      </div>

      <div className="rounded-md border border-neutral-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4 border-b border-neutral-200 pb-5">
          <Image
            alt="Next.js logo"
            className="h-auto dark:invert"
            height={30}
            priority
            src="/next.svg"
            width={145}
          />
          <span className="text-xl font-semibold text-neutral-300">+</span>
          <Image
            alt="MongoDB logo"
            className="h-auto"
            height={30}
            priority
            src="/mongodb.svg"
            width={145}
          />
        </div>

        <div className="space-y-3 pt-5">
          <p className="text-sm font-medium uppercase tracking-normal text-neutral-500">
            Status koneksi
          </p>
          <h2 className="text-2xl font-semibold text-neutral-950">
            {connection.title}
          </h2>
          <p className="leading-7 text-neutral-600">{connection.description}</p>
        </div>
      </div>
    </section>
  );
}
