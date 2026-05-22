//
import CreateUpdatePoll from 'src/components/pollManager/create'
import { SAVE_MODE } from 'src/utils/Constants'

const UpdatePoll = () => {
  return <CreateUpdatePoll mode={SAVE_MODE.UPDATE} />
}

export default UpdatePoll
