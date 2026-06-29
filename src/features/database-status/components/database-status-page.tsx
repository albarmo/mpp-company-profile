import Link from "next/link";

import { DATABASE_RESOURCE_LINKS } from "../constants/database-status-constant";
import type {
  DatabaseConnectionResult,
  RouterLink,
  RouterMode,
} from "../types/database-status-type";
import { ConnectionStatusPanel } from "./connection-status-panel";
import { ResourceLinkGrid } from "./resource-link-grid";

type DatabaseStatusPageProps = {
  alternateRoute: RouterLink;
  connection: DatabaseConnectionResult;
  routerMode: RouterMode;
};

export function DatabaseStatusPage({
  alternateRoute,
  connection,
  routerMode,
}: DatabaseStatusPageProps) {
  const routerLabel = routerMode === "app" ? "App Router" : "Pages Router";

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-950">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-8 sm:px-8 lg:px-10 lg:py-12">
        <header className="flex flex-col gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-normal text-emerald-700">
              {routerLabel}
            </p>
            <p className="mt-1 text-sm text-neutral-500">
              Source:{" "}
              {routerMode === "app"
                ? "src/app/app-demo/page.tsx"
                : "src/pages/index.tsx"}
            </p>
          </div>

          <Link
            className="inline-flex w-fit items-center justify-center rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition hover:border-emerald-300 hover:text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
            href={alternateRoute.href}
          >
            {alternateRoute.label}
          </Link>
        </header>

        <ConnectionStatusPanel connection={connection} />

        <section className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-normal text-neutral-500">
                Referensi
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-neutral-950">
                Resource pengembangan
              </h2>
            </div>
            <p className="text-sm text-neutral-500">
              Alternatif route: {alternateRoute.sourcePath}
            </p>
          </div>

          <ResourceLinkGrid resources={DATABASE_RESOURCE_LINKS} />
        </section>
      </div>
    </main>
  );
}
