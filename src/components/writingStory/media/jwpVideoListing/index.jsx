import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import { Box, Button, Checkbox, Grid, List, ListItem, Stack, Tab, Typography } from '@mui/material'
import { useListJWPVideos } from './useListJWPVideos'
import Image from 'next/image'
import { VIDEO_PLAYER_TYPE, REPUBLIC_LOGO_PATH, LINK_SOURCE_TYPE, IMAGEKIT_BASE_URL } from 'src/utils/Constants'
import { isNonEmptyArray, setTypographyLineLimit } from 'src/utils'
import SearchTextField from 'src/components/common/SearchTextField'
import RepublicSpinner from 'src/components/common/spinner'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import RTextField from 'src/components/common/input/RTextField'
import RSelectField from 'src/components/common/input/RSelectField'
import VideoJS from 'src/components/common/video-js'

export const ListJWPVideos = props => {
  const { multiple, customFooter, pickedVideo, pickedVideos = [], setPickedVideo } = props

  const {
    players,

    loading,

    jwpVideosResponse,

    searchValue,
    setSearchValue,
    handleSearch,

    handleOnChange,

    handleLoadMore,

    handleTabSwitch,
    selectedTab,

    loadMore,

    control,
    errors,
    watch,

    videoJsOptions
  } = useListJWPVideos(props)

  const LoadingButton = props => {
    const { loading = false, onClick, visibility } = props

    if (!visibility) return <></>

    return (
      <Button
        variant='contained'
        onClick={onClick}
        endIcon={<Icon icon={loading ? 'eos-icons:three-dots-loading' : 'mdi:arrow-bottom'} />}
        sx={{ width: 'fit-content', alignSelf: 'center', borderRadius: 10 }}
      >
        {loading ? 'Loading' : 'Load more'}
      </Button>
    )
  }

  return (
    <>
      <Grid container spacing={5}>
        <Grid item xs={2}>
          <SearchTextField
            value={searchValue}
            onChange={event => {
              handleSearch(event.target.value)
            }}
            clearSearch={() => {
              setSearchValue('')
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TabContext value={selectedTab?.value}>
            <TabList
              onChange={(_, selectedTab) => {
                handleTabSwitch(selectedTab)
              }}
            >
              <Tab label={VIDEO_PLAYER_TYPE.LIVE.display} value={VIDEO_PLAYER_TYPE.LIVE.value} />
              <Tab label={VIDEO_PLAYER_TYPE.RECORDED.display} value={VIDEO_PLAYER_TYPE.RECORDED.value} />
              <Tab label={VIDEO_PLAYER_TYPE.CUSTOM.display} value={VIDEO_PLAYER_TYPE.CUSTOM.value} />
              <Tab label={VIDEO_PLAYER_TYPE.VIDEO_BANK.display} value={VIDEO_PLAYER_TYPE.VIDEO_BANK.value} />
            </TabList>
            <TabPanel value={VIDEO_PLAYER_TYPE.LIVE.value}>
              <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
                <Grid container>
                  {isNonEmptyArray(jwpVideosResponse)
                    ? jwpVideosResponse?.map(videoDetails => {
                      return (
                        <Grid key={videoDetails?.id} item xs={4} border={'solid 1px lightgrey'}>
                          <ListItem key={videoDetails?.id} alignItems='flex-start'>
                            <Grid container spacing={5}>
                              <Grid item xs={6}>
                                <Image
                                  style={{ borderRadius: '10px' }}
                                  width={240}
                                  height={120}
                                  src={videoDetails?.image || REPUBLIC_LOGO_PATH}
                                  alt='thumbnail'
                                />
                              </Grid>
                              <Grid item xs={4}>
                                <Typography fontWeight={700} style={setTypographyLineLimit()}>
                                  {videoDetails?.name}
                                </Typography>
                              </Grid>
                              <Grid item xs={2}>
                                <Checkbox
                                  edge='end'
                                  checked={
                                    multiple
                                      ? pickedVideos?.findIndex(eachVideo => eachVideo?.id === videoDetails?.id) !==
                                      -1
                                      : videoDetails?.id === pickedVideo?.id
                                  }
                                  onChange={() => {
                                    handleOnChange(videoDetails)
                                  }}
                                />
                              </Grid>
                            </Grid>
                          </ListItem>
                        </Grid>
                      )
                    })
                    : !loading && (
                      <Box
                        width={'100%'}
                        height={'100%'}
                        display={'flex'}
                        alignItems={'center'}
                        justifyContent={'center'}
                      >
                        <Typography variant='h4'>Sorry, we couldn't find any results</Typography>
                      </Box>
                    )}
                </Grid>
              </List>
            </TabPanel>
            <TabPanel value={VIDEO_PLAYER_TYPE.RECORDED.value}>
              <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
                <Grid container>
                  {isNonEmptyArray(jwpVideosResponse)
                    ? jwpVideosResponse?.map(videoDetails => {
                      return (
                        <Grid key={videoDetails.id} item xs={4} border={'solid 1px lightgrey'}>
                          <ListItem key={videoDetails.id} alignItems='flex-start'>
                            <Grid container spacing={5}>
                              <Grid item xs={6}>
                                <Image
                                  style={{ borderRadius: '10px' }}
                                  width={240}
                                  height={120}
                                  src={videoDetails?.image || REPUBLIC_LOGO_PATH}
                                  alt='thumbnail'
                                />
                              </Grid>
                              <Grid item xs={4}>
                                <Typography fontWeight={700} style={setTypographyLineLimit()}>
                                  {videoDetails?.name}
                                </Typography>
                              </Grid>
                              <Grid item xs={2}>
                                <Checkbox
                                  edge='end'
                                  checked={
                                    multiple
                                      ? pickedVideos?.findIndex(eachVideo => eachVideo?.id === videoDetails?.id) !==
                                      -1
                                      : videoDetails?.id === pickedVideo?.id
                                  }
                                  onChange={() => {
                                    handleOnChange(videoDetails)
                                  }}
                                />
                              </Grid>
                            </Grid>
                          </ListItem>
                        </Grid>
                      )
                    })
                    : !loading && (
                      <Box
                        width={'100%'}
                        height={'100%'}
                        display={'flex'}
                        alignItems={'center'}
                        justifyContent={'center'}
                      >
                        <Typography variant='h4'>Sorry, we couldn't find any results</Typography>
                      </Box>
                    )}
                </Grid>
              </List>
            </TabPanel>
            <TabPanel value={VIDEO_PLAYER_TYPE.CUSTOM.value}>
              <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
                <Grid container spacing={5}>
                  <Grid item xs={6}>
                    <Grid container spacing={5}>
                      <Grid item xs={12}>
                        <RTextField
                          name='videoUrl'
                          label='Video URL'
                          control={control}
                          errors={errors}
                          rules={{ required: 'Video URL is required' }}
                          onValueChange={(event) => {
                            setPickedVideo(prev => ({ ...prev, source_url: event?.target?.value }))
                          }}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <RSelectField
                          name={'type'}
                          label={'Link Source Type'}
                          control={control}
                          rules={{ required: 'Link Source is required' }}
                          error={errors?.['type']}
                          errorMessage={'Link Source is required'}
                          options={Object.values(LINK_SOURCE_TYPE)?.map((eachType) => ({
                            value: eachType?.value,
                            label: eachType?.display
                          }))}
                          onValueChange={(event) => {
                            setPickedVideo(prev => ({ ...prev, type: event?.target?.value }))
                          }}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <RSelectField
                          name={'playerType'}
                          label={'Player Type'}
                          control={control}
                          rules={{ required: 'Player is required' }}
                          showRemoveOption={true}
                          error={errors?.['playerType']}
                          errorMessage={'Player is required'}
                          options={players?.data?.map((eachPlayer) => ({
                            value: eachPlayer?.playerId || eachPlayer?._id,
                            label: eachPlayer?.playerId || eachPlayer?._id
                          }))}
                          onValueChange={(event) => {
                            setPickedVideo(prev => ({ ...prev, playerId: event?.target?.value }))
                          }}
                        />
                      </Grid>
                    </Grid>
                  </Grid>
                  <Grid item xs={6}>
                    <VideoJS options={videoJsOptions(watch("videoUrl"), '')} />
                  </Grid>
                </Grid>
              </List>
            </TabPanel>
            <TabPanel value={VIDEO_PLAYER_TYPE.VIDEO_BANK.value}>
              <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
                <Grid container>
                  {isNonEmptyArray(jwpVideosResponse)
                    ? jwpVideosResponse?.map(video => {
                      return (
                        <Grid key={video._id} item xs={4} border={'solid 1px lightgrey'}>
                          <ListItem key={video._id} alignItems='flex-start'>
                            <Grid container spacing={5}>
                              <Grid item xs={6}>
                                <Image
                                  style={{ borderRadius: '5px' }}
                                  width={240}
                                  height={120}
                                  src={video?.thumbnail ? `${getRuntimeEnv('NEXT_PUBLIC_IMAGE_DOMAIN_URL')}${video?.thumbnail}` : REPUBLIC_LOGO_PATH}
                                  alt='thumbnail'
                                />
                              </Grid>
                              <Grid item xs={4}>
                                <Typography fontWeight={700} style={setTypographyLineLimit()}>
                                  {video?.title}
                                </Typography>
                              </Grid>
                              <Grid item xs={2}>
                                <Checkbox
                                  edge='end'
                                  checked={
                                    multiple
                                      ? pickedVideos?.findIndex(eachVideo => eachVideo?.id === video?.mediaId) !==
                                      -1
                                      : video?.mediaId === pickedVideo?.id
                                  }
                                  disabled={video?.status !== 'READY'}
                                  onChange={() => {
                                    handleOnChange({
                                      duration: video?.duration,
                                      id: video?.mediaId                                      ,
                                      name: video?.title,
                                      source_url:  `${IMAGEKIT_BASE_URL}${video?.hlsPath}`,
                                      image: `${IMAGEKIT_BASE_URL}${video?.thumbnail}`,
                                      hosting_type: 'custom',
                                      type: 'CUSTOM'
                                    }, VIDEO_PLAYER_TYPE.VIDEO_BANK.value)
                                  }}
                                />
                              </Grid>
                            </Grid>
                          </ListItem>
                        </Grid>
                      )
                    })
                    : !loading && (
                      <Box
                        width={'100%'}
                        height={'100%'}
                        display={'flex'}
                        alignItems={'center'}
                        justifyContent={'center'}
                      >
                        <Typography variant='h4'>Sorry, we couldn't find any results</Typography>
                      </Box>
                    )}
                </Grid>
              </List>
            </TabPanel>
          </TabContext>
        </Grid>
        {
          selectedTab?.loadMore &&
          <Grid item xs={12} display={'flex'} justifyContent={'center'}>
            {/* Load more button */}
            <LoadingButton loading={loading} onClick={handleLoadMore} visibility={loading || loadMore} />
          </Grid>
        }

      </Grid>

      {isNonEmptyArray(jwpVideosResponse) && <Stack>{customFooter}</Stack>}

      <RepublicSpinner open={loading} />
    </>
  )
}
