// ** MUI Imports
import Switch from '@mui/material/Switch'
import { styled } from '@mui/material/styles'
import MuiFormControlLabel from '@mui/material/FormControlLabel'
import BlockIcon from '@mui/icons-material/Block'

// Styled FormControlLabel component
const FormControlLabel = styled(MuiFormControlLabel)(({ theme, unCheckedColor }) => ({
  marginLeft: 0,
  '& .MuiSwitch-root': {
    width: 42,
    height: 26,
    padding: 0,
    marginRight: theme.spacing(3),
    '& .MuiSwitch-switchBase': {
      padding: 1,
      '&.Mui-checked': {
        transform: 'translateX(16px)',
        color: theme.palette.common.white,
        '& + .MuiSwitch-track': {
          opacity: 1,
          border: 'none',
          backgroundColor: '#52d869'
        }
      }
    },
    '& .MuiSwitch-thumb': {
      width: 24,
      height: 24
    },
    '& .MuiSwitch-track': {
      opacity: 1,
      borderRadius: 13,
      backgroundColor:
        theme.palette.mode === 'dark' ? theme.palette.action.selected : unCheckedColor ?? theme.palette.grey[50],
      border: `1px solid ${theme.palette.grey[400]}`,
      transition: theme.transitions.create(['background-color', 'border'])
    }
  }
}))

const SwitchesCustomized = props => {
  const { status, checked, disabled, label = ``, handleOnChange = () => {} } = props

  return (
    <FormControlLabel
      label={label}
      disabled={disabled}
      unCheckedColor={status?.unCheckedColor}
      control={
        disabled ? (
          <BlockIcon />
        ) : (
          <Switch
            disabled={disabled}
            checked={checked}
            onChange={event => {
              handleOnChange(event.currentTarget.checked)
            }}
          />
        )
      }
    />
  )
}

export default SwitchesCustomized
