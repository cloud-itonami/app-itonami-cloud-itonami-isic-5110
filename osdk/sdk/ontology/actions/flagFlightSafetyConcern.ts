import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagFlightSafetyConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concernDescription: {
      displayName: 'ConcernDescription';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    relatedFlightNumber: {
      displayName: 'RelatedFlightNumber';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reportedBy: {
      displayName: 'ReportedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportedTimestamp: {
      displayName: 'ReportedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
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
   * Escalates a safety finding for human review. This action is never auto-committed at any phase per the aviation-safety governor invariant.
   */
  export interface Params {
    readonly concernDescription: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly relatedFlightNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly reportedBy: ActionParam.PrimitiveType<'string'>;

    readonly reportedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalates a safety finding for human review. This action is never auto-committed at any phase per the aviation-safety governor invariant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagFlightSafetyConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagFlightSafetyConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalates a safety finding for human review. This action is never auto-committed at any phase per the aviation-safety governor invariant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} concernDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"string">} [relatedFlightNumber]
 * @param {ActionParam.PrimitiveType<"string">} reportedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportedTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagFlightSafetyConcern extends ActionDefinition<flagFlightSafetyConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagFlightSafetyConcern';
    description: 'Escalates a safety finding for human review. This action is never auto-committed at any phase per the aviation-safety governor invariant.';
    displayName: 'Flag Flight Safety Concern';
    modifiedEntities: {
      SafetyConcern: {
        created: true;
        modified: false;
      };
    };
    parameters: flagFlightSafetyConcern.ParamsDefinition;
    rid: 'ri.action.flag-flight-safety-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-flight-safety-concern';

    signatures: flagFlightSafetyConcern.Signatures;
  };
  apiName: 'flagFlightSafetyConcern';
  type: 'action';
  unsanitizedApiName: 'flag-flight-safety-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagFlightSafetyConcern: flagFlightSafetyConcern = {
  apiName: 'flagFlightSafetyConcern',
  type: 'action',
  unsanitizedApiName: 'flag-flight-safety-concern',
  osdkMetadata: $osdkMetadata,
};
