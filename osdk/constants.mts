export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0162" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-016-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.agronomysupport0162" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0162" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Agronomy Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 0162 agronomy support operations covering soil and crop scouting, advisory, and targeted treatment for smallholders." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/agronomy-support-0162-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FieldVisit": "entityId",
  "SoilSample": "entityId",
  "CropAdvisory": "entityId",
  "TreatmentApplication": "entityId",
  "RegulatoryAssessment": "entityId",
  "OperatorProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-field-visit": {
    "objectType": "FieldVisit",
    "primaryKey": "entityId"
  },
  "collect-soil-sample": {
    "objectType": "SoilSample",
    "primaryKey": "entityId"
  },
  "issue-crop-advisory": {
    "objectType": "CropAdvisory",
    "primaryKey": "entityId"
  },
  "approve-treatment-application": {
    "objectType": "TreatmentApplication",
    "primaryKey": "entityId"
  },
  "certify-operator-profile": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
