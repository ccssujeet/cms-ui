
import UpsertAdsFile from 'src/components/adsFile/upsert'
import { SAVE_MODE } from 'src/utils/Constants'


const UpdateAdsFile = () => {
    return <UpsertAdsFile mode={SAVE_MODE.UPDATE} />
}

export default UpdateAdsFile
