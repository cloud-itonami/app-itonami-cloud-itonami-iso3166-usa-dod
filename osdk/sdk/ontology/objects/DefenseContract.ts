import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DfarsRequirement } from './DfarsRequirement.js';
import type { CmmcEvidence } from './CmmcEvidence.js';
import type { FacilitySecurityRecord } from './FacilitySecurityRecord.js';
import type { CompliancePhase } from './CompliancePhase.js';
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

export namespace DefenseContract {
  export type PropertyKeys =
    | 'awardDate'
    | 'cmmcLevel'
    | 'contractNumber'
    | 'contractValue'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCmmcApplicable'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cmmcEvidence: CmmcEvidence.ObjectSet;
    readonly compliancePhases: CompliancePhase.ObjectSet;
    readonly dfarsRequirements: DfarsRequirement.ObjectSet;
    readonly facilitySecurityRecords: FacilitySecurityRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AwardDate'
     */
    readonly awardDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CmmcLevel'
     */
    readonly cmmcLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContractNumber'
     */
    readonly contractNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContractValue'
     */
    readonly contractValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCmmcApplicable'
     */
    readonly isCmmcApplicable: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DefenseContract, DefenseContract.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DefenseContract.Props = keyof DefenseContract.Props,
  > = $Osdk.Instance<DefenseContract, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DefenseContract.Props = keyof DefenseContract.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DefenseContract extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DefenseContract';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DefenseContract.ObjectSet;
    props: DefenseContract.Props;
    linksType: DefenseContract.Links;
    strictProps: DefenseContract.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DefenseContract';
    description: 'A DoD defense-procurement contract requiring DFARS compliance navigation.';
    displayName: 'Defense Contract';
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
      cmmcEvidence: $ObjectMetadata.Link<CmmcEvidence, true>;
      compliancePhases: $ObjectMetadata.Link<CompliancePhase, true>;
      dfarsRequirements: $ObjectMetadata.Link<DfarsRequirement, true>;
      facilitySecurityRecords: $ObjectMetadata.Link<FacilitySecurityRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AwardDate'
       */
      awardDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CmmcLevel'
       */
      cmmcLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractNumber'
       */
      contractNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractValue'
       */
      contractValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCmmcApplicable'
       */
      isCmmcApplicable: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.DefenseContract';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DefenseContract = {
  type: 'object',
  apiName: 'DefenseContract',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DefenseContract',
  },
} satisfies DefenseContract & { internalDoNotUseMetadata: { rid: string } } as DefenseContract;
