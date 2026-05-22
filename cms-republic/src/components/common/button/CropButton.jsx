import { useState } from 'react'
import Zoom from '@mui/material/Zoom'
import { Tooltip, Button, Menu, MenuItem, ListItemText, Box } from '@mui/material'
import Icon from '../../../@core/components/icon'
import { IMAGE_ASPECT_RATIO } from '../../../utils/Constants'

function CropButton({ visibility, handleCrop }) {
  const [anchorEl, setAnchorEl] = useState(null)

  if (!visibility) return null

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleSelect = (ratioKey) => {
    handleCrop(IMAGE_ASPECT_RATIO[ratioKey])
    handleClose()
  }

  // Small utility to create ratio preview box style
  const getPreviewBoxStyle = (ratio) => {
    const baseWidth = 36
    const height = Math.round(baseWidth / ratio.value)
    const width = Math.min(baseWidth, height * ratio.value)

    return {
      width,
      height,
      border: '1px solid #ccc',
      borderRadius: '4px',
      backgroundColor: '#f5f5f5',
      display: 'inline-block',
      marginRight: 10
    }
  }

  return (
    <>
      <Tooltip TransitionComponent={Zoom} title="Crop Image" placement="top">
        <Button onClick={handleOpen}>
          <Icon icon="lucide:crop" />
        </Button>
      </Tooltip>

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        {Object.keys(IMAGE_ASPECT_RATIO).map((key) => {
          const ratio = IMAGE_ASPECT_RATIO[key]
          
          return (
            <MenuItem key={key} onClick={() => handleSelect(key)}>
              <Box sx={getPreviewBoxStyle(ratio)} />
              <ListItemText primary={ratio.display} />
            </MenuItem>
          )
        })}
      </Menu>
    </>
  )
}

export default CropButton
