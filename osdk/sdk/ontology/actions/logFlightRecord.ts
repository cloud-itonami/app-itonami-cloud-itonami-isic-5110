import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logFlightRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrivalTimestamp: {
      displayName: 'ArrivalTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    blockTimeMinutes: {
      displayName: 'BlockTimeMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureTimestamp: {
      displayName: 'DepartureTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flightNumber: {
      displayName: 'FlightNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    onTimePerformanceScore: {
      displayName: 'OnTimePerformanceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    passengerCount: {
      displayName: 'PassengerCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates or updates a flight record with block time, on-time performance, and passenger counts. Auto-commits at phase 3 only when the aviation-safety governor is clean.
   */
  export interface Params {
    readonly arrivalTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly blockTimeMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flightNumber: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly onTimePerformanceScore: ActionParam.PrimitiveType<'double'>;

    readonly passengerCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a flight record with block time, on-time performance, and passenger counts. Auto-commits at phase 3 only when the aviation-safety governor is clean.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logFlightRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logFlightRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a flight record with block time, on-time performance, and passenger counts. Auto-commits at phase 3 only when the aviation-safety governor is clean.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [arrivalTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} blockTimeMinutes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [departureTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flightNumber
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} onTimePerformanceScore
 * @param {ActionParam.PrimitiveType<"integer">} [passengerCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logFlightRecord extends ActionDefinition<logFlightRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logFlightRecord';
    description: 'Creates or updates a flight record with block time, on-time performance, and passenger counts. Auto-commits at phase 3 only when the aviation-safety governor is clean.';
    displayName: 'Log Flight Record';
    modifiedEntities: {
      FlightRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logFlightRecord.ParamsDefinition;
    rid: 'ri.action.log-flight-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-flight-record';

    signatures: logFlightRecord.Signatures;
  };
  apiName: 'logFlightRecord';
  type: 'action';
  unsanitizedApiName: 'log-flight-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logFlightRecord: logFlightRecord = {
  apiName: 'logFlightRecord',
  type: 'action',
  unsanitizedApiName: 'log-flight-record',
  osdkMetadata: $osdkMetadata,
};
