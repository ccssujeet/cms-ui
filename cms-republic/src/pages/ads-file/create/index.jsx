import UpsertAdsFile from 'src/components/adsFile/upsert'
import { SAVE_MODE } from 'src/utils/Constants'


const CreateAdsFile = () => {
    return <UpsertAdsFile mode={SAVE_MODE.CREATE} />
}

export default CreateAdsFile
