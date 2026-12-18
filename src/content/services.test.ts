import { describe, expect, it } from "vitest";
import { findServiceBySlug, footerServiceIds, getServices, serviceAlternates, serviceIds } from "./services";

const placeholder = /\[[A-ZÁÉÍÓÚ¿][^\]]{2,}\]/;

describe("service catalogue", () => {
  it("lists six services, ending with the agri-food industry", () => {
    expect(serviceIds).toEqual([
      "proyectos-y-legalizaciones",
      "ayudas-y-subvenciones",
      "peritaciones-y-tasaciones",
      "topografia-catastro-y-registro",
      "palmeras-y-arbolado",
      "industria-agroalimentaria",
    ]);
  });

  it("finds the agri-food industry by each language's slug only", () => {
    expect(findServiceBySlug("es", "industria-agroalimentaria")?.title).toBe("Industria agroalimentaria");
    expect(findServiceBySlug("en", "agri-food-industry")?.title).toBe("Agri-food industry");
    expect(findServiceBySlug("en", "industria-agroalimentaria")).toBeUndefined();
    expect(serviceAlternates("industria-agroalimentaria")).toEqual({
      es: "/es/servicios/industria-agroalimentaria",
      en: "/en/services/agri-food-industry",
    });
  });

  it("lists the agri-food industry in the footer", () => {
    expect(footerServiceIds).toContain("industria-agroalimentaria");
  });

  it.each(["es", "en"] as const)("has complete pages with no placeholders in %s", (locale) => {
    for (const service of getServices(locale)) {
      const { detail } = service;
      expect(service.summary, service.id).toBeTruthy();
      expect(detail.includes, service.id).toHaveLength(4);
      expect(detail.situations, service.id).toHaveLength(3);
      expect(detail.steps.length, service.id).toBeGreaterThanOrEqual(4);
      expect(detail.faqs, service.id).toHaveLength(3);
      expect(detail.requirements.length, service.id).toBeGreaterThanOrEqual(4);
      expect(JSON.stringify(service), service.id).not.toMatch(placeholder);
    }
  });
});
