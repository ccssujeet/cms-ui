import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Grid,
  MenuItem,
  Paper,
  Select,
  Snackbar,
  Typography,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import RTextField from '../common/input/RTextField'
import { REDIS_COMMAND, CDN_PURGE_API } from 'src/services/http/EndPoints'
import { postApiCall } from 'src/services/http/HttpClient'
import JsonViewer from 'src/components/common/jsonViewer'

const CacheManager = () => {
  const defaultValues = {
    command: '',
    keys: '',
    urls: '',
  }

  const [jsonResponse, setJsonResponse] = useState(null)
  const [redisCommandSelect, setRedisCommandSelect] = useState('')
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
    watch,
  } = useForm({ defaultValues, mode: 'onChange' })

  const generateRequestBody = formData => {
    const args = formData?.keys?.split(' ')
    
return { ...formData, args }
  }

  const handleSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity })
  }

  const performRedisOperation = async formData => {
    const requestBody = generateRequestBody(formData)

    const responseHandler = {
      onResponseSuccess(response) {
        setJsonResponse(JSON.stringify(response, null, 2))
        handleSnackbar('Redis command executed successfully', 'success')
      },
      onResponseFailed(error) {
        setJsonResponse(JSON.stringify(error, null, 2))
        handleSnackbar('Redis command failed', 'error')
      },
      onResponseError(error) {
        setJsonResponse(JSON.stringify(error, null, 2))
        handleSnackbar('Something went wrong while executing Redis command', 'error')
      },
    }

    postApiCall(REDIS_COMMAND, requestBody, responseHandler)
  }

  const handleRedisSelect = value => {
    setRedisCommandSelect(value)
    if (value === 'flushall') {
      setValue('command', 'flushall')
      handleSubmit(data => {
        performRedisOperation({ ...data, command: 'flushall', keys: '' })
      })()
    } else if (value === 'del') {
      setValue('command', 'del')
    }
  }

  const purgeCDN = urls => {
    const body = { urls }

    const responseHandler = {
      onResponseSuccess(response) {
        setJsonResponse(JSON.stringify(response, null, 2))
        handleSnackbar('CDN cache purged successfully', 'success')
      },
      onResponseFailed(error) {
        setJsonResponse(JSON.stringify(error, null, 2))
        handleSnackbar('CDN purge failed', 'error')
      },
      onResponseError(error) {
        setJsonResponse(JSON.stringify(error, null, 2))
        handleSnackbar('Something went wrong during CDN purge', 'error')
      },
    }

    postApiCall(CDN_PURGE_API, body, responseHandler)
  }

  const renderResponse = () => {
    if (!jsonResponse) return null

    let parsed
    try {
      parsed = JSON.parse(jsonResponse)
    } catch (e) {
      return (
        <Alert severity="error" sx={{ mt: 4 }}>
          Unable to parse response.
        </Alert>
      )
    }

    const isSuccess = parsed?.status === true

    return (
      <Box sx={{ mt: 4 }}>
        <JsonViewer 
          data={parsed} 
          title={isSuccess ? '✅ Operation Successful' : '⚠️ Operation Failed'}
          defaultExpanded={true}
        />
      </Box>
    )
  }

  return (
    <Card>
      <CardHeader title="Cache Management Dashboard" />
      <CardContent>
        {/* Redis Commands */}
        <Accordion defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">Redis Command Manager</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <form>
              <Grid container spacing={5} alignItems="center">
                <Grid item xs={3}>
                  <RTextField
                    name="command"
                    label="Command"
                    control={control}
                    errors={errors}
                    rules={{ required: 'Command is required' }}
                  />
                </Grid>
                <Grid item xs={4}>
                  <RTextField name="keys" label="Keys" control={control} errors={errors} />
                </Grid>
                <Grid item xs={2}>
                  <Button
                    fullWidth
                    variant="contained"
                    color="secondary"
                    style={{ height: '100%', padding: '15px' }}
                    onClick={() => handleSubmit(performRedisOperation)()}
                  >
                    Submit
                  </Button>
                </Grid>
                <Grid item xs={3}>
                  <Select
                    value={redisCommandSelect}
                    onChange={e => handleRedisSelect(e.target.value)}
                    displayEmpty
                    fullWidth
                  >
                    <MenuItem value="" disabled>
                      Quick Cmd
                    </MenuItem>
                    <MenuItem value="flushall">Flush All</MenuItem>
                    <MenuItem value="del">DEL</MenuItem>
                  </Select>
                </Grid>
              </Grid>
            </form>
          </AccordionDetails>
        </Accordion>

        {/* CDN Purge */}
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">CDN Purge Manager</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <form>
              <Grid container spacing={5}>
                <Grid item xs={9}>
                  <RTextField
                    name="urls"
                    label="Cache Tags (space separated)"
                    control={control}
                    errors={errors}
                  />
                </Grid>
                <Grid item xs={3}>
                  <Button
                    fullWidth
                    variant="contained"
                    color="secondary"
                    style={{ height: '100%' }}
                    onClick={() => {
                      const rawUrls = watch('urls')
                      const urls = rawUrls?.split(' ').filter(Boolean)
                      if (urls.length > 0) purgeCDN(urls)
                    }}
                  >
                    Purge URLs
                  </Button>
                </Grid>
              </Grid>

              <Grid container spacing={2} sx={{ mt: 2 }}>
                {['homepage', 'authors', 'latest-news', 'topics', 'anchors'].map(page => (
                  <Grid item key={page}>
                    <Button
                      variant="outlined"
                      color="info"
                      onClick={() => {
                        const url = `${page}`
                        setValue('urls', url)
                        purgeCDN([url])
                      }}
                    >
                      Purge {page}
                    </Button>
                  </Grid>
                ))}
              </Grid>
            </form>
          </AccordionDetails>
        </Accordion>

        {/* Response Output */}
        {renderResponse()}

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            severity={snackbar.severity}
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            sx={{ width: '100%' }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </CardContent>
    </Card>
  )
}

export default CacheManager
