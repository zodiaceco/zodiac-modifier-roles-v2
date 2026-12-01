"use server"

import { getRecordById } from "@/app/api/records/query"
import { targetIntegrity, processPermissions } from "zodiac-roles-sdk"
import { createPermissionsPost } from "@/app/api/permissions/createPermissionsPost"
import { ChainId } from "@/app/chains"
import { derivePermissionsFromRecord } from "./derivePermissions"

export async function serverApplyPermissions({
  recordId,
  chainId,
}: {
  recordId: string
  chainId: ChainId
}) {
  const record = await getRecordById(recordId)
  const permissions = await derivePermissionsFromRecord(record, chainId)
  const { targets } = processPermissions(permissions)
  targetIntegrity(targets)
  const hash = await createPermissionsPost({ targets })
  return hash
}
