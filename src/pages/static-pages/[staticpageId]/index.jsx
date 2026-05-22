
import { SAVE_MODE } from 'src/utils/Constants'
import UpsertStaticPage from "../../../components/staticPageManager/upsert";

const UpdateStaticPage = () => {
    return <UpsertStaticPage mode={SAVE_MODE.UPDATE} />
}

export default UpdateStaticPage
