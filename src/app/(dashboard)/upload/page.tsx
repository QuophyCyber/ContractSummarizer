import { Metadata } from "next"
import { FileText, Shield, Zap, Clock } from "lucide-react"
import { DropzoneUploader } from "@/components/upload/DropzoneUploader"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Upload Contract",
}

const features = [
  {
    icon: Zap,
    title: "Instant analysis",
    description: "AI processes your document in under 60 seconds",
  },
  {
    icon: Shield,
    title: "Secure & private",
    description: "Files are encrypted and only accessible by you",
  },
  {
    icon: FileText,
    title: "Structured output",
    description: "Get risks, deadlines, requirements, and checklists",
  },
  {
    icon: Clock,
    title: "Save hours",
    description: "What takes hours to read manually, done in seconds",
  },
]

export default function UploadPage() {
  return (
    <div className="mx-auto max-w-3xl p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground">Upload Contract</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Upload a PDF and our AI will extract key intelligence in seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Upload card */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader className="border-b pb-3">
              <CardTitle className="text-sm font-semibold">Upload document</CardTitle>
              <CardDescription className="text-xs">
                Supported: PDF · Max 10MB
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <DropzoneUploader />
            </CardContent>
          </Card>
        </div>

        {/* Info sidebar */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="border-b pb-3">
              <CardTitle className="text-sm font-semibold">What you&apos;ll get</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 pt-4">
              {features.map((feature) => {
                const Icon = feature.icon
                return (
                  <div key={feature.title} className="flex items-start gap-2.5">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Icon className="size-3.5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{feature.title}</p>
                      <p className="text-xs text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardContent className="pt-4">
              <p className="text-xs font-medium text-foreground">Supported document types</p>
              <ul className="mt-2 flex flex-col gap-1">
                {[
                  "Tenders & ITTs",
                  "Contracts & Agreements",
                  "RFPs & RFQs",
                  "Framework Agreements",
                  "Procurement Notices",
                ].map((type) => (
                  <li key={type} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <div className="size-1 rounded-full bg-primary" />
                    {type}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
