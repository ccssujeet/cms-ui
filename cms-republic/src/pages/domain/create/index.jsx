import UpsertDomain from 'src/components/domain/upsert'
import { SAVE_MODE } from 'src/utils/Constants'



const CreateStaticPage = () => {
  return <UpsertDomain mode={SAVE_MODE.CREATE} />
}

export default CreateStaticPage
