import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace quoteFare {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    quotedFareAmount: {
      displayName: 'QuotedFareAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    quoteTimestamp: {
      displayName: 'QuoteTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ratePlanId: {
      displayName: 'RatePlanId';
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
   * Generates a fare quote from the flight's own filed rate plan. Always requires human approval before binding.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly quotedFareAmount: ActionParam.PrimitiveType<'double'>;

    readonly quoteTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ratePlanId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a fare quote from the flight's own filed rate plan. Always requires human approval before binding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: quoteFare.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<quoteFare.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a fare quote from the flight's own filed rate plan. Always requires human approval before binding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currencyCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"double">} quotedFareAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [quoteTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} ratePlanId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface quoteFare extends ActionDefinition<quoteFare.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'quoteFare';
    description: "Generates a fare quote from the flight's own filed rate plan. Always requires human approval before binding.";
    displayName: 'Quote Fare';
    modifiedEntities: {
      FareQuote: {
        created: true;
        modified: false;
      };
    };
    parameters: quoteFare.ParamsDefinition;
    rid: 'ri.action.quote-fare';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'quote-fare';

    signatures: quoteFare.Signatures;
  };
  apiName: 'quoteFare';
  type: 'action';
  unsanitizedApiName: 'quote-fare';
  osdkMetadata: typeof $osdkMetadata;
}

export const quoteFare: quoteFare = {
  apiName: 'quoteFare',
  type: 'action',
  unsanitizedApiName: 'quote-fare',
  osdkMetadata: $osdkMetadata,
};
