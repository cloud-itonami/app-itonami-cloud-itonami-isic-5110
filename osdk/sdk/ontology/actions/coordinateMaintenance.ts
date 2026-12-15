import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aircraftRegistration: {
      displayName: 'AircraftRegistration';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    partsList: {
      displayName: 'PartsList';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    technicianId: {
      displayName: 'TechnicianId';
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
   * Creates or updates a maintenance slot with parts, technician assignment, and scheduling. Always requires human action.
   */
  export interface Params {
    readonly aircraftRegistration: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly partsList: ActionParam.PrimitiveType<'string'>;

    readonly scheduledEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduledStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly technicianId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a maintenance slot with parts, technician assignment, and scheduling. Always requires human action.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a maintenance slot with parts, technician assignment, and scheduling. Always requires human action.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aircraftRegistration
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} partsList
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledStart]
 * @param {ActionParam.PrimitiveType<"string">} technicianId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface coordinateMaintenance extends ActionDefinition<coordinateMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateMaintenance';
    description: 'Creates or updates a maintenance slot with parts, technician assignment, and scheduling. Always requires human action.';
    displayName: 'Coordinate Maintenance';
    modifiedEntities: {
      MaintenanceSlot: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateMaintenance.ParamsDefinition;
    rid: 'ri.action.coordinate-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-maintenance';

    signatures: coordinateMaintenance.Signatures;
  };
  apiName: 'coordinateMaintenance';
  type: 'action';
  unsanitizedApiName: 'coordinate-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateMaintenance: coordinateMaintenance = {
  apiName: 'coordinateMaintenance',
  type: 'action',
  unsanitizedApiName: 'coordinate-maintenance',
  osdkMetadata: $osdkMetadata,
};
