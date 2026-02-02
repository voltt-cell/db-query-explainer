"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface MetricsViewProps {
    stats: {
        planning_time: number;
        execution_time: number;
        total_cost: number;
        max_rows: number;
    };
}

export function MetricsView({ stats }: MetricsViewProps) {
    const timeData = [
        { name: 'Planning', value: stats.planning_time },
        { name: 'Execution', value: stats.execution_time },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* KPI Cards */}
            <div className="p-4 rounded-lg border bg-card shadow-sm">
                <label className="text-sm font-medium text-muted-foreground">Total Time</label>
                <div className="text-2xl font-bold mt-1">
                    {(stats.planning_time + stats.execution_time).toFixed(2)}
                    <span className="text-sm font-normal text-muted-foreground ml-1">ms</span>
                </div>
            </div>
            <div className="p-4 rounded-lg border bg-card shadow-sm">
                <label className="text-sm font-medium text-muted-foreground">Rows Processed</label>
                <div className="text-2xl font-bold mt-1">{stats.max_rows}</div>
            </div>
            <div className="p-4 rounded-lg border bg-card shadow-sm">
                <label className="text-sm font-medium text-muted-foreground">Cost Estimate</label>
                <div className="text-2xl font-bold mt-1">{stats.total_cost.toFixed(0)}</div>
            </div>

            {/* Charts */}
            <div className="md:col-span-3 h-[200px] p-4 border rounded-lg bg-card shadow-sm">
                <label className="text-sm font-medium text-muted-foreground mb-4 block">Time Breakdown (ms)</label>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={timeData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                        <XAxis type="number" />
                        <YAxis dataKey="name" type="category" width={80} />
                        <Tooltip
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '6px', border: '1px solid hsl(var(--border))' }}
                        />
                        <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={30}>
                            {timeData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index === 0 ? '#94a3b8' : '#3b82f6'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
