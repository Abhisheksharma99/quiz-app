import { ResultsViewer } from "@/components/results/results-viewer"

interface ResultsPageProps {
  params: { id: string }
}

export default function ResultsPage({ params }: ResultsPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <ResultsViewer resultId={params.id} />
    </div>
  )
}
