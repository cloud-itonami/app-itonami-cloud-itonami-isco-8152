export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8152" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-815-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.millcoordisco8152" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8152" as const;
export const ONTOLOGY_DISPLAY_NAME = "Weaving Mill Scheduling Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for weaving and knitting mill scheduling, crew management, and logistics coordination under ISCO-08 code 8152." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mill-coord-isco-8152-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MillSchedulingRecord": "entityId",
  "WeavingCrewMember": "entityId",
  "LoomAsset": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "PhysaiMeasurement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-mill-schedule": {
    "objectType": "MillSchedulingRecord",
    "primaryKey": "entityId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "flag-loom-maintenance": {
    "objectType": "LoomAsset",
    "primaryKey": "entityId"
  },
  "confirm-supply-delivery": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "register-crew-certification": {
    "objectType": "WeavingCrewMember",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
