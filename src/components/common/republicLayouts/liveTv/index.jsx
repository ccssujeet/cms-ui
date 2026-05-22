import { Card, CardActions, CardContent, CardHeader, Grid, Typography } from '@mui/material'
import React, { useState } from 'react'
import CommonButton from 'src/components/common/button/button'
import { MAIN_STREAMS_COUNT, getLiveTvButtonStyle, imageStyle, videoDescriptionStyle } from './constants'
import { REPUBLIC_LOGO_PATH } from 'src/utils/Constants'
import { setTypographyLineLimit } from 'src/utils'
import Link from 'next/link'

const LiveTv = props => {
  const { liveTvData } = props
  const [selectedButton, setSelectedButton] = useState(0)

  const handleButtonClick = index => {
    setSelectedButton(index)
  }

  const xsWidth = MAIN_STREAMS_COUNT > 0 ? 12 / MAIN_STREAMS_COUNT : 3

  return liveTvData ? (
    <Grid container>
      <Grid item xs={12}>
        <Grid container spacing={2} justifyContent='center'>
          <Grid item xs={12}>
            <Typography variant='h6' color='red'>
              {liveTvData?.liveTVInfo?.[selectedButton]?.videoTitle}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <img
              src={liveTvData?.liveTVInfo?.[selectedButton]?.image ?? REPUBLIC_LOGO_PATH}
              alt='Image'
              style={imageStyle}
            />
          </Grid>
          <Grid item xs={12}>
            <Grid container spacing={3}>
              {liveTvData?.liveTVInfo
                ?.filter((_, mainStreamIndex) => mainStreamIndex < MAIN_STREAMS_COUNT)
                ?.map((item, mainStreamIndex) => {
                  return (
                    <Grid key={mainStreamIndex} item xs={xsWidth}>
                      <CommonButton
                        key={mainStreamIndex}
                        onClick={() => handleButtonClick(mainStreamIndex)}
                        style={getLiveTvButtonStyle(selectedButton === mainStreamIndex)}
                      >
                        {item?.videoTitle}
                      </CommonButton>
                    </Grid>
                  )
                })}
            </Grid>
          </Grid>
          {liveTvData?.widgetType?.multiple ? (
            <Grid item xs={12}>
              <Grid container gap={3} sx={{ flexWrap: 'nowrap', overflow: 'auto' }}>
                {liveTvData?.liveTVInfo
                  ?.filter((_, streamIndex) => streamIndex >= MAIN_STREAMS_COUNT)
                  ?.map((eachItem, streamIndex) => {
                    return (
                      <Grid
                        key={streamIndex}
                        item
                        xs={xsWidth}
                        sx={{ minWidth: '24%', cursor: 'pointer' }}
                        onClick={() => {
                          handleButtonClick(MAIN_STREAMS_COUNT + streamIndex)
                        }}
                      >
                        <Card
                          sx={{
                            height: '100%',
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            backgroundColor: MAIN_STREAMS_COUNT + streamIndex === selectedButton ? '#ffc6c6' : '#FFE4E4'
                          }}
                        >
                          <CardHeader title={eachItem?.videoTitle} titleTypographyProps={{ color: '#D10014' }} />
                          <CardContent>
                            <Typography
                              variant='subtitle1'
                              color='black'
                              style={{ ...{ fontWeight: 600, fontSize: 16 }, ...setTypographyLineLimit(3) }}
                            >
                              {eachItem?.videoDescription}
                            </Typography>
                          </CardContent>
                          <CardActions>
                            {eachItem?.videoUrl ? (
                              <Link href={eachItem?.videoUrl} style={{ textDecoration: 'none' }} target='_blank'>
                                <Typography variant='subtitle2' color='red' style={setTypographyLineLimit(1)}>
                                  {'View linked story'}
                                </Typography>
                              </Link>
                            ) : (
                              <Typography variant='subtitle2' color='red' style={setTypographyLineLimit(1)}>
                                {'No story linked'}
                              </Typography>
                            )}
                          </CardActions>
                        </Card>
                      </Grid>
                    )
                  })}
              </Grid>
            </Grid>
          ) : (
            <Grid item xs={12}>
              <Typography color='red' style={videoDescriptionStyle}>
                {liveTvData?.liveTVInfo?.[selectedButton]?.videoDescription}
              </Typography>
            </Grid>
          )}
        </Grid>
      </Grid>
    </Grid>
  ) : null
}

export default LiveTv
