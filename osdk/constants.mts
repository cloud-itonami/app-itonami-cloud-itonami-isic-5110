export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5110" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-511-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitypassengerairtransport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5110" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 5110 Air Transport Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for community passenger air transport operations covering flight records, scheduling, maintenance, safety, fare quoting, and booking management under ISIC Rev.5 5110." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-passenger-air-transport-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FlightRecord": "entityId",
  "FlightOperation": "entityId",
  "MaintenanceSlot": "entityId",
  "SafetyConcern": "entityId",
  "FareQuote": "entityId",
  "BookingHold": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-flight-record": {
    "objectType": "FlightRecord",
    "primaryKey": "entityId"
  },
  "schedule-flight-operation": {
    "objectType": "FlightOperation",
    "primaryKey": "entityId"
  },
  "coordinate-maintenance": {
    "objectType": "MaintenanceSlot",
    "primaryKey": "entityId"
  },
  "flag-flight-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "quote-fare": {
    "objectType": "FareQuote",
    "primaryKey": "entityId"
  },
  "place-booking": {
    "objectType": "BookingHold",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
