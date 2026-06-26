/**
 * Forge Editor Type Definitions
 * =============================
 * Types for the visual Agent pipeline editor (ReactFlow-based).
 *
 * The Forge Editor is the heart of AgentForge — a node-based visual
 * interface for designing multi-agent collaboration workflows.
 */

import type { Node, Edge } from "reactflow";
import type { AgentRole, AgentStatus } from "./agent";
import type { PipelineStage, PipelineConfig } from "./project";

// ---------------------------------------------------------------------------
// Collaboration Mode
// ---------------------------------------------------------------------------

/**
 * Defines how agents collaborate within the pipeline.
 */
export enum CollaborationMode {
  /** Sequential execution: one agent at a time, in order */
  Sequential = "sequential",

  /** Parallel execution: independent agents run simultaneously */
  Parallel = "parallel",

  /** Debate mode: agents discuss and reach consensus */
  Debate = "debate",

  /** Review chain: output flows through Reviewer → Fixer → Tester */
  ReviewChain = "review_chain",

  /** Custom mode defined by user's node/edge configuration */
  Custom = "custom",
}

// ---------------------------------------------------------------------------
// ReactFlow Node Data
// ---------------------------------------------------------------------------

/**
 * Data payload for AgentForge nodes in the ReactFlow canvas.
 *
 * Each node represents an Agent assigned to a pipeline stage.
 * Nodes can be connected via edges to define execution order and data flow.
 */
export interface ForgeNodeData {
  /** Display label shown on the node */
  label: string;

  /** The Agent role this node represents */
  role: AgentRole;

  /** Reference to the AgentConfig ID, or null if unassigned */
  assignedAgentId: string | null;

  /** Live agent status (for runtime visual feedback) */
  agentStatus: AgentStatus;

  /** Task instruction for this stage */
  instruction: string;

  /** Stage-level configuration overrides */
  stageConfig: Record<string, unknown>;

  /** Whether this node is currently executing */
  isExecuting: boolean;

  /** Execution progress percentage (0-100, null if not started) */
  progress: number | null;

  /** Error message if execution failed */
  error: string | null;

  /** Color theme override for the node (hex color) */
  color?: string;

  /** Custom icon identifier */
  icon?: string;
}

/**
 * ReactFlow Node specialized for AgentForge.
 */
export type ForgeNode = Node<ForgeNodeData>;

// ---------------------------------------------------------------------------
// ReactFlow Edge Data
// ---------------------------------------------------------------------------

/**
 * Data payload for AgentForge edges in the ReactFlow canvas.
 *
 * Edges define both execution order and optional data flow constraints.
 */
export interface ForgeEdgeData {
  /** Label displayed on the edge */
  label?: string;

  /** Collaboration mode between connected nodes */
  mode: CollaborationMode;

  /** Whether this edge triggers only on success of the source node */
  onSuccess: boolean;

  /** Whether this edge triggers on failure (for error handling flows) */
  onFailure: boolean;

  /** Maximum retries before giving up on this edge */
  maxRetries: number;

  /** Timeout in seconds for the edge transition */
  timeout: number;
}

/**
 * ReactFlow Edge specialized for AgentForge.
 */
export type ForgeEdge = Edge<ForgeEdgeData>;

// ---------------------------------------------------------------------------
// Forge Canvas State
// ---------------------------------------------------------------------------

/**
 * Serialized state of the Forge Editor canvas.
 * Used for persisting and restoring editor sessions.
 */
export interface ForgeCanvasState {
  /** All nodes on the canvas */
  nodes: ForgeNode[];

  /** All edges on the canvas */
  edges: ForgeEdge[];

  /** Viewport state (zoom, position) */
  viewport: {
    x: number;
    y: number;
    zoom: number;
  };

  /** Global collaboration mode for the pipeline */
  collaborationMode: CollaborationMode;

  /** Pipeline metadata */
  pipelineName: string;

  /** Last saved timestamp (ISO 8601) */
  lastSaved: string | null;
}

// ---------------------------------------------------------------------------
// Execution State
// ---------------------------------------------------------------------------

/**
 * Runtime execution state of the current pipeline run.
 */
export interface ExecutionState {
  /** Whether a pipeline run is active */
  isRunning: boolean;

  /** ID of the current run */
  runId: string | null;

  /** Start time of the current run (ISO 8601) */
  startedAt: string | null;

  /** Overall pipeline progress percentage (0-100) */
  overallProgress: number;

  /** Per-node execution status map (nodeId → status) */
  nodeStatus: Record<string, AgentStatus>;

  /** Per-node progress map (nodeId → percentage 0-100) */
  nodeProgress: Record<string, number>;

  /** Execution logs for the current run */
  logs: string[];
}

// ---------------------------------------------------------------------------
// Node Palette
// ---------------------------------------------------------------------------

/**
 * A node template available in the editor palette for drag-and-drop.
 */
export interface NodeTemplate {
  /** Role this node template represents */
  role: AgentRole;

  /** Display name in the palette */
  label: string;

  /** Brief description shown on hover */
  description: string;

  /** Default color for nodes of this role */
  defaultColor: string;

  /** Icon identifier */
  icon: string;

  /** Default instruction template */
  defaultInstruction: string;
}

// ---------------------------------------------------------------------------
// Utility Types
// ---------------------------------------------------------------------------

/**
 * Converts a ForgeCanvasState into a PipelineConfig for the backend.
 * This is the bridge between visual editor state and the execution engine.
 */
export interface ForgeCanvasToPipelineResult {
  pipeline: PipelineConfig;
  /** Validation errors, if any */
  errors: string[];
  /** Warnings that don't block execution */
  warnings: string[];
}

/**
 * Snap-to-grid configuration for the editor.
 */
export interface SnapGridConfig {
  /** Grid cell size in pixels */
  size: number;

  /** Whether snap-to-grid is enabled */
  enabled: boolean;
}


// ---------------------------------------------------------------------------
// ReactFlow Node Types Constant
// ---------------------------------------------------------------------------

/**
 * ReactFlow node type identifiers.
 * Each corresponds to a custom node component.
 */
export const FORGE_NODE_TYPES = {
  agentNode: "agentNode",
  startNode: "startNode",
  endNode: "endNode",
  gatewayNode: "gatewayNode",
} as const;

export type ForgeNodeType =
  (typeof FORGE_NODE_TYPES)[keyof typeof FORGE_NODE_TYPES];
