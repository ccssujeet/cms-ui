import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import DisclaimerUpsert from 'src/components/disclaimerManager/upsertDisclaimer'
import { SAVE_MODE } from 'src/utils/Constants'

const DisclaimerUpsertManager = () => {

  const router = useRouter()
  const { disclaimerId } = router?.query

  const [mode, setMode] = useState()

  useEffect(() => {
    if (disclaimerId !== 'create') {
      setMode(SAVE_MODE.UPDATE)
    } else {
      setMode(SAVE_MODE.CREATE)
    }
  },[disclaimerId])

  return (
    <>
      <DisclaimerUpsert id={disclaimerId} mode={mode} />
    </>
  )
}

export default DisclaimerUpsertManager
