import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileFacilitySecurityApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicationDate: {
      displayName: 'ApplicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    clearanceLevel: {
      displayName: 'ClearanceLevel';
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
    facilityIdentifier: {
      displayName: 'FacilityIdentifier';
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
    isNispEligible: {
      displayName: 'IsNispEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * File a DCSA/NISP facility security clearance application for a contractor facility.
   */
  export interface Params {
    readonly applicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly clearanceLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isNispEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * File a DCSA/NISP facility security clearance application for a contractor facility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileFacilitySecurityApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileFacilitySecurityApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * File a DCSA/NISP facility security clearance application for a contractor facility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} applicationDate
 * @param {ActionParam.PrimitiveType<"string">} clearanceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityIdentifier
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isNispEligible]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileFacilitySecurityApplication extends ActionDefinition<fileFacilitySecurityApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileFacilitySecurityApplication';
    description: 'File a DCSA/NISP facility security clearance application for a contractor facility.';
    displayName: 'File Facility Security Application';
    modifiedEntities: {
      FacilitySecurityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: fileFacilitySecurityApplication.ParamsDefinition;
    rid: 'ri.action.file-facility-security-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-facility-security-application';

    signatures: fileFacilitySecurityApplication.Signatures;
  };
  apiName: 'fileFacilitySecurityApplication';
  type: 'action';
  unsanitizedApiName: 'file-facility-security-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileFacilitySecurityApplication: fileFacilitySecurityApplication = {
  apiName: 'fileFacilitySecurityApplication',
  type: 'action',
  unsanitizedApiName: 'file-facility-security-application',
  osdkMetadata: $osdkMetadata,
};
