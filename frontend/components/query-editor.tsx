"use client";

import Editor from "@monaco-editor/react";

interface QueryEditorProps {
    value: string;
    onChange: (value: string | undefined) => void;
    onAnalyze: () => void;
    isLoading: boolean;
}

export function QueryEditor({ value, onChange, onAnalyze, isLoading }: QueryEditorProps) {
    return (
        <div className="flex flex-col h-full border rounded-md overflow-hidden bg-background shadow-sm">
            <div className="bg-muted px-4 py-2 flex justify-between items-center border-b">
                <span className="text-sm font-medium text-muted-foreground">SQL Query</span>
                <button
                    onClick={onAnalyze}
                    disabled={isLoading}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-1.5 rounded-md text-sm font-medium transition-colors disabled:opacity-50"
                >
                    {isLoading ? "Analyzing..." : "Analyze Query"}
                </button>
            </div>
            <div className="flex-1 min-h-[300px]">
                <Editor
                    height="100%"
                    defaultLanguage="sql"
                    theme="vs-dark"
                    value={value}
                    onChange={onChange}
                    options={{
                        minimap: { enabled: false },
                        padding: { top: 16 },
                        fontSize: 14,
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                    }}
                />
            </div>
        </div>
    );
}
