import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace collectSoilSample {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectionDate: {
      displayName: 'CollectionDate';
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
    isLabVerified: {
      displayName: 'IsLabVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    moistureContent: {
      displayName: 'MoistureContent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    nitrogenPpm: {
      displayName: 'NitrogenPpm';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    phLevel: {
      displayName: 'PhLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sampleId: {
      displayName: 'SampleId';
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
   * Record a new soil sample with field measurements during an active visit.
   */
  export interface Params {
    readonly collectionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLabVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly moistureContent?: ActionParam.PrimitiveType<'double'> | null;

    readonly nitrogenPpm?: ActionParam.PrimitiveType<'integer'> | null;

    readonly phLevel: ActionParam.PrimitiveType<'double'>;

    readonly sampleId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new soil sample with field measurements during an active visit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: collectSoilSample.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<collectSoilSample.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new soil sample with field measurements during an active visit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} collectionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLabVerified]
 * @param {ActionParam.PrimitiveType<"double">} [moistureContent]
 * @param {ActionParam.PrimitiveType<"integer">} [nitrogenPpm]
 * @param {ActionParam.PrimitiveType<"double">} phLevel
 * @param {ActionParam.PrimitiveType<"string">} sampleId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface collectSoilSample extends ActionDefinition<collectSoilSample.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'collectSoilSample';
    description: 'Record a new soil sample with field measurements during an active visit.';
    displayName: 'Collect Soil Sample';
    modifiedEntities: {
      SoilSample: {
        created: true;
        modified: false;
      };
    };
    parameters: collectSoilSample.ParamsDefinition;
    rid: 'ri.action.collect-soil-sample';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'collect-soil-sample';

    signatures: collectSoilSample.Signatures;
  };
  apiName: 'collectSoilSample';
  type: 'action';
  unsanitizedApiName: 'collect-soil-sample';
  osdkMetadata: typeof $osdkMetadata;
}

export const collectSoilSample: collectSoilSample = {
  apiName: 'collectSoilSample',
  type: 'action',
  unsanitizedApiName: 'collect-soil-sample',
  osdkMetadata: $osdkMetadata,
};
