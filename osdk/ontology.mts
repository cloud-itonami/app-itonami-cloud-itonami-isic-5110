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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5110 under ADR-2608130100 and ADR-0093.",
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

export const objFlightRecord = defineObject({
  apiName: "FlightRecord",
  displayName: "Flight Record",
  pluralDisplayName: "Flight Records",
  description: "A logged flight operation record containing block time, on-time performance, and passenger counts for a scheduled or charter air-carrier operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    blockTimeMinutes: int(),
    onTimePerformanceScore: dbl(),
    passengerCount: int(),
    departureTimestamp: ts(),
    arrivalTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlightOperation = defineObject({
  apiName: "FlightOperation",
  displayName: "Flight Operation",
  pluralDisplayName: "Flight Operations",
  description: "A gate and crew scheduling coordination record that ties together flight records, maintenance slots, and booking holds for a specific operational event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateAssignment: str(),
    crewAssignment: str(),
    operationPhase: str(),
    isHumanCoordinated: bool(),
    lastModifiedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceSlot = defineObject({
  apiName: "MaintenanceSlot",
  displayName: "Maintenance Slot",
  pluralDisplayName: "Maintenance Slots",
  description: "A scheduled maintenance window with assigned parts and technician for airworthiness compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aircraftRegistration: str(),
    partsList: str(),
    technicianId: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "An escalated aviation safety finding that must never be auto-committed and requires human review at any phase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernDescription: str(),
    severityLevel: int(),
    reportedBy: str(),
    reportedTimestamp: ts(),
    isResolved: bool(),
    relatedFlightNumber: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFareQuote = defineObject({
  apiName: "FareQuote",
  displayName: "Fare Quote",
  pluralDisplayName: "Fare Quotes",
  description: "A fare quote generated from the flight's own filed rate plan, requiring human approval before binding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ratePlanId: str(),
    quotedFareAmount: dbl(),
    currencyCode: str(),
    quoteTimestamp: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBookingHold = defineObject({
  apiName: "BookingHold",
  displayName: "Booking Hold",
  pluralDisplayName: "Booking Holds",
  description: "A seat hold against the flight's own inventory, always requiring human confirmation and never auto-committed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    seatIdentifier: str(),
    passengerIdentityId: str(),
    holdExpiryTimestamp: ts(),
    isConfirmed: bool(),
    linkedFareQuoteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFlightOperationHasFlightRecord = defineLink({
  apiName: "flightOperationHasFlightRecord",
  one: {
    object: objFlightOperation,
    metadata: {
      apiName: "flightRecords",
      displayName: "flightRecords",
      pluralDisplayName: "flightRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightRecord,
    metadata: {
      apiName: "flightOperation",
      displayName: "flightOperation",
      pluralDisplayName: "flightOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlightOperationHasMaintenanceSlot = defineLink({
  apiName: "flightOperationHasMaintenanceSlot",
  one: {
    object: objFlightOperation,
    metadata: {
      apiName: "maintenanceSlots",
      displayName: "maintenanceSlots",
      pluralDisplayName: "maintenanceSlots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceSlot,
    metadata: {
      apiName: "flightOperation",
      displayName: "flightOperation",
      pluralDisplayName: "flightOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyConcernRelatesToFlightRecord = defineLink({
  apiName: "safetyConcernRelatesToFlightRecord",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "relatedFlightRecords",
      displayName: "relatedFlightRecords",
      pluralDisplayName: "relatedFlightRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightRecord,
    metadata: {
      apiName: "safetyConcern",
      displayName: "safetyConcern",
      pluralDisplayName: "safetyConcern",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFareQuoteSupportsBookingHold = defineLink({
  apiName: "fareQuoteSupportsBookingHold",
  one: {
    object: objFareQuote,
    metadata: {
      apiName: "bookingHolds",
      displayName: "bookingHolds",
      pluralDisplayName: "bookingHolds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBookingHold,
    metadata: {
      apiName: "fareQuote",
      displayName: "fareQuote",
      pluralDisplayName: "fareQuote",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlightRecordBelongsToFlightOperation = defineLink({
  apiName: "flightRecordBelongsToFlightOperation",
  one: {
    object: objFlightRecord,
    metadata: {
      apiName: "flightOperations",
      displayName: "flightOperations",
      pluralDisplayName: "flightOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightOperation,
    metadata: {
      apiName: "flightRecord",
      displayName: "flightRecord",
      pluralDisplayName: "flightRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogFlightRecord = defineCreateObjectAction({
  objectType: objFlightRecord,
  apiName: "log-flight-record",
  displayName: "Log Flight Record",
  description: "Creates or updates a flight record with block time, on-time performance, and passenger counts. Auto-commits at phase 3 only when the aviation-safety governor is clean.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightNumber: reqStr(),
    blockTimeMinutes: reqInt(),
    onTimePerformanceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFlightOperation = defineCreateObjectAction({
  objectType: objFlightOperation,
  apiName: "schedule-flight-operation",
  displayName: "Schedule Flight Operation",
  description: "Creates or updates gate and crew scheduling coordination for a flight operation. Always requires human action and is never auto-committed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateAssignment: reqStr(),
    crewAssignment: reqStr(),
    operationPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceSlot,
  apiName: "coordinate-maintenance",
  displayName: "Coordinate Maintenance",
  description: "Creates or updates a maintenance slot with parts, technician assignment, and scheduling. Always requires human action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    aircraftRegistration: reqStr(),
    partsList: reqStr(),
    technicianId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagFlightSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-flight-safety-concern",
  displayName: "Flag Flight Safety Concern",
  description: "Escalates a safety finding for human review. This action is never auto-committed at any phase per the aviation-safety governor invariant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernDescription: reqStr(),
    severityLevel: reqInt(),
    reportedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionQuoteFare = defineCreateObjectAction({
  objectType: objFareQuote,
  apiName: "quote-fare",
  displayName: "Quote Fare",
  description: "Generates a fare quote from the flight's own filed rate plan. Always requires human approval before binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ratePlanId: reqStr(),
    quotedFareAmount: reqDbl(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceBooking = defineCreateObjectAction({
  objectType: objBookingHold,
  apiName: "place-booking",
  displayName: "Place Booking",
  description: "Places a seat hold against the flight's own inventory. Always requires human confirmation and is never auto-committed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    seatIdentifier: reqStr(),
    passengerIdentityId: reqStr(),
    holdExpiryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
