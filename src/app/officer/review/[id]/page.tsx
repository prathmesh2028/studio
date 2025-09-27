import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import {
  ArrowLeft,
  Calendar,
  Check,
  FileText,
  MessageSquare,
  ThumbsDown,
  ThumbsUp,
  User,
  X,
  MapPin,
  AlertTriangle,
} from "lucide-react";

import { getSubmissionById } from "@/lib/data";
import { placeholderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

export default async function ReviewPage({ params }: { params: { id: string } }) {
  const submission = await getSubmissionById(params.id);

  if (!submission) {
    notFound();
  }

  const mapPlaceholder = placeholderImages.find((p) => p.id === "map-placeholder");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
            <Link href="/officer/dashboard">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back</span>
            </Link>
        </Button>
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-headline font-semibold tracking-tight sm:grow-0">
          Review Submission
        </h1>
        <div className="hidden items-center gap-2 md:ml-auto md:flex">
          {/* Action buttons can go here */}
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 grid gap-6">
            {/* Media Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Asset Media</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative aspect-video w-full rounded-lg overflow-hidden border">
                        <Image src={submission.mediaUrl} alt={submission.assetDetails} fill className="object-cover" />
                    </div>
                </CardContent>
            </Card>

            {/* AI Validation Card */}
            <Card className={submission.aiFlags.length > 0 ? "border-destructive/50" : ""}>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div className="flex items-center gap-3">
                        <AlertTriangle className={cn("h-6 w-6", submission.aiFlags.length > 0 ? "text-destructive" : "text-muted-foreground")} />
                        <div>
                            <CardTitle className="font-headline">AI Validation</CardTitle>
                            <CardDescription>AI-generated analysis of the submission.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    {submission.aiFlags.length > 0 && (
                        <div>
                            <h4 className="font-semibold mb-2 text-destructive">Flags Raised:</h4>
                            <div className="flex flex-wrap gap-2">
                                {submission.aiFlags.map(flag => (
                                    <Badge key={flag} variant="destructive">{flag}</Badge>
                                ))}
                            </div>
                        </div>
                    )}
                    <div>
                        <h4 className="font-semibold mb-2">AI Comments:</h4>
                        <p className="text-sm text-muted-foreground italic">"{submission.aiComments}"</p>
                    </div>
                </CardContent>
            </Card>

            {/* Officer Action Card */}
            <Card>
                 <CardHeader>
                    <CardTitle className="font-headline">Officer Action</CardTitle>
                    <CardDescription>Approve or reject this submission. Your comments will be shared with the beneficiary.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Textarea placeholder="Add comments for the beneficiary..." rows={4} />
                </CardContent>
                <CardFooter className="flex justify-end gap-3">
                    <Button variant="destructive">
                        <ThumbsDown className="mr-2 h-4 w-4" />
                        Reject
                    </Button>
                    <Button variant="default" className="bg-green-600 hover:bg-green-700">
                        <ThumbsUp className="mr-2 h-4 w-4" />
                        Approve
                    </Button>
                </CardFooter>
            </Card>
        </div>
        <div className="lg:col-span-1 grid gap-6">
            {/* Submission Details Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Submission Details</CardTitle>
                    <CardDescription>{submission.id}</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 text-sm">
                    <div className="flex items-center justify-between">
                        <span className="text-muted-foreground flex items-center gap-2"><FileText className="h-4 w-4" />Loan ID</span>
                        <span className="font-semibold">{submission.loanId}</span>
                    </div>
                    <Separator />
                     <div className="flex items-center justify-between">
                        <span className="text-muted-foreground flex items-center gap-2"><Calendar className="h-4 w-4" />Submitted</span>
                        <span className="font-semibold">{format(submission.timestamp, "dd MMM yyyy, HH:mm")}</span>
                    </div>
                    <Separator />
                     <div className="flex flex-col gap-2">
                        <span className="text-muted-foreground flex items-center gap-2"><MessageSquare className="h-4 w-4" />Asset Details</span>
                        <p className="font-semibold">{submission.assetDetails}</p>
                    </div>
                </CardContent>
            </Card>
            {/* Beneficiary Card */}
            {submission.beneficiary && (
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Beneficiary</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                            <AvatarImage src={submission.beneficiary.avatarUrl} />
                            <AvatarFallback>{submission.beneficiary.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{submission.beneficiary.name}</p>
                            <p className="text-muted-foreground text-sm">{submission.beneficiary.mobileNumber}</p>
                        </div>
                    </CardContent>
                </Card>
            )}
             {/* Map Card */}
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><MapPin className="h-5 w-5"/>Location</CardTitle>
                    <CardDescription>GPS coordinates recorded during submission.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="relative aspect-video w-full rounded-lg overflow-hidden border">
                       {mapPlaceholder && <Image src={mapPlaceholder.imageUrl} alt="Map placeholder" fill className="object-cover" data-ai-hint={mapPlaceholder.imageHint} />}
                    </div>
                     <div className="text-xs text-muted-foreground mt-2 text-center">Lat: {submission.gps.lat}, Lng: {submission.gps.lng}</div>
                </CardContent>
             </Card>
        </div>
      </div>
    </div>
  );
}
