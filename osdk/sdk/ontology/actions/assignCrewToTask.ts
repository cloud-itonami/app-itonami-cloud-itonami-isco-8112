import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completed: {
      displayName: 'Completed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    plannedEnd: {
      displayName: 'PlannedEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    plannedStart: {
      displayName: 'PlannedStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    taskType: {
      displayName: 'TaskType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    throughputRate: {
      displayName: 'ThroughputRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Assigns a qualified crew member to a processing task, gated by the governor actor.
   */
  export interface Params {
    readonly completed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly plannedEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly plannedStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly taskType: ActionParam.PrimitiveType<'string'>;

    readonly throughputRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a qualified crew member to a processing task, gated by the governor actor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a qualified crew member to a processing task, gated by the governor actor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [completed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedStart
 * @param {ActionParam.PrimitiveType<"string">} taskType
 * @param {ActionParam.PrimitiveType<"double">} [throughputRate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewToTask extends ActionDefinition<assignCrewToTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToTask';
    description: 'Assigns a qualified crew member to a processing task, gated by the governor actor.';
    displayName: 'Assign Crew to Task';
    modifiedEntities: {
      ProcessingTask: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToTask.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-task';

    signatures: assignCrewToTask.Signatures;
  };
  apiName: 'assignCrewToTask';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToTask: assignCrewToTask = {
  apiName: 'assignCrewToTask',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-task',
  osdkMetadata: $osdkMetadata,
};
