import tenants from "@/data/data.json";
import Constellations from "@/components/Constellations";

type Tenant = (typeof tenants)[number];

type TenantLandingPageProps = {
  tenant: Tenant;
};

export default function TenantLandingPage({ tenant }: TenantLandingPageProps) {
  return (
    <>
      <Constellations />
      <div className="min-vh-100 position-relative">
      {/* Hero Section */}
      <header
        className="text-white py-5 position-relative"
        style={{ backgroundColor: tenant.corPrimaria }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-lg-8 mx-auto text-center">
              <p className="text-uppercase small mb-3 opacity-75 letter-spacing">
                Bem-vindo
              </p>
              <h1 className="display-4 fw-bold mb-4">{tenant.nome}</h1>
              <p className="lead mb-0 opacity-90">{tenant.descricao}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-5 position-relative">
        <div className="container">
          <div className="row g-4">
            {/* Sobre */}
            <div className="col-12 col-lg-8 mx-auto">
              <div className="card border-0 shadow-lg mb-4 bg-white bg-opacity-95 backdrop-blur">
                <div className="card-body p-4 p-md-5">
                  <h2 className="card-title h3 fw-bold mb-4">
                    Sobre {tenant.nome}
                  </h2>
                  <p className="card-text text-dark lead mb-0">
                    {tenant.descricao}
                  </p>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="col-12 col-lg-8 mx-auto">
              <div className="row g-4">
                <div className="col-12 col-md-4">
                  <div className="card border-0 shadow-lg h-100 bg-white bg-opacity-95 backdrop-blur">
                    <div className="card-body text-center p-4">
                      <div
                        className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                        style={{
                          width: '60px',
                          height: '60px',
                          backgroundColor: tenant.corPrimaria + '20',
                        }}
                      >
                        <span className="fs-4">🚀</span>
                      </div>
                      <h5 className="fw-bold">Inovação</h5>
                      <p className="text-muted small mb-0">
                        Soluções modernas e tecnológicas
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="card border-0 shadow-lg h-100 bg-white bg-opacity-95 backdrop-blur">
                    <div className="card-body text-center p-4">
                      <div
                        className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                        style={{
                          width: '60px',
                          height: '60px',
                          backgroundColor: tenant.corPrimaria + '20',
                        }}
                      >
                        <span className="fs-4">⭐</span>
                      </div>
                      <h5 className="fw-bold">Qualidade</h5>
                      <p className="text-muted small mb-0">
                        Padrões elevados de excelência
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="card border-0 shadow-lg h-100 bg-white bg-opacity-95 backdrop-blur">
                    <div className="card-body text-center p-4">
                      <div
                        className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                        style={{
                          width: '60px',
                          height: '60px',
                          backgroundColor: tenant.corPrimaria + '20',
                        }}
                      >
                        <span className="fs-4">💼</span>
                      </div>
                      <h5 className="fw-bold">Experiência</h5>
                      <p className="text-muted small mb-0">
                        Anos de expertise no mercado
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="col-12 col-lg-8 mx-auto">
              <div className="card border-0 shadow-lg bg-white bg-opacity-95 backdrop-blur">
                <div className="card-body p-4 p-md-5 text-center">
                  <h3 className="card-title h4 fw-bold mb-3">Entre em contato</h3>
                  <p className="card-text text-muted mb-4">
                    Estamos prontos para ajudar você a alcançar seus objetivos.
                    Entre em contato conosco e descubra como podemos trabalhar juntos.
                  </p>
                  <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                    <button
                      className="btn btn-lg text-white fw-semibold px-4"
                      style={{
                        backgroundColor: tenant.corPrimaria,
                        borderColor: tenant.corPrimaria,
                      }}
                    >
                      Falar com a equipe
                    </button>
                    <a
                      href="/"
                      className="btn btn-outline-secondary btn-lg px-4"
                    >
                      Voltar para início
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      </div>
    </>
  );
}

