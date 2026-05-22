import UpsertCareer from "src/components/career/upsertCareer"
import { SAVE_MODE } from "src/utils/Constants"

const CareerUpdatePage = () => {
    return <UpsertCareer saveMode={SAVE_MODE.UPDATE} />
}

export default CareerUpdatePage
