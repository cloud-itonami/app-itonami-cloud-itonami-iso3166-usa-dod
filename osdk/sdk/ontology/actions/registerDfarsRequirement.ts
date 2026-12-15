import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDfarsRequirement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clauseNumber: {
      displayName: 'ClauseNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    clauseTitle: {
      displayName: 'ClauseTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceDeadline: {
      displayName: 'ComplianceDeadline';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isMandatory: {
      displayName: 'IsMandatory';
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
   * Register a new DFARS clause requirement against a defense contract.
   */
  export interface Params {
    readonly clauseNumber: ActionParam.PrimitiveType<'string'>;

    readonly clauseTitle: ActionParam.PrimitiveType<'string'>;

    readonly complianceDeadline: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new DFARS clause requirement against a defense contract.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDfarsRequirement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDfarsRequirement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new DFARS clause requirement against a defense contract.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} clauseNumber
 * @param {ActionParam.PrimitiveType<"string">} clauseTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} complianceDeadline
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMandatory]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerDfarsRequirement extends ActionDefinition<registerDfarsRequirement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDfarsRequirement';
    description: 'Register a new DFARS clause requirement against a defense contract.';
    displayName: 'Register DFARS Requirement';
    modifiedEntities: {
      DfarsRequirement: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDfarsRequirement.ParamsDefinition;
    rid: 'ri.action.register-dfars-requirement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-dfars-requirement';

    signatures: registerDfarsRequirement.Signatures;
  };
  apiName: 'registerDfarsRequirement';
  type: 'action';
  unsanitizedApiName: 'register-dfars-requirement';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDfarsRequirement: registerDfarsRequirement = {
  apiName: 'registerDfarsRequirement',
  type: 'action',
  unsanitizedApiName: 'register-dfars-requirement',
  osdkMetadata: $osdkMetadata,
};
