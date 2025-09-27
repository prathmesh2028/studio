import Link from "next/link";
import Image from "next/image";
import { PlusCircle, Clock, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getSubmissionsByBeneficiary } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const statusConfig = {
    Pending: { icon: Clock, color: "bg-yellow-500", label: "Pending Review" },
    Approved: { icon: CheckCircle2, color: "bg-green-500", label: "Approved" },
    Rejected: { icon: XCircle, color: "bg-red-500", label: "Rejected" },
};

export default async function BeneficiaryDashboard() {
  const submissions = await getSubmissionsByBeneficiary("user-1");

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-headline font-bold">My Submissions</h1>
            <p className="text-muted-foreground">Track the status of your asset verification submissions.</p>
        </div>
        <Button asChild size="lg">
          <Link href="/beneficiary/upload">
            <PlusCircle className="mr-2 h-5 w-5" />
            Upload New Proof
          </Link>
        </Button>
      </div>
      
      {submissions.length === 0 ? (
        <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm mt-8 py-24">
            <div className="flex flex-col items-center gap-2 text-center">
                <h3 className="text-2xl font-bold tracking-tight">You have no submissions</h3>
                <p className="text-sm text-muted-foreground">Get started by uploading proof of your first asset purchase.</p>
                <Button className="mt-4" asChild>
                    <Link href="/beneficiary/upload">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Upload Proof
                    </Link>
                </Button>
            </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-8">
            {submissions.map((submission) => {
                const StatusIcon = statusConfig[submission.status].icon;
                const statusColor = statusConfig[submission.status].color;
                return (
                    <Card key={submission.id} className="overflow-hidden flex flex-col">
                        <CardHeader className="p-0">
                             <div className="relative aspect-video">
                                <Image
                                    src={submission.mediaUrl}
                                    alt={submission.assetDetails}
                                    fill
                                    className="object-cover"
                                />
                                <div className={cn("absolute top-2 right-2 flex items-center gap-2 rounded-full pl-2 pr-3 py-1 text-sm font-semibold text-white", statusColor)}>
                                    <StatusIcon className="h-4 w-4" />
                                    <span>{statusConfig[submission.status].label}</span>
                                </div>
                             </div>
                        </CardHeader>
                        <CardContent className="p-4 flex-grow">
                            <CardTitle className="font-headline text-lg mb-1">{submission.loanId}</CardTitle>
                            <CardDescription className="line-clamp-2">{submission.assetDetails}</CardDescription>
                            
                            {submission.aiFlags.length > 0 && (
                                <div className="mt-3">
                                    <Badge variant="destructive" className="gap-1.5 pl-1.5">
                                        <AlertTriangle className="h-3.5 w-3.5" />
                                        AI Flagged
                                    </Badge>
                                </div>
                            )}

                        </CardContent>
                        <CardFooter className="p-4 bg-secondary/50 text-sm text-muted-foreground flex justify-between">
                           <span>Submitted on:</span>
                           <span>{format(submission.timestamp, "dd MMM, yyyy")}</span>
                        </CardFooter>
                    </Card>
                )
            })}
        </div>
      )}
    </>
  );
}
