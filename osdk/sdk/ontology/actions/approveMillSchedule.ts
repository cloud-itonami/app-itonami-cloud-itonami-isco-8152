import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveMillSchedule {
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loomCount: {
      displayName: 'LoomCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    millZone: {
      displayName: 'MillZone';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shiftEnd: {
      displayName: 'ShiftEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shiftStart: {
      displayName: 'ShiftStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Sets governorApproved to true on a scheduling record after MillCoordGovernor validation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loomCount: ActionParam.PrimitiveType<'integer'>;

    readonly millZone: ActionParam.PrimitiveType<'string'>;

    readonly shiftEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shiftStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets governorApproved to true on a scheduling record after MillCoordGovernor validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveMillSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveMillSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets governorApproved to true on a scheduling record after MillCoordGovernor validation.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"integer">} loomCount
 * @param {ActionParam.PrimitiveType<"string">} millZone
 * @param {ActionParam.PrimitiveType<"timestamp">} [shiftEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveMillSchedule extends ActionDefinition<approveMillSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveMillSchedule';
    description: 'Sets governorApproved to true on a scheduling record after MillCoordGovernor validation.';
    displayName: 'Approve Mill Schedule';
    modifiedEntities: {
      MillSchedulingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: approveMillSchedule.ParamsDefinition;
    rid: 'ri.action.approve-mill-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-mill-schedule';

    signatures: approveMillSchedule.Signatures;
  };
  apiName: 'approveMillSchedule';
  type: 'action';
  unsanitizedApiName: 'approve-mill-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveMillSchedule: approveMillSchedule = {
  apiName: 'approveMillSchedule',
  type: 'action',
  unsanitizedApiName: 'approve-mill-schedule',
  osdkMetadata: $osdkMetadata,
};
