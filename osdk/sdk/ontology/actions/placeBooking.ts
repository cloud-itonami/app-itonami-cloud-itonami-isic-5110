import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeBooking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    holdExpiryTimestamp: {
      displayName: 'HoldExpiryTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    linkedFareQuoteId: {
      displayName: 'LinkedFareQuoteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    passengerIdentityId: {
      displayName: 'PassengerIdentityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seatIdentifier: {
      displayName: 'SeatIdentifier';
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
   * Places a seat hold against the flight's own inventory. Always requires human confirmation and is never auto-committed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holdExpiryTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly linkedFareQuoteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly passengerIdentityId: ActionParam.PrimitiveType<'string'>;

    readonly seatIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Places a seat hold against the flight's own inventory. Always requires human confirmation and is never auto-committed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeBooking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeBooking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Places a seat hold against the flight's own inventory. Always requires human confirmation and is never auto-committed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} holdExpiryTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} [linkedFareQuoteId]
 * @param {ActionParam.PrimitiveType<"string">} passengerIdentityId
 * @param {ActionParam.PrimitiveType<"string">} seatIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface placeBooking extends ActionDefinition<placeBooking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeBooking';
    description: "Places a seat hold against the flight's own inventory. Always requires human confirmation and is never auto-committed.";
    displayName: 'Place Booking';
    modifiedEntities: {
      BookingHold: {
        created: true;
        modified: false;
      };
    };
    parameters: placeBooking.ParamsDefinition;
    rid: 'ri.action.place-booking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-booking';

    signatures: placeBooking.Signatures;
  };
  apiName: 'placeBooking';
  type: 'action';
  unsanitizedApiName: 'place-booking';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeBooking: placeBooking = {
  apiName: 'placeBooking',
  type: 'action',
  unsanitizedApiName: 'place-booking',
  osdkMetadata: $osdkMetadata,
};
