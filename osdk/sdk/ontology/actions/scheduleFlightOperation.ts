import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleFlightOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewAssignment: {
      displayName: 'CrewAssignment';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    gateAssignment: {
      displayName: 'GateAssignment';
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
    isHumanCoordinated: {
      displayName: 'IsHumanCoordinated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModifiedTimestamp: {
      displayName: 'LastModifiedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operationPhase: {
      displayName: 'OperationPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Creates or updates gate and crew scheduling coordination for a flight operation. Always requires human action and is never auto-committed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewAssignment: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateAssignment: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHumanCoordinated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModifiedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operationPhase: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates gate and crew scheduling coordination for a flight operation. Always requires human action and is never auto-committed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleFlightOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleFlightOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates gate and crew scheduling coordination for a flight operation. Always requires human action and is never auto-committed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crewAssignment
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateAssignment
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHumanCoordinated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} operationPhase
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleFlightOperation extends ActionDefinition<scheduleFlightOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleFlightOperation';
    description: 'Creates or updates gate and crew scheduling coordination for a flight operation. Always requires human action and is never auto-committed.';
    displayName: 'Schedule Flight Operation';
    modifiedEntities: {
      FlightOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleFlightOperation.ParamsDefinition;
    rid: 'ri.action.schedule-flight-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-flight-operation';

    signatures: scheduleFlightOperation.Signatures;
  };
  apiName: 'scheduleFlightOperation';
  type: 'action';
  unsanitizedApiName: 'schedule-flight-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleFlightOperation: scheduleFlightOperation = {
  apiName: 'scheduleFlightOperation',
  type: 'action',
  unsanitizedApiName: 'schedule-flight-operation',
  osdkMetadata: $osdkMetadata,
};
