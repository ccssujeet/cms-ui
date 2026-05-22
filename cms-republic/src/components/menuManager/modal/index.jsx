import React from 'react'
import useMenuManagerModal from './useMenuManagerModal'
import { AppBar, Button, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Grid, IconButton, Stack, Toolbar, Typography } from '@mui/material'
import { Icon } from '@iconify/react'
import { Transition } from 'src/components/writingStory/utils'
import { getFullImageUrl } from 'src/utils'
import RTextField from 'src/components/common/input/RTextField'
import SwitchesCustomized from 'src/components/common/switcher'
import RFileUpload from 'src/components/common/input/RFileUpload'
import RepublicSpinner from 'src/components/common/spinner'
import { REDIRECT_TYPE, SAVE_MODE } from 'src/utils/Constants'
import RSelectField from 'src/components/common/input/RSelectField'

const MenuManagerModal = (props) => {

    const { mode, selectedMenu } = props

    const { loading, onModalClose, updateMenu, createMenu, errors, control, setValue, watch, handleSubmit } = useMenuManagerModal(props)

    return (
        <Dialog
            fullWidth
            open={mode}
            TransitionComponent={Transition}
            onClose={onModalClose}
        >
            <AppBar sx={{ position: 'relative' }}>
                <Toolbar>
                    <DialogTitle sx={{ color: 'white' }}>
                        {selectedMenu?.frontend_name}
                        <IconButton
                            size='small'
                            onClick={onModalClose}
                            sx={{ position: 'absolute', right: '1rem', top: '1rem', color: 'white' }}
                        >
                            <Icon icon='mdi:close' />
                        </IconButton>
                    </DialogTitle>
                </Toolbar>
            </AppBar>

            <DialogContent style={{ alignSelf: 'center' }}>
                <Grid container spacing={5}>
                    <Grid item xs={6}>
                        <RTextField
                            name='frontend_name'
                            label='Menu Frontend Name'
                            control={control}
                            errors={errors}
                            rules={{ required: 'Menu frontend name is required' }}
                        />
                    </Grid>
                    {!selectedMenu?.is_category &&
                        <Grid item xs={6}>
                            <RSelectField
                                name='redirectType'
                                label='Redirect Type'
                                control={control}
                                rules={{ required: 'Redirect type is required' }}
                                error={errors.redirectType}
                                errorMessage={errors.redirectType?.message}
                                options={Object.values(REDIRECT_TYPE)?.map((eachItem) => ({ value: eachItem?.value, label: eachItem.display }))}
                            />
                        </Grid>
                    }
                    <Grid item xs={12}>
                        <RTextField
                            name='completeSlug'
                            label='Complete Slug'
                            control={control}

                            // disabled={mode?.key === SAVE_MODE.UPDATE?.key && selectedMenu?.is_category}
                            errors={errors}
                            rules={{ required: 'Complete slug is required' }}
                        />
                    </Grid>
                    <Grid item xs={4}>
                        <SwitchesCustomized
                            label="Status"
                            checked={watch("status")}
                            handleOnChange={checked => {
                                setValue("status", checked)
                            }}
                        />
                    </Grid>
                    <Grid item xs={4}>
                        <SwitchesCustomized
                            label="Open in new tab"
                            checked={watch("target")}
                            handleOnChange={checked => {
                                setValue("target", checked)
                            }}
                        />
                    </Grid>
                    {(mode?.key === SAVE_MODE.UPDATE?.key && !selectedMenu?.is_category) &&
                        <Grid item xs={4}>
                            <SwitchesCustomized
                                label="Delete"
                                checked={watch("isDeleted")}
                                handleOnChange={checked => {
                                    setValue("isDeleted", checked)
                                }}
                            />
                        </Grid>
                    }
                    <Grid item xs={7}>
                        <RFileUpload
                            accept="image/*"
                            name={'icon'}
                            label={'Icon'}
                            control={control}
                            errors={errors}
                            rules={{}}
                            setValue={setValue}
                        />
                    </Grid>
                    <Grid item xs={4}>
                        {watch("icon") &&
                            <div style={{ position: "relative" }}>
                                <Icon
                                    icon={"mingcute:close-circle-fill"}
                                    style={{ position: "absolute", top: "-10px", right: "-10px", color: "red", fontSize: "30px ", cursor: "pointer" }}
                                    onClick={() => {
                                        setValue("icon", null)
                                    }}
                                />
                                <img style={{ width: '100%', objectFit: 'contain', aspectRatio: 16 / 9 }} src={getFullImageUrl(watch("icon"))} />
                            </div>
                        }
                    </Grid>
                    <Grid item xs={7}>
                        <RFileUpload
                            accept="image/*"
                            name={'badge'}
                            label={'Badge'}
                            control={control}
                            errors={errors}
                            rules={{}}
                            setValue={setValue}
                        />
                    </Grid>
                    <Grid item xs={4}>
                        {watch("badge") &&
                            <div style={{ position: "relative" }}>
                                <Icon
                                    icon={"mingcute:close-circle-fill"}
                                    style={{ position: "absolute", top: "-10px", right: "-10px", color: "red", fontSize: "30px ", cursor: "pointer" }}
                                    onClick={() => {
                                        setValue("badge", null)
                                    }}
                                />
                                <img style={{ width: '100%', objectFit: 'contain', aspectRatio: 16 / 9 }} src={getFullImageUrl(watch("badge"))} />
                            </div>
                        }
                    </Grid>
                    {/* <Grid item xs={12}>
                        <Divider color='black' />
                    </Grid>
                    <Grid item xs={12}>
                        <Stack gap={5}>
                            {
                                isNonEmptyArray(selectedMenuResponse?.subCategories) ? selectedMenuResponse?.subCategories?.map((eachCategoryMenu, index) => {
                                    return <Typography>{`${index + 1}) ${eachCategoryMenu?.title}`}</Typography>
                                }) : <Icon style={{ fontSize: '40px', alignSelf: 'center' }} icon={'eos-icons:loading'} />
                            }
                        </Stack>
                    </Grid> */}
                </Grid>
            </DialogContent>

            <DialogActions>
                <Button variant='contained' onClick={() => {
                    if (mode?.key === SAVE_MODE.CREATE?.key) {
                        handleSubmit(createMenu)()
                    }
                    else if (mode?.key === SAVE_MODE.UPDATE?.key) {
                        handleSubmit(updateMenu)()
                    }

                }}>
                    {mode?.display}
                </Button>
            </DialogActions>
            <RepublicSpinner open={loading} />

        </Dialog>
    )
}

export default MenuManagerModal