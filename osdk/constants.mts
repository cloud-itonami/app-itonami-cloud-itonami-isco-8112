export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8112" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-811-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mineralplantcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8112" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mineral and Stone Processing Plant Scheduling and Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8112: a governor-gated actor coordinates crew scheduling, crushing/grinding/screening tasks, and supply logistics across a mineral and stone processing plant." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mineral-plant-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrewMember": "entityId",
  "ProcessingTask": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "PlantZone": "entityId",
  "SafetyIncident": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-task": {
    "objectType": "ProcessingTask",
    "primaryKey": "entityId"
  },
  "dispatch-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "log-safety-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "entityId"
  },
  "activate-plant-zone": {
    "objectType": "PlantZone",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
