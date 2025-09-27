import { FileDown, FileType } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-headline font-bold">Generate Reports</h1>
        <p className="text-muted-foreground">Export submission data for analysis and record-keeping.</p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="font-headline">Export Options</CardTitle>
          <CardDescription>Select your criteria and export format.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select defaultValue="all">
                        <SelectTrigger id="status">
                            <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="approved">Approved</SelectItem>
                            <SelectItem value="rejected">Rejected</SelectItem>
                            <SelectItem value="flagged">AI Flagged</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
                 <div className="space-y-2">
                    <Label htmlFor="date-range">Date Range</Label>
                    <Select defaultValue="last-30">
                        <SelectTrigger id="date-range">
                            <SelectValue placeholder="Select range" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="last-7">Last 7 Days</SelectItem>
                            <SelectItem value="last-30">Last 30 Days</SelectItem>
                            <SelectItem value="last-90">Last 90 Days</SelectItem>
                            <SelectItem value="all-time">All Time</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
                <Button className="w-full sm:w-auto">
                    <FileDown className="mr-2 h-4 w-4" />
                    Export as PDF
                </Button>
                 <Button className="w-full sm:w-auto" variant="secondary">
                    <FileType className="mr-2 h-4 w-4" />
                    Export as Excel
                </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
