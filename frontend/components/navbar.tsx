"use client";

import Link from "next/link";
import { Database } from "lucide-react";

export function Navbar() {
    return (
        <div className="border-b bg-background">
            <div className="flex h-16 items-center px-4 container mx-auto">
                <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
                    <Database className="w-6 h-6 text-primary" />
                    <span>DB Query Explainer</span>
                </Link>
                {/* <div className="ml-auto flex items-center space-x-4">
                    <Link href="https://github.com" className="text-sm font-medium hover:underline underline-offset-4">
                        GitHub
                    </Link>
                </div> */}
            </div>
        </div>
    );
}
