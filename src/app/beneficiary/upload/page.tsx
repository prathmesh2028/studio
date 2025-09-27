"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowLeft, Camera, Clock, FileText, Loader2, MapPin, Send, UploadCloud } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const uploadSchema = z.object({
  loanId: z.string().min(1, "Loan ID is required."),
  assetDetails: z.string().min(10, "Please provide more details about the asset.").max(500),
  mediaFile: z
    .custom<FileList>()
    .refine((files) => files?.length === 1, "An image or video is required.")
    .refine((files) => files?.[0]?.size <= 5 * 1024 * 1024, `File size should be less than 5MB.`)
    .refine(
      (files) => ["image/jpeg", "image/png", "video/mp4"].includes(files?.[0]?.type),
      ".jpg, .png, and .mp4 files are accepted."
    ),
});

type UploadFormValues = z.infer<typeof uploadSchema>;

export default function UploadPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [preview, setPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<UploadFormValues>({
    resolver: zodResolver(uploadSchema),
    defaultValues: {
      loanId: "",
      assetDetails: "",
      mediaFile: undefined,
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
        setPreview(null);
    }
  };

  const onSubmit = async (data: UploadFormValues) => {
    setIsSubmitting(true);
    // Simulate API call, AI validation, and upload
    console.log(data);
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    toast({
      title: "Submission Successful",
      description: "Your proof has been uploaded and is pending review.",
      variant: "default",
    });

    setIsSubmitting(false);
    router.push("/beneficiary/dashboard");
  };

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => router.back()} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Button>

      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Upload Proof of Purchase</CardTitle>
          <CardDescription>Fill in the details and upload a photo or video of your purchased asset.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <FormField
                    control={form.control}
                    name="loanId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Loan ID</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input placeholder="e.g., LN-AGRI-001" {...field} className="pl-10" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="assetDetails"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Asset Details</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Describe the asset, including make, model, and any identifying features."
                            className="resize-none"
                            rows={5}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="mediaFile"
                    render={({ field: { onChange, value, ...fieldProps } }) => (
                      <FormItem>
                        <FormLabel>Asset Media (Photo/Video)</FormLabel>
                        <FormControl>
                          <div className="relative flex justify-center items-center w-full h-48 rounded-md border-2 border-dashed border-input bg-background/50 hover:border-primary transition-colors">
                            {preview ? (
                                <Image src={preview} alt="Media preview" fill className="object-contain rounded-md p-2" />
                            ) : (
                                <div className="text-center space-y-1 text-muted-foreground">
                                    <UploadCloud className="mx-auto h-10 w-10" />
                                    <p className="text-sm">Drag & drop or click to upload</p>
                                    <p className="text-xs">PNG, JPG, MP4 up to 5MB</p>
                                </div>
                            )}
                            <Input
                                {...fieldProps}
                                id="file-upload"
                                type="file"
                                accept="image/png, image/jpeg, video/mp4"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                onChange={(e) => {
                                  onChange(e.target.files);
                                  handleFileChange(e);
                                }}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Card className="bg-secondary/50">
                    <CardContent className="p-3 text-sm text-muted-foreground space-y-2">
                      <p className="flex items-center gap-2"><Camera className="h-4 w-4 text-primary" /> App will use your device camera.</p>
                      <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> GPS location will be automatically recorded.</p>
                      <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> A secure timestamp will be added.</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
              <div className="flex justify-end">
                <Button type="submit" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  ) : (
                    <Send className="mr-2 h-5 w-5" />
                  )}
                  {isSubmitting ? "Submitting & Analyzing..." : "Submit for Review"}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}
