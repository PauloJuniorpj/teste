import Link from "next/link";
import tenants from "@/data/data.json";
import Constellations from "@/components/Constellations";

type Tenant = (typeof tenants)[number];

export default function HomePage() {
  return (
    <>
      <Constellations />
      <main className="position-relative min-vh-100 d-flex flex-column align-items-center justify-content-center px-3 py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-8">
              <header className="text-center mb-5">
                <p className="text-uppercase text-white-50 small letter-spacing mb-3">
                  Multi-tenant demo
                </p>
                <h1 className="display-4 fw-bold text-white mb-4">
                  Selecione um tenant para visualizar a landing
                </h1>
              </header>

              <section className="row g-4">
                {tenants.map((tenant: Tenant) => (
                  <div key={tenant.slug} className="col-12 col-md-6">
                    <article className="card border-0 shadow-lg h-100 bg-white bg-opacity-95 backdrop-blur transition-all hover-lift">
                      <div className="card-body p-4">
                        <div className="d-flex align-items-center justify-content-between mb-3">
                          <h2 className="card-title h4 fw-bold mb-0">{tenant.nome}</h2>
                          <span
                            className="rounded-circle d-inline-block"
                            style={{
                              width: '12px',
                              height: '12px',
                              backgroundColor: tenant.corPrimaria,
                            }}
                            aria-hidden
                          />
                        </div>
                        <p className="card-text text-muted mb-4">{tenant.descricao}</p>
                        <Link
                          href={`/${tenant.slug}`}
                          className="btn btn-primary text-decoration-none"
                          style={{ backgroundColor: tenant.corPrimaria, borderColor: tenant.corPrimaria }}
                        >
                          Abrir landing
                        </Link>
                      </div>
                    </article>
                  </div>
                ))}
              </section>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

