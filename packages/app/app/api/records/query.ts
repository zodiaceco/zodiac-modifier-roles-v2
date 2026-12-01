import { kv } from "@vercel/kv"
import { notFound } from "next/navigation"
import { zRecord } from "./types"

export async function getRecordById(recordId: string) {
  const storedRecord = await kv.json.get(recordId)

  if (!storedRecord) {
    notFound()
  }

  // Validate the fetched record. Legacy records still hold an `authToken`, which
  // the schema strips so it never leaves the server.
  return zRecord.parse(storedRecord)
}
