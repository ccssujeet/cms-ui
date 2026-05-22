import { Tooltip } from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

const ActionButton = props => {
  const { visibility, title, onClick, color, icon } = props

  return (
    visibility && (
      <Tooltip placement='top' title={title}>
        <div>
          <Icon onClick={onClick} cursor={'pointer'} icon={icon} fontSize={25} padding={10} color={color} />
        </div>
      </Tooltip>
    )
  )
}

export default ActionButton
