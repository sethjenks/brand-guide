import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AppShell } from "@/components/AppShell";
import { CreateWorkspace } from "@/components/CreateWorkspace";
import { GuideColumn } from "@/components/GuideColumn";
import { loadBrand } from "@/lib/load-brand";
import { CREATE_NAV } from "@/lib/nav";
import {
  readSidebarPrefs,
  SIDEBAR_COLLAPSED_COOKIE,
  SIDEBAR_WIDTH_COOKIE,
} from "@/lib/sidebar-prefs";

export function generateMetadata(): Metadata {
  const brand = loadBrand();
  const title = `${brand.name} — Create`;
  const description = `Create assets from the ${brand.name} brand.`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

export default async function CreatePage() {
  const brand = loadBrand();
  const cookieStore = await cookies();
  const sidebarPrefs = readSidebarPrefs(
    cookieStore.get(SIDEBAR_COLLAPSED_COOKIE)?.value,
    cookieStore.get(SIDEBAR_WIDTH_COOKIE)?.value,
  );

  return (
    <AppShell
      brandName={brand.name}
      groups={CREATE_NAV}
      mode="create"
      initialCollapsed={sidebarPrefs.collapsed}
      initialNavWidth={sidebarPrefs.navWidth}
      sidebarPrefsFromCookie={sidebarPrefs.fromCookie}
    >
      <GuideColumn data-setup={brand.setup.status}>
        <CreateWorkspace brandName={brand.name} />
      </GuideColumn>
    </AppShell>
  );
}
