export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-dod" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dodcompliancegovernor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166UsaDod" as const;
export const ONTOLOGY_DISPLAY_NAME = "DoD Compliance Governor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating DFARS, CMMC, and DCSA/NISP compliance requirements for U.S. Department of Defense defense-procurement contracts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dod-compliance-governor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DefenseContract": "entityId",
  "DfarsRequirement": "entityId",
  "CmmcEvidence": "entityId",
  "FacilitySecurityRecord": "entityId",
  "CompliancePhase": "entityId",
  "GovernorDirective": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-dfars-requirement": {
    "objectType": "DfarsRequirement",
    "primaryKey": "entityId"
  },
  "submit-cmmc-evidence": {
    "objectType": "CmmcEvidence",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "entityId"
  },
  "file-facility-security-application": {
    "objectType": "FacilitySecurityRecord",
    "primaryKey": "entityId"
  },
  "acknowledge-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
