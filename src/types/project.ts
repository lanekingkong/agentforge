/**
 * Project Type Definitions
 * ========================
 * Types for managing projects, their lifecycle, pipeline configurations,
 * and task definitions within AgentForge.
 */

import type { AgentRole } from "./agent";

// ---------------------------------------------------------------------------
// Project Status
// ---------------------------------------------------------------------------

/**
 * Lifecycle status of a Forge project.
 */
export enum ProjectStatus {
  /** Project created but not yet started */
  Draft = "draft",

  /** Pipeline is configured, ready to execute */
  Ready = "ready",

  /** Pipeline is currently running */
  Active = "active",

  /** Execution paused by user */
  Paused = "paused",

  /** Pipeline completed successfully */
  Completed = "completed",

  /** Pipeline failed with errors */
  Failed = "failed",

  /** Project has been archived */
  Archived = "archived",
}

// ---------------------------------------------------------------------------
// Project
// ---------------------------------------------------------------------------

/**
 * Represents a Forge project — a container for all pipeline, task,
 * and asset configurations.
 */
export interface Project {
  /** Unique identifier (UUID) */
  id: string;

  /** Human-readable project name */
  name: string;

  /** Optional description */
  description?: string;

  /** Current project status */
  status: ProjectStatus;

  /** Root directory path for the project on the local filesystem */
  rootPath: string;

  /** Pipeline configuration */
  pipeline: PipelineConfig;

  /** Agent role assignments for this project */
  agentAssignments: AgentAssignment[];

  /** Tags for organization */
  tags: string[];

  /** Creation timestamp (ISO 8601) */
  createdAt: string;

  /** Last modification timestamp (ISO 8601) */
  updatedAt: string;

  /** When the last pipeline run started (ISO 8601 or null) */
  lastRunAt: string | null;
}

// ---------------------------------------------------------------------------
// Pipeline Configuration
// ---------------------------------------------------------------------------

/**
 * Defines a pipeline — a directed graph of stages that
 * orchestrate the flow of work through the Agent team.
 */
export interface PipelineConfig {
  /** Pipeline stages in execution order */
  stages: PipelineStage[];

  /** Global pipeline timeout in seconds (0 = no limit) */
  timeout: number;

  /** Number of retries for failed stages */
  retryCount: number;

  /** Whether to stop on first failure or continue */
  stopOnFailure: boolean;

  /** Notification settings */
  notifications: PipelineNotifications;
}

/**
 * A single stage in the pipeline.
 * Each stage maps to one or more Agent roles performing a task type.
 */
export interface PipelineStage {
  /** Unique stage identifier within the pipeline */
  id: string;

  /** Display name */
  name: string;

  /** Task type this stage performs */
  taskType: TaskType;

  /** Roles required (at least one Agent must match) */
  requiredRoles: AgentRole[];

  /** Stage-level configuration */
  config: StageConfig;

  /** Dependencies — stage IDs that must complete before this one */
  dependsOn: string[];

  /** Timeout in seconds for this specific stage (0 = inherit pipeline) */
  timeout: number;
}

/**
 * Types of tasks a pipeline stage can perform.
 */
export enum TaskType {
  GenerateCode = "generate_code",
  ReviewCode = "review_code",
  FixIssues = "fix_issues",
  RunTests = "run_tests",
  Deploy = "deploy",
  GenerateDocs = "generate_docs",
  CustomScript = "custom_script",
  ManualApproval = "manual_approval",
}

/**
 * Configuration for a pipeline stage.
 */
export interface StageConfig {
  /** Prompt template or instruction for this stage */
  instruction: string;

  /** Expected output artifacts */
  outputArtifacts?: string[];

  /** Context passed from previous stages */
  context?: Record<string, unknown>;

  /** Additional arbitrary configuration */
  extra?: Record<string, unknown>;
}

// ---------------------------------------------------------------------------
// Pipeline Notifications
// ---------------------------------------------------------------------------

/**
 * Notification preferences for pipeline events.
 */
export interface PipelineNotifications {
  /** Notify on stage start */
  onStageStart: boolean;

  /** Notify on stage completion */
  onStageComplete: boolean;

  /** Notify on stage failure */
  onStageFailure: boolean;

  /** Notify on full pipeline completion */
  onPipelineComplete: boolean;
}

// ---------------------------------------------------------------------------
// Agent Assignment
// ---------------------------------------------------------------------------

/**
 * Maps an Agent to a role within a specific project.
 * Allows per-project Agent configuration overrides.
 */
export interface AgentAssignment {
  /** Agent configuration ID */
  agentId: string;

  /** Role this agent fills in the project */
  role: AgentRole;

  /** Per-project model override (optional) */
  modelOverride?: Record<string, unknown>;

  /** Per-project prompt modifications */
  promptAdditions?: string;
}

// ---------------------------------------------------------------------------
// Task
// ---------------------------------------------------------------------------

/**
 * A single unit of work within a pipeline run.
 */
export interface Task {
  /** Unique identifier */
  id: string;

  /** Reference to the parent project */
  projectId: string;

  /** Reference to the pipeline stage */
  stageId: string;

  /** Assigned agent ID */
  assignedAgentId: string;

  /** Current task status */
  status: TaskStatus;

  /** The instruction/prompt sent to the agent */
  instruction: string;

  /** Agent's response/output (null until complete) */
  output: string | null;

  /** Any error message */
  error: string | null;

  /** Task priority (higher = more urgent) */
  priority: number;

  /** Creation timestamp (ISO 8601) */
  createdAt: string;

  /** Started timestamp (ISO 8601 or null) */
  startedAt: string | null;

  /** Completed timestamp (ISO 8601 or null) */
  completedAt: string | null;
}

/**
 * Status of a single task within a pipeline run.
 */
export enum TaskStatus {
  Pending = "pending",
  Queued = "queued",
  InProgress = "in_progress",
  AwaitingReview = "awaiting_review",
  Completed = "completed",
  Failed = "failed",
  Skipped = "skipped",
}

// ---------------------------------------------------------------------------
// Project DTOs
// ---------------------------------------------------------------------------

/**
 * Data transfer object for creating a new project.
 */
export interface ProjectCreateDTO {
  name: string;
  description?: string;
  rootPath: string;
  pipeline: PipelineConfig;
  agentAssignments: AgentAssignment[];
  tags?: string[];
}

/**
 * Data transfer object for updating an existing project.
 */
export interface ProjectUpdateDTO {
  name?: string;
  description?: string;
  rootPath?: string;
  pipeline?: PipelineConfig;
  agentAssignments?: AgentAssignment[];
  tags?: string[];
}
