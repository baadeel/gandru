import { SiteHeader } from "@/components/layout/SiteHeader";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="contenido" className="site-container flex-1 py-28">
        <h1 className="text-section font-extrabold tracking-[-0.02em]">Proyectos Rústicos</h1>
      </main>
    </>
  );
}
