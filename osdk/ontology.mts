import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-dod under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDefenseContract = defineObject({
  apiName: "DefenseContract",
  displayName: "Defense Contract",
  pluralDisplayName: "Defense Contracts",
  description: "A DoD defense-procurement contract requiring DFARS compliance navigation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractNumber: str(),
    contractValue: dbl(),
    awardDate: ts(),
    isCmmcApplicable: bool(),
    cmmcLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDfarsRequirement = defineObject({
  apiName: "DfarsRequirement",
  displayName: "DFARS Requirement",
  pluralDisplayName: "DFARS Requirements",
  description: "A specific Defense Federal Acquisition Regulation Supplement clause or requirement applicable to a defense contract.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clauseNumber: str(),
    clauseTitle: str(),
    complianceDeadline: ts(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCmmcEvidence = defineObject({
  apiName: "CmmcEvidence",
  displayName: "CMMC Evidence Artifact",
  pluralDisplayName: "CMMC Evidence Artifacts",
  description: "A cybersecurity evidence artifact demonstrating CMMC maturity model certification readiness.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceType: str(),
    controlId: str(),
    maturityLevel: int(),
    isVerified: bool(),
    submissionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFacilitySecurityRecord = defineObject({
  apiName: "FacilitySecurityRecord",
  displayName: "Facility Security Record",
  pluralDisplayName: "Facility Security Records",
  description: "A DCSA/NISP facility security clearance prerequisite record for a contractor facility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityIdentifier: str(),
    clearanceLevel: str(),
    applicationDate: ts(),
    isNispEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A phase in the DoD compliance navigation workflow (governor state machine).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDirective = defineObject({
  apiName: "GovernorDirective",
  displayName: "Governor Directive",
  pluralDisplayName: "Governor Directives",
  description: "An autonomous directive issued by the DoD Compliance Governor to advance or gate a compliance workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveType: str(),
    rationale: str(),
    issuedAt: ts(),
    isAcknowledged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContractDfarsRequirements = defineLink({
  apiName: "contractDfarsRequirements",
  one: {
    object: objDefenseContract,
    metadata: {
      apiName: "dfarsRequirements",
      displayName: "dfarsRequirements",
      pluralDisplayName: "dfarsRequirements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDfarsRequirement,
    metadata: {
      apiName: "contract",
      displayName: "contract",
      pluralDisplayName: "contract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractCmmcEvidence = defineLink({
  apiName: "contractCmmcEvidence",
  one: {
    object: objDefenseContract,
    metadata: {
      apiName: "cmmcEvidence",
      displayName: "cmmcEvidence",
      pluralDisplayName: "cmmcEvidence",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCmmcEvidence,
    metadata: {
      apiName: "contract",
      displayName: "contract",
      pluralDisplayName: "contract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractFacilitySecurity = defineLink({
  apiName: "contractFacilitySecurity",
  one: {
    object: objDefenseContract,
    metadata: {
      apiName: "facilitySecurityRecords",
      displayName: "facilitySecurityRecords",
      pluralDisplayName: "facilitySecurityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilitySecurityRecord,
    metadata: {
      apiName: "contract",
      displayName: "contract",
      pluralDisplayName: "contract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractCompliancePhases = defineLink({
  apiName: "contractCompliancePhases",
  one: {
    object: objDefenseContract,
    metadata: {
      apiName: "compliancePhases",
      displayName: "compliancePhases",
      pluralDisplayName: "compliancePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "contract",
      displayName: "contract",
      pluralDisplayName: "contract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseGovernorDirectives = defineLink({
  apiName: "phaseGovernorDirectives",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "governorDirectives",
      displayName: "governorDirectives",
      pluralDisplayName: "governorDirectives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDirective,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterDfarsRequirement = defineCreateObjectAction({
  objectType: objDfarsRequirement,
  apiName: "register-dfars-requirement",
  displayName: "Register DFARS Requirement",
  description: "Register a new DFARS clause requirement against a defense contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clauseNumber: reqStr(),
    clauseTitle: reqStr(),
    complianceDeadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitCmmcEvidence = defineCreateObjectAction({
  objectType: objCmmcEvidence,
  apiName: "submit-cmmc-evidence",
  displayName: "Submit CMMC Evidence",
  description: "Submit a cybersecurity evidence artifact for CMMC maturity assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceType: reqStr(),
    controlId: reqStr(),
    maturityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transition the compliance workflow to the next phase based on governor directive.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileFacilitySecurityApplication = defineCreateObjectAction({
  objectType: objFacilitySecurityRecord,
  apiName: "file-facility-security-application",
  displayName: "File Facility Security Application",
  description: "File a DCSA/NISP facility security clearance application for a contractor facility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityIdentifier: reqStr(),
    clearanceLevel: reqStr(),
    applicationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeGovernorDirective = defineCreateObjectAction({
  objectType: objGovernorDirective,
  apiName: "acknowledge-governor-directive",
  displayName: "Acknowledge Governor Directive",
  description: "Acknowledge an autonomous governor directive to resume compliance workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveType: reqStr(),
    rationale: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
