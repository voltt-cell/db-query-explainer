"use client";

import { AlertCircle, CheckCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

// Types matching backend (simplified)
interface Suggestion {
    id: string;
    title: string;
    description: string;
    severity: "critical" | "warning" | "info" | "success";
    fix?: string;
}

interface ExplanationViewProps {
    summary: string;
    suggestions: Suggestion[];
}

export function ExplanationView({ summary, suggestions }: ExplanationViewProps) {
    return (
        <div className="space-y-6">
            <div className="p-4 rounded-lg bg-card border shadow-sm">
                <h3 className="text-lg font-semibold mb-2">Analysis Summary</h3>
                <p className="text-muted-foreground leading-relaxed">{summary}</p>
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-semibold">Detailed Insights</h3>
                {suggestions.length === 0 ? (
                    <div className="flex items-center gap-2 text-green-600 p-4 bg-green-50 rounded-md border border-green-100">
                        <CheckCircle className="w-5 h-5" />
                        <p>No critical issues found. Good job!</p>
                    </div>
                ) : (
                    suggestions.map((suggestion, idx) => (
                        <div
                            key={idx}
                            className={cn(
                                "p-4 rounded-lg border flex gap-3",
                                suggestion.severity === 'warning' ? "bg-amber-50/50 border-amber-200" :
                                    suggestion.severity === 'critical' ? "bg-red-50/50 border-red-200" : "bg-blue-50/50 border-blue-200"
                            )}
                        >
                            <div className="mt-0.5">
                                {suggestion.severity === 'warning' && <AlertCircle className="w-5 h-5 text-amber-600" />}
                                {suggestion.severity === 'critical' && <AlertCircle className="w-5 h-5 text-red-600" />}
                                {suggestion.severity === 'info' && <Info className="w-5 h-5 text-blue-600" />}
                            </div>
                            <div>
                                <h4 className={cn("font-medium",
                                    suggestion.severity === 'warning' ? "text-amber-900" :
                                        suggestion.severity === 'critical' ? "text-red-900" : "text-blue-900"
                                )}>{suggestion.title}</h4>
                                <p className="text-sm text-foreground/80 mt-1">{suggestion.description}</p>
                                {suggestion.fix && (
                                    <div className="mt-3 p-2 bg-background/50 rounded text-sm font-mono border">
                                        <span className="font-semibold text-xs uppercase tracking-wider text-muted-foreground block mb-1">Suggestion</span>
                                        {suggestion.fix}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
