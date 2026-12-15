import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FlightRecord } from './FlightRecord.js';
import type { MaintenanceSlot } from './MaintenanceSlot.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FlightOperation {
  export type PropertyKeys =
    | 'createdAt'
    | 'crewAssignment'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'gateAssignment'
    | 'governanceStatus'
    | 'isHumanCoordinated'
    | 'lastModifiedTimestamp'
    | 'operationPhase'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly flightRecord: $SingleLinkAccessor<FlightRecord>;
    readonly flightRecords: FlightRecord.ObjectSet;
    readonly maintenanceSlots: MaintenanceSlot.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrewAssignment'
     */
    readonly crewAssignment: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateAssignment'
     */
    readonly gateAssignment: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsHumanCoordinated'
     */
    readonly isHumanCoordinated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModifiedTimestamp'
     */
    readonly lastModifiedTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationPhase'
     */
    readonly operationPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FlightOperation, FlightOperation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlightOperation.Props = keyof FlightOperation.Props,
  > = $Osdk.Instance<FlightOperation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlightOperation.Props = keyof FlightOperation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FlightOperation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FlightOperation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FlightOperation.ObjectSet;
    props: FlightOperation.Props;
    linksType: FlightOperation.Links;
    strictProps: FlightOperation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FlightOperation';
    description: 'A gate and crew scheduling coordination record that ties together flight records, maintenance slots, and booking holds for a specific operational event.';
    displayName: 'Flight Operation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      flightRecord: $ObjectMetadata.Link<FlightRecord, false>;
      flightRecords: $ObjectMetadata.Link<FlightRecord, true>;
      maintenanceSlots: $ObjectMetadata.Link<MaintenanceSlot, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrewAssignment'
       */
      crewAssignment: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateAssignment'
       */
      gateAssignment: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsHumanCoordinated'
       */
      isHumanCoordinated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModifiedTimestamp'
       */
      lastModifiedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationPhase'
       */
      operationPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FlightOperation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FlightOperation = {
  type: 'object',
  apiName: 'FlightOperation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FlightOperation',
  },
} satisfies FlightOperation & { internalDoNotUseMetadata: { rid: string } } as FlightOperation;
