import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton } from '@mui/material'
import Icon from 'src/@core/components/icon'
import useUpsertPrefix from './upsertPrefix/useUpsertPrefix'
import UpsertPrefix from './upsertPrefix'
import { MODULE } from 'src/translations/constants'
import RepublicSpinner from '../common/spinner'

const PrefixModal = props => {
  // ** Props
  const { mode } = props

  // ** Hooks
  const {
    performUpsertPrefix,
    handleSubmit,
    handleCloseModal,

    control,
    errors,
    setValue,

    loading,
    setLoading,

    stickerAndPrefixTransaltion
  } = useUpsertPrefix(props)

  const upsertPrefixTransaltion = stickerAndPrefixTransaltion?.[MODULE.prefix]?.upsert

  return (
    <Dialog fullWidth maxWidth={'lg'} open={mode !== undefined}>
      <DialogTitle>
        {upsertPrefixTransaltion?.[mode?.key]?.title}
        <IconButton size='small' onClick={handleCloseModal} sx={{ position: 'absolute', right: '1rem', top: '1rem' }}>
          <Icon icon='mdi:close' />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <UpsertPrefix
          {...props}
          upsertPrefixTransaltion={upsertPrefixTransaltion}
          performUpsertPrefix={performUpsertPrefix}
          handleSubmit={handleSubmit}
          handleCloseModal={handleCloseModal}
          control={control}
          errors={errors}
          setValue={setValue}
          setLoading={setLoading}
        />
      </DialogContent>
      <DialogActions>
        <Button variant='contained' color='secondary' onClick={handleSubmit(performUpsertPrefix)}>
          {stickerAndPrefixTransaltion?.action?.[mode?.key]}
        </Button>
      </DialogActions>

      <RepublicSpinner open={loading} />
    </Dialog>
  )
}

export default PrefixModal
