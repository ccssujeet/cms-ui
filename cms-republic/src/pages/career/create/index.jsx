import UpsertCareer from "src/components/career/upsertCareer"
import { SAVE_MODE } from "src/utils/Constants"

const CareerCreatePage = () => {
    return <UpsertCareer saveMode={SAVE_MODE.CREATE} />
}

export default CareerCreatePage
