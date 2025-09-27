import { getSubmissions } from "@/lib/data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "./components/data-table";
import { columns } from "./components/columns";

export default async function OfficerDashboard() {
  const allSubmissions = await getSubmissions();

  const pending = allSubmissions.filter(s => s.status === 'Pending');
  const approved = allSubmissions.filter(s => s.status === 'Approved');
  const rejected = allSubmissions.filter(s => s.status === 'Rejected');
  const flagged = allSubmissions.filter(s => s.aiFlags.length > 0);
  
  return (
    <div className="flex flex-col gap-6">
       <div>
            <h1 className="text-3xl font-headline font-bold">Submissions Dashboard</h1>
            <p className="text-muted-foreground">Review and manage beneficiary submissions.</p>
        </div>
      <Tabs defaultValue="pending">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="pending">Pending ({pending.length})</TabsTrigger>
          <TabsTrigger value="flagged">AI Flagged ({flagged.length})</TabsTrigger>
          <TabsTrigger value="approved">Approved ({approved.length})</TabsTrigger>
          <TabsTrigger value="rejected">Rejected ({rejected.length})</TabsTrigger>
          <TabsTrigger value="all">All ({allSubmissions.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="pending">
            <DataTable columns={columns} data={pending} />
        </TabsContent>
        <TabsContent value="flagged">
            <DataTable columns={columns} data={flagged} />
        </TabsContent>
        <TabsContent value="approved">
            <DataTable columns={columns} data={approved} />
        </TabsContent>
         <TabsContent value="rejected">
            <DataTable columns={columns} data={rejected} />
        </TabsContent>
        <TabsContent value="all">
            <DataTable columns={columns} data={allSubmissions} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
