import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Switch from '@mui/material/Switch'
import FormControlLabel from '@mui/material/FormControlLabel'
import InputAdornment from '@mui/material/InputAdornment'
import toast from 'react-hot-toast'
import moment from 'moment'
import { auth_axios } from 'src/services/config/apiConfig'

const BASE_URL = getRuntimeEnv('NEXT_PUBLIC_API_BASE_URL') || 'https://dev-en-cmsapi.republicworld.com/api/'

const DAILY_FEED_BASE = getRuntimeEnv('NEXT_PUBLIC_API_BASE_URL')
  ? `${getRuntimeEnv('NEXT_PUBLIC_API_BASE_URL')}daily-feed`
  : 'https://dev-en-cmsapi.republicworld.com/api/daily-feed'

function generateSlugPreview(title) {
  if (!title) return ''
  let processed = title.replace(/(\s)'/g, '$1-').replace(/([^'])'/g, '$1-')
  
return processed
    .toLowerCase()
    .replace(/[*+~.()'"!:@]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

const EditDailyFeedItem = () => {
  const router = useRouter()
  const { id } = router.query

  const [formData, setFormData] = useState({
    title: '',
    link: '',
    description: '',
    content: '',
    contentText: '',
    imageUrl: '',
    pubDate: '',
    categoryId: '',
    channelId: '',
    status: 'ACTIVE',
    publish: true
  })

  const [categories, setCategories] = useState([])
  const [channels, setChannels] = useState([])

  useEffect(() => {
    // Load data from sessionStorage
    const storedData = sessionStorage.getItem('dailyFeedEditItem')
    if (storedData) {
      try {
        const row = JSON.parse(storedData)
        setFormData({
          title: row.headline || '',
          link: row.link || '',
          description: row.rawDescription || '',
          content: row.rawContent || '',
          contentText: row.rawContentText || '',
          imageUrl: row.rawImageUrl || '',
          pubDate: row.dates ? moment(row.dates).toISOString() : new Date().toISOString(),
          categoryId: '', // will set after categories load
          channelId: '', // will set after channels load
          status: 'ACTIVE',
          publish: true
        })
      } catch (err) {
        console.error('Error parsing stored feed item', err)
      }
    } else {
      // If no data, maybe redirect back
      toast.error('No item data found. Please select an item from the list.')
      router.push('/daily-feed')
    }

    const fetchCategoriesAndChannels = async () => {
      try {
        const catRes = await auth_axios.get(`${BASE_URL}/category`)
        let fetchedCats = []
        if (catRes.data?.data?.data) fetchedCats = catRes.data.data.data
        else if (Array.isArray(catRes.data)) fetchedCats = catRes.data
        else if (catRes.data?.data) fetchedCats = catRes.data.data

        setCategories(fetchedCats)
        if (fetchedCats.length > 0) {
          setFormData(prev => ({ ...prev, categoryId: fetchedCats[0]._id }))
        }
      } catch (e) {
        console.error('Category fetch error', e)
      }

      try {
        const chanRes = await auth_axios.get(`${DAILY_FEED_BASE}/channels?page=1&pageSize=10`)
        let fetchedChans = []
        if (chanRes.data?.data?.data && Array.isArray(chanRes.data.data.data)) fetchedChans = chanRes.data.data.data
        else if (chanRes.data?.data?.channels) fetchedChans = chanRes.data.data.channels
        else if (chanRes.data?.channels) fetchedChans = chanRes.data.channels
        else if (Array.isArray(chanRes.data)) fetchedChans = chanRes.data
        else if (Array.isArray(chanRes.data?.data)) fetchedChans = chanRes.data.data

        setChannels(fetchedChans)
        if (fetchedChans.length > 0) {
          setFormData(prev => ({ ...prev, channelId: fetchedChans[0]._id }))
        }
      } catch (e) {
        console.error('Channels fetch error', e)
      }
    }

    fetchCategoriesAndChannels()
  }, [router])

  const handleFormChange = e => {
    const { name, value, checked, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleStatusChange = e => {
    const isActive = e.target.checked
    setFormData(prev => ({
      ...prev,
      status: isActive ? 'ACTIVE' : 'INACTIVE',
      publish: isActive
    }))
  }

  const handleSave = async () => {
    try {
      const payload = {
        lang: 'E',
        items: [
          {
            title: formData.title,
            link: formData.link,
            description: formData.description,
            content: formData.content,
            contentText: formData.contentText,
            imageUrl: formData.imageUrl,
            pubDate: formData.pubDate,
            categoryId: formData.categoryId,
            channelId: formData.channelId,
            status: formData.status,
            publish: formData.publish,
            type: 'daily-feed'
          }
        ]
      }

      await auth_axios.post(DAILY_FEED_BASE, payload)
      toast.success('Successfully published to Daily Feed!')
      router.push('/daily-feed')
    } catch (e) {
      console.error('Save error:', e)
      toast.error('Failed to publish. ' + (e.response?.data?.message || e.message))
    }
  }

  return (
    <Box sx={{ p: 4 }}>
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Typography variant='h5' color='primary'>
              Publish Daily Feed Item (ID: {id})
            </Typography>
            <Button variant='outlined' color='secondary' onClick={() => router.push('/daily-feed')}>
              Back to List
            </Button>
          </Box>

          <Box component='form' sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <TextField
              label='Title (Headline)'
              name='title'
              value={formData.title}
              onChange={handleFormChange}
              fullWidth
            />

            <TextField
              label='Slug (Auto-generated)'
              name='slug'
              value={generateSlugPreview(formData.title)}
              InputProps={{ readOnly: true }}
              disabled
              fullWidth
            />

            <TextField
              label='Description'
              name='description'
              value={formData.description}
              onChange={handleFormChange}
              multiline
              rows={2}
              fullWidth
            />

            <TextField
              label='Content'
              name='content'
              value={formData.content}
              onChange={handleFormChange}
              multiline
              rows={4}
              fullWidth
            />

            <TextField
              label='Link (Source URL)'
              name='link'
              value={formData.link}
              onChange={handleFormChange}
              fullWidth
            />

            <TextField
              label='Image URL'
              name='imageUrl'
              value={formData.imageUrl}
              onChange={handleFormChange}
              fullWidth
              InputProps={{
                startAdornment: formData.imageUrl ? (
                  <InputAdornment position='start'>
                    <Box
                      component='img'
                      src={formData.imageUrl}
                      alt='Thumbnail'
                      sx={{
                        width: 45,
                        height: 45,
                        objectFit: 'cover',
                        borderRadius: 1,
                        mr: 1
                      }}
                    />
                  </InputAdornment>
                ) : null
              }}
            />

            <Box sx={{ display: 'flex', gap: 3 }}>
              <TextField
                select
                label='Category'
                name='categoryId'
                value={formData.categoryId}
                onChange={handleFormChange}
                fullWidth
              >
                {categories.length === 0 && <MenuItem value=''>No Categories Found</MenuItem>}
                {categories.map(cat => (
                  <MenuItem key={cat._id || cat.id} value={cat._id || cat.id}>
                    {cat.name || cat.title || cat._id}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                label='Channel'
                name='channelId'
                value={formData.channelId}
                onChange={handleFormChange}
                fullWidth
              >
                {channels.length === 0 && <MenuItem value=''>No Channels Found</MenuItem>}
                {channels.map(chan => (
                  <MenuItem key={chan._id || chan.id} value={chan._id || chan.id}>
                    {chan.name || chan.title || chan._id}
                  </MenuItem>
                ))}
              </TextField>
            </Box>

            <FormControlLabel
              control={<Switch checked={formData.status === 'ACTIVE'} onChange={handleStatusChange} color='primary' />}
              label={
                formData.status === 'ACTIVE' ? 'Status: ACTIVE (Publish: true)' : 'Status: INACTIVE (Publish: false)'
              }
            />

            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <Button onClick={() => router.push('/daily-feed')} color='secondary' variant='outlined'>
                Cancel
              </Button>
              <Button onClick={handleSave} variant='contained' color='primary'>
                Publish
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}

export default EditDailyFeedItem
