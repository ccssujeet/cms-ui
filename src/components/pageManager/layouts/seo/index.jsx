import Icon from 'src/@core/components/icon'
import { Grid, Stack, Chip, Typography, Card, CardContent } from '@mui/material'
import lodash from 'lodash'
import { isNonEmptyObject } from 'src/utils'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'

const SEO = props => {
  const { metaInfo } = props

  const commonEntitiesTranslation = useTranslation(MODULE.commonEntities)

  return isNonEmptyObject(metaInfo) ? (
    <Grid container spacing={5}>
      {Object.entries(metaInfo)
        ?.filter(eachItem => eachItem?.[0] !== '_id')
        ?.map(eachItem => {
          const [label, value] = eachItem

          return (
            <>
              <Grid item xs={1.5} fontWeight={700}>
                {lodash.startCase(label)}:
              </Grid>
              <Grid item xs={10.5} fontSize={18}>
                <Stack direction='row' spacing={3}>
                  {label === 'meta_keywords'
                    ? value?.split(',').map((eachItem, index) => {
                        return <Chip key={index} label={eachItem} variant='outlined' />
                      })
                    : value}
                </Stack>
              </Grid>
            </>
          )
        })}
    </Grid>
  ) : (
    <Stack direction={'row'} alignItems={'center'} justifyContent={'center'} gap={2}>
      <Icon icon='ei:exclamation' />
      <Typography fontSize={15} variant='subtitle2'>
        {commonEntitiesTranslation?.seo?.message?.dataNotFound}
      </Typography>
    </Stack>
  )
}

export default SEO
