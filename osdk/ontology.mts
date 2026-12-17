import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objFieldVisit = defineObject({
  apiName: "FieldVisit",
  displayName: "Field Visit",
  pluralDisplayName: "Field Visits",
  description: "A scheduled or completed agronomy visit to a smallholder's plot for scouting, sampling, or treatment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    visitId: str(),
    operatorId: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    visitType: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSoilSample = defineObject({
  apiName: "SoilSample",
  displayName: "Soil Sample",
  pluralDisplayName: "Soil Samples",
  description: "A physical soil sample collected during a field visit for laboratory or field analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sampleId: str(),
    collectionDate: ts(),
    phLevel: dbl(),
    moistureContent: dbl(),
    nitrogenPpm: int(),
    isLabVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCropAdvisory = defineObject({
  apiName: "CropAdvisory",
  displayName: "Crop Advisory",
  pluralDisplayName: "Crop Advisorys",
  description: "An advisory recommendation issued to a smallholder regarding crop management practices.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    advisoryId: str(),
    issuedDate: ts(),
    recommendation: str(),
    confidenceScore: dbl(),
    isAcknowledged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentApplication = defineObject({
  apiName: "TreatmentApplication",
  displayName: "Treatment Application",
  pluralDisplayName: "Treatment Applications",
  description: "A record of targeted agrochemical or amendment application to a field plot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicationId: str(),
    appliedDate: ts(),
    productCode: str(),
    applicationRateHa: dbl(),
    areaHectares: dbl(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "A jurisdiction-specific assessment of agrochemical registration and water-buffer-zone compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    jurisdictionCode: str(),
    assessmentDate: ts(),
    bufferZoneMeters: int(),
    isCompliant: bool(),
    riskLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "A registered agronomy operator with identity, credentials, and jurisdictional authorization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    displayName: str(),
    registeredDate: ts(),
    jurisdictions: str(),
    totalVisits: int(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVisitConductsSample = defineLink({
  apiName: "visitConductsSample",
  one: {
    object: objFieldVisit,
    metadata: {
      apiName: "collectedSamples",
      displayName: "collectedSamples",
      pluralDisplayName: "collectedSamples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSoilSample,
    metadata: {
      apiName: "originatingVisit",
      displayName: "originatingVisit",
      pluralDisplayName: "originatingVisit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVisitTriggersAdvisory = defineLink({
  apiName: "visitTriggersAdvisory",
  one: {
    object: objFieldVisit,
    metadata: {
      apiName: "issuedAdvisories",
      displayName: "issuedAdvisories",
      pluralDisplayName: "issuedAdvisories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropAdvisory,
    metadata: {
      apiName: "sourceVisit",
      displayName: "sourceVisit",
      pluralDisplayName: "sourceVisit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisoryInformsTreatment = defineLink({
  apiName: "advisoryInformsTreatment",
  one: {
    object: objCropAdvisory,
    metadata: {
      apiName: "resultingTreatments",
      displayName: "resultingTreatments",
      pluralDisplayName: "resultingTreatments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentApplication,
    metadata: {
      apiName: "supportingAdvisory",
      displayName: "supportingAdvisory",
      pluralDisplayName: "supportingAdvisory",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTreatmentRequiresAssessment = defineLink({
  apiName: "treatmentRequiresAssessment",
  one: {
    object: objTreatmentApplication,
    metadata: {
      apiName: "requiredAssessments",
      displayName: "requiredAssessments",
      pluralDisplayName: "requiredAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "governingAssessment",
      displayName: "governingAssessment",
      pluralDisplayName: "governingAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorConductsVisit = defineLink({
  apiName: "operatorConductsVisit",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "assignedVisits",
      displayName: "assignedVisits",
      pluralDisplayName: "assignedVisits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldVisit,
    metadata: {
      apiName: "conductingOperator",
      displayName: "conductingOperator",
      pluralDisplayName: "conductingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterFieldVisit = defineCreateObjectAction({
  objectType: objFieldVisit,
  apiName: "register-field-visit",
  displayName: "Register Field Visit",
  description: "Create a new field visit record for a scheduled scouting, sampling, or treatment trip.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    visitId: reqStr(),
    operatorId: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCollectSoilSample = defineCreateObjectAction({
  objectType: objSoilSample,
  apiName: "collect-soil-sample",
  displayName: "Collect Soil Sample",
  description: "Record a new soil sample with field measurements during an active visit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sampleId: reqStr(),
    collectionDate: reqTs(),
    phLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCropAdvisory = defineCreateObjectAction({
  objectType: objCropAdvisory,
  apiName: "issue-crop-advisory",
  displayName: "Issue Crop Advisory",
  description: "Generate and issue an agronomic advisory recommendation based on visit findings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    advisoryId: reqStr(),
    issuedDate: reqTs(),
    recommendation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveTreatmentApplication = defineCreateObjectAction({
  objectType: objTreatmentApplication,
  apiName: "approve-treatment-application",
  displayName: "Approve Treatment Application",
  description: "Approve or reject a proposed targeted treatment application after regulatory review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicationId: reqStr(),
    appliedDate: reqTs(),
    productCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyOperatorProfile = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "certify-operator-profile",
  displayName: "Certify Operator Profile",
  description: "Update an operator's certification status and jurisdictional authorizations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorId: reqStr(),
    displayName: reqStr(),
    registeredDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
