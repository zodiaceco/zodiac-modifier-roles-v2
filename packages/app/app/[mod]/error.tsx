"use client"
import { useRouter } from "next/navigation"
import { startTransition, useEffect } from "react"

import Layout from "@/components/Layout"
import Alert from "@/ui/Alert"
import Button from "@/ui/Button"
import Flex from "@/ui/Flex"

export default function ModError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const router = useRouter()

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <Layout>
      <main>
        <Flex direction="column" gap={3}>
          <Alert title="Could not load this Roles mod">
            Loading the data of this Roles mod failed. The Zodiac indexer may be
            temporarily unavailable, please try again in a moment.
            {error.digest && <> (Reference: {error.digest})</>}
          </Alert>
          <div>
            <Button
              primary
              onClick={() =>
                startTransition(() => {
                  router.refresh()
                  reset()
                })
              }
            >
              Try again
            </Button>
          </div>
        </Flex>
      </main>
    </Layout>
  )
}
