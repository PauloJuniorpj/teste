// Página do tenant - Landing page dinâmica (/empresa-a, /empresa-b, etc)
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import tenants from "@/data/data.json";
import TenantLandingPage from "@/components/TenantLandingPage";

type Tenant = (typeof tenants)[number];

type TenantPageProps = {
  params: Promise<{ tenant: string }>;
};

const getTenant = (slug: string) => tenants.find((tenant) => tenant.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  // Gerar rotas estáticas apenas para empresa-a e empresa-b
  return tenants
    .filter((tenant) => tenant.slug === "empresa-a" || tenant.slug === "empresa-b")
    .map((tenant) => ({ tenant: tenant.slug }));
}

export async function generateMetadata({ params }: TenantPageProps): Promise<Metadata> {
  const { tenant: tenantSlug } = await params;
  const tenant = getTenant(tenantSlug);

  if (!tenant) {
    return { title: "Tenant não encontrado" };
  }

  return {
    title: `${tenant.nome} | Landing multi-tenant`,
    description: tenant.descricao,
  };
}

export default async function TenantPageRoute({ params }: TenantPageProps) {
  const { tenant: tenantSlug } = await params;
  const tenant = getTenant(tenantSlug);

  // Retornar 404 se não encontrar o tenant ou se for empresa-c
  if (!tenant || tenant.slug === "empresa-c") {
    notFound();
  }

  return <TenantLandingPage tenant={tenant} />;
}

