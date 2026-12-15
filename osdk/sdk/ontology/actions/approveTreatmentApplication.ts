import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveTreatmentApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicationId: {
      displayName: 'ApplicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    applicationRateHa: {
      displayName: 'ApplicationRateHa';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    appliedDate: {
      displayName: 'AppliedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    areaHectares: {
      displayName: 'AreaHectares';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    productCode: {
      displayName: 'ProductCode';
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
   * Approve or reject a proposed targeted treatment application after regulatory review.
   */
  export interface Params {
    readonly applicationId: ActionParam.PrimitiveType<'string'>;

    readonly applicationRateHa?: ActionParam.PrimitiveType<'double'> | null;

    readonly appliedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly areaHectares?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly productCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve or reject a proposed targeted treatment application after regulatory review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveTreatmentApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveTreatmentApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve or reject a proposed targeted treatment application after regulatory review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicationId
 * @param {ActionParam.PrimitiveType<"double">} [applicationRateHa]
 * @param {ActionParam.PrimitiveType<"timestamp">} appliedDate
 * @param {ActionParam.PrimitiveType<"double">} [areaHectares]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} productCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveTreatmentApplication extends ActionDefinition<approveTreatmentApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveTreatmentApplication';
    description: 'Approve or reject a proposed targeted treatment application after regulatory review.';
    displayName: 'Approve Treatment Application';
    modifiedEntities: {
      TreatmentApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: approveTreatmentApplication.ParamsDefinition;
    rid: 'ri.action.approve-treatment-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-treatment-application';

    signatures: approveTreatmentApplication.Signatures;
  };
  apiName: 'approveTreatmentApplication';
  type: 'action';
  unsanitizedApiName: 'approve-treatment-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveTreatmentApplication: approveTreatmentApplication = {
  apiName: 'approveTreatmentApplication',
  type: 'action',
  unsanitizedApiName: 'approve-treatment-application',
  osdkMetadata: $osdkMetadata,
};
