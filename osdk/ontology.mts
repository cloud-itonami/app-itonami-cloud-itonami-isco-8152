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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8152 under ADR-2608130100 and ADR-0093.",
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

export const objMillSchedulingRecord = defineObject({
  apiName: "MillSchedulingRecord",
  displayName: "Mill Scheduling Record",
  pluralDisplayName: "Mill Scheduling Records",
  description: "A scheduling record for a weaving or knitting mill production run, managed by the MillCoordActor state graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    millZone: str(),
    loomCount: int(),
    shiftStart: ts(),
    shiftEnd: ts(),
    governorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWeavingCrewMember = defineObject({
  apiName: "WeavingCrewMember",
  displayName: "Weaving Crew Member",
  pluralDisplayName: "Weaving Crew Members",
  description: "An individual operator or assistant assigned to a weaving or knitting mill production line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewRole: str(),
    iscoCode: str(),
    certificationLevel: int(),
    lastSafetyCheck: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoomAsset = defineObject({
  apiName: "LoomAsset",
  displayName: "Loom Asset",
  pluralDisplayName: "Loom Assets",
  description: "A physical weaving or knitting machine tracked in the mill asset registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    machineType: str(),
    operatingHours: dbl(),
    maintenanceDue: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A logistics coordination record for raw materials or finished goods moving through the mill.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialType: str(),
    quantity: int(),
    originFacility: str(),
    expectedDelivery: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable audit-ledger entry recording a MillCoordGovernor decision (approve, escalate, or hold).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionState: str(),
    actorNodeId: str(),
    decidedAt: ts(),
    humanApprovalRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysaiMeasurement = defineObject({
  apiName: "PhysaiMeasurement",
  displayName: "Physai Measurement",
  pluralDisplayName: "Physai Measurements",
  description: "A physical-AI sensor measurement captured by the mill coordination robot for process monitoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sensorType: str(),
    readingValue: dbl(),
    measuredAt: ts(),
    anomalyFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMillSchedulingCrewAssignment = defineLink({
  apiName: "millSchedulingCrewAssignment",
  one: {
    object: objMillSchedulingRecord,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeavingCrewMember,
    metadata: {
      apiName: "schedulingRecord",
      displayName: "schedulingRecord",
      pluralDisplayName: "schedulingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoomAssetScheduleSlot = defineLink({
  apiName: "loomAssetScheduleSlot",
  one: {
    object: objMillSchedulingRecord,
    metadata: {
      apiName: "loomAssets",
      displayName: "loomAssets",
      pluralDisplayName: "loomAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoomAsset,
    metadata: {
      apiName: "scheduleSlot",
      displayName: "scheduleSlot",
      pluralDisplayName: "scheduleSlot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderMillDestination = defineLink({
  apiName: "supplyOrderMillDestination",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMillSchedulingRecord,
    metadata: {
      apiName: "millDestination",
      displayName: "millDestination",
      pluralDisplayName: "millDestination",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionScheduleGate = defineLink({
  apiName: "governorDecisionScheduleGate",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMillSchedulingRecord,
    metadata: {
      apiName: "scheduleGate",
      displayName: "scheduleGate",
      pluralDisplayName: "scheduleGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhysaiMeasurementLoomMonitor = defineLink({
  apiName: "physaiMeasurementLoomMonitor",
  one: {
    object: objPhysaiMeasurement,
    metadata: {
      apiName: "physaiMeasurements",
      displayName: "physaiMeasurements",
      pluralDisplayName: "physaiMeasurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoomAsset,
    metadata: {
      apiName: "loomMonitor",
      displayName: "loomMonitor",
      pluralDisplayName: "loomMonitor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveMillSchedule = defineCreateObjectAction({
  objectType: objMillSchedulingRecord,
  apiName: "approve-mill-schedule",
  displayName: "Approve Mill Schedule",
  description: "Sets governorApproved to true on a scheduling record after MillCoordGovernor validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    millZone: reqStr(),
    loomCount: reqInt(),
    shiftStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Marks a governor decision as requiring human-in-the-loop approval per the :request-approval state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionState: reqStr(),
    actorNodeId: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagLoomMaintenance = defineCreateObjectAction({
  objectType: objLoomAsset,
  apiName: "flag-loom-maintenance",
  displayName: "Flag Loom Maintenance",
  description: "Updates the maintenanceDue timestamp and sets isOperational to false for a loom requiring service.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    machineType: reqStr(),
    operatingHours: reqDbl(),
    maintenanceDue: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmSupplyDelivery = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "confirm-supply-delivery",
  displayName: "Confirm Supply Delivery",
  description: "Records actual delivery against the expectedDelivery timestamp for a supply order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialType: reqStr(),
    quantity: reqInt(),
    originFacility: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCrewCertification = defineCreateObjectAction({
  objectType: objWeavingCrewMember,
  apiName: "register-crew-certification",
  displayName: "Register Crew Certification",
  description: "Updates the certificationLevel and lastSafetyCheck for a crew member after a safety inspection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewRole: reqStr(),
    iscoCode: reqStr(),
    certificationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
