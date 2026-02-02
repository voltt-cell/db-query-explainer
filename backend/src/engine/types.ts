export interface PlanNode {
    "Node Type": string;
    "Startup Cost": number;
    "Total Cost": number;
    "Plan Rows": number;
    "Plan Width": number;
    "Actual Startup Time"?: number;
    "Actual Total Time"?: number;
    "Actual Rows"?: number;
    "Actual Loops"?: number;
    "Filter"?: string;
    "Rows Removed by Filter"?: number;
    "Relation Name"?: string;
    "Alias"?: string;
    "Function Name"?: string;
    "Plans"?: PlanNode[];
    [key: string]: any;
}

export interface ExplainOutput {
    Plan: PlanNode;
    "Planning Time"?: number;
    "Execution Time"?: number;
    "Triggers"?: any[];
}

export interface AnalysisResult {
    summary: string;
    stats: {
        planning_time: number;
        execution_time: number;
        total_cost: number;
        max_rows: number;
    };
    suggestions: Suggestion[];
    metrics: NodeMetric[];
}

export interface Suggestion {
    id: string;
    title: string;
    description: string;
    severity: "critical" | "warning" | "info" | "success";
    fix?: string;
}

export interface NodeMetric {
    node_type: string;
    percentage_of_total_time: number; // Estimated based on cost if timing not avail, or actual time
    absolut_time: number;
}
