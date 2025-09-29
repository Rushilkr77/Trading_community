export type ExternalSource = "reddit" | "twitter" | "news"

export type ExternalReview = {
  id: string
  symbol: string
  text: string
  sentiment: "pos" | "neu" | "neg"
  createdAt: string
  source: ExternalSource
}

export async function fetchExternalReviews(_symbol: string): Promise<ExternalReview[]> {
  // TODO: Plug in external providers here
  return []
}
