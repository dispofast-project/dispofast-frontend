import dispofastLogo from "../../../assets/dispofast-logo.png";
import rdmMedicalLogo from "../../../assets/rdm-medical-logo.png";
import type { BillingCompany } from "../types";

/** Logo para los PDF. Sin empresa se usa el de siempre (Dispocol). */
export const getCompanyLogo = (company?: BillingCompany | "" | null) =>
  company === "RDM_MEDICAL"
    ? { src: rdmMedicalLogo, alt: "RDM Medical" }
    : { src: dispofastLogo, alt: "Dispofast" };
