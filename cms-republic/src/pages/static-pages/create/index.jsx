import { SAVE_MODE } from 'src/utils/Constants'
import UpsertStaticPage from "../../../components/staticPageManager/upsert";

const CreateStaticPage = () => {
    return <UpsertStaticPage mode={SAVE_MODE.CREATE} />
}

export default CreateStaticPage
