import { ExplainOutput, PlanNode, AnalysisResult, Suggestion } from './types.js';

export class ExplanationEngine {
    private suggestions: Suggestion[] = [];
    private stats: AnalysisResult['stats'] = {
        planning_time: 0,
        execution_time: 0,
        total_cost: 0,
        max_rows: 0
    };

    analyze(explainOutput: ExplainOutput): AnalysisResult {
        this.suggestions = [];
        const root = explainOutput.Plan;

        this.stats.planning_time = explainOutput["Planning Time"] || 0;
        this.stats.execution_time = explainOutput["Execution Time"] || 0;
        this.stats.total_cost = root["Total Cost"];
        this.stats.max_rows = root["Actual Rows"] || root["Plan Rows"];

        this.traverse(root);

        // Top level summary generation
        let summary = `The query executes in ${this.stats.execution_time.toFixed(2)}ms. `;
        if (this.suggestions.some(s => s.severity === 'critical' || s.severity === 'warning')) {
            summary += "There are some performance concerns identified.";
        } else {
            summary += "The query plan looks reasonably efficient.";
        }

        return {
            summary,
            stats: this.stats,
            suggestions: this.suggestions,
            metrics: [] // TODO: Calculate metrics
        };
    }

    private traverse(node: PlanNode) {
        // 1. Seq Scan Check
        if (node["Node Type"] === "Seq Scan") {
            const rows = node["Actual Rows"] || node["Plan Rows"];
            if (rows > 1000) { // arbitrary threshold for demo
                this.suggestions.push({
                    id: "seq-scan-large",
                    title: "Full Table Scan Detected",
                    description: `A Sequential Scan is performed on table "${node["Relation Name"] || "unknown"}", scanning ${rows} rows. This can be slow on large tables.`,
                    severity: "warning",
                    fix: `Consider adding an index on columns used in the WHERE clause: ${node["Filter"]}`
                });
            }
        }

        // 2. High Rows Removed Check
        if (node["Rows Removed by Filter"] && (node["Actual Rows"] || 0) > 0) {
            const removed = node["Rows Removed by Filter"];
            const actual = node["Actual Rows"] || 1;
            const ratio = removed / (removed + actual);

            if (ratio > 0.9 && removed > 100) {
                this.suggestions.push({
                    id: "inefficient-filter",
                    title: "Inefficient Filter (High Discard Rate)",
                    description: `The database read ${removed + actual} rows but discarded ${Math.round(ratio * 100)}% of them using a filter.`,
                    severity: "warning",
                    fix: "Ensure the columns in the filter are indexed."
                })
            }
        }

        // Recurse
        if (node.Plans) {
            node.Plans.forEach(child => this.traverse(child));
        }
    }
}
