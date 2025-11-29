import Link from "next/link";
import BackButton from "@/components/BackButton";

export default function NotFound() {
  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6 text-center">
            <div className="mb-4">
              <h1 className="display-1 fw-bold text-danger">404</h1>
            </div>
            <h2 className="h3 fw-bold mb-3">Tenant não encontrado</h2>
            <p className="text-muted mb-4 lead">
              Não encontramos a empresa que você procura. Verifique o endereço ou
              volte para a lista de tenants disponíveis.
            </p>
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
              <Link href="/" className="btn btn-primary btn-lg px-4">
                Ver tenants disponíveis
              </Link>
              <BackButton />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

