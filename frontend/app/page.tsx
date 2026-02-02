"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { QueryEditor } from "@/components/query-editor";
import { ExplanationView } from "@/components/explanation-view";
import { MetricsView } from "@/components/metrics-view";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Database } from "lucide-react";

export default function Home() {
  const [query, setQuery] = useState<string | undefined>("SELECT * FROM users WHERE id = 1;");
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!query) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('http://localhost:3001/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Analysis failed");
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans antialiased text-foreground">
      <Navbar />
      <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8 overflow-hidden h-[calc(100vh-64px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
          {/* Left Col: Editor */}
          <div className="flex flex-col gap-4 h-full">
            <div className="flex flex-col h-1/2 min-h-[400px]">
              <h2 className="text-lg font-semibold mb-2">Query Input</h2>
              <QueryEditor
                value={query || ""}
                onChange={setQuery}
                onAnalyze={handleAnalyze}
                isLoading={isLoading}
              />
            </div>
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </div>

          {/* Right Col: Results */}
          <div className="flex flex-col h-full overflow-hidden border rounded-lg bg-card shadow-sm">
            {result ? (
              <div className="flex flex-col h-full">
                <div className="border-b px-4 py-2 bg-muted/30">
                  <h2 className="font-semibold text-lg">Analysis Result</h2>
                </div>
                <Tabs defaultValue="explanation" className="flex-1 flex flex-col overflow-hidden">
                  <div className="px-4 py-2 border-b">
                    <TabsList className="w-full justify-start">
                      <TabsTrigger value="explanation">Plain English</TabsTrigger>
                      <TabsTrigger value="metrics">Performance Metrics</TabsTrigger>
                      <TabsTrigger value="raw">Raw Plan</TabsTrigger>
                    </TabsList>
                  </div>
                  <div className="flex-1 overflow-auto p-4">
                    <TabsContent value="explanation" className="mt-0 space-y-4">
                      <ExplanationView summary={result.summary} suggestions={result.suggestions} />
                    </TabsContent>
                    <TabsContent value="metrics" className="mt-0 h-full">
                      <MetricsView stats={result.stats} />
                    </TabsContent>
                    <TabsContent value="raw" className="mt-0 h-full">
                      <pre className="text-xs font-mono p-4 bg-muted rounded overflow-auto h-full max-h-[600px]">
                        {JSON.stringify(result.metric || result, null, 2)}
                      </pre>
                    </TabsContent>
                  </div>
                </Tabs>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground p-8 text-center bg-muted/10">
                <Database className="w-12 h-12 mb-4 opacity-20" />
                <h3 className="text-lg font-medium">Ready to Analyze</h3>
                <p className="max-w-xs mt-2">Paste a PostgreSQL query and click Analyze to see how it performs.</p>
              </div>
            )}
          </div>
        </div>ß
      </main>
    </div>
  );
}
