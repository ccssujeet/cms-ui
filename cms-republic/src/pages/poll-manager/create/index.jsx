//
import CreateUpdatePoll from 'src/components/pollManager/create'
import { SAVE_MODE } from 'src/utils/Constants'

const CreatePoll = () => {
  return <CreateUpdatePoll mode={SAVE_MODE.CREATE} />
}

export default CreatePoll
