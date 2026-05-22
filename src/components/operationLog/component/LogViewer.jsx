import {
  Card,
  CardContent,
  Chip,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Box,
  Divider,
  Collapse,
  IconButton,
  Tooltip
} from '@mui/material'
import React, { useState } from 'react'
import { getFormatedDate } from 'src/utils/Date'
import Icon from 'src/@core/components/icon'
import JsonViewer from 'src/components/common/jsonViewer'

const LogViewer = ({ logInfo, moduleName }) => {

  // Story Info - Display at the top when available
  const storyInfo = logInfo?.storyInfo || (logInfo?.document?.storyInfo)
  
  // Check if this is an admin/user module log
  const isAdminLog = moduleName === 'admin' || moduleName === 'user'
  
  // Check if this is a page manager module log - normalize the module name (remove spaces, hyphens, underscores)
  const isPageManagerLog = (() => {
    const moduleLower = (moduleName || '').toLowerCase().replace(/[-_\s]/g, '')

    return moduleLower === 'pagemanager'
  })()
  
  // Person Info (for admin/user logs) - Extract from original field ONLY for admin logs
  const personInfo = isAdminLog ? (logInfo?.original || logInfo?.document?.original) : null
  
  // Page Info (for page manager logs) - Extract from original field ONLY for page manager logs
  const pageInfo = isPageManagerLog ? (logInfo?.original || logInfo?.document?.original || logInfo?.pageInfo || logInfo?.document?.pageInfo) : null
  
  // Check if pageInfo has valid page manager data (has pageType, platform, or title)
  const hasPageManagerData = pageInfo && (pageInfo?.pageType || pageInfo?.platform || pageInfo?.title)
  
  const storyInfoFields = storyInfo ? [
    { name: 'Story ID', value: storyInfo?.story_id, key: 'story_id' },
    { name: 'Slug', value: storyInfo?.slug, key: 'slug' },
    { name: 'Title', value: storyInfo?.title, key: 'title', fullWidth: true },
    { name: 'Status', value: storyInfo?.status, key: 'status' },
    { name: 'Category', value: storyInfo?.category_name, key: 'category_name' },
    { name: 'Subcategory', value: storyInfo?.subcategory_name, key: 'subcategory_name' },
    { name: 'Story Type', value: storyInfo?.story_type, key: 'story_type' },
    { name: 'Content Type', value: storyInfo?.content_type, key: 'content_type' },
    { name: 'News Type', value: storyInfo?.news_type, key: 'news_type' },
    { name: 'Author', value: storyInfo?.author_name, key: 'author_name' },
    { name: 'Created By', value: storyInfo?.createdBy_name, key: 'createdBy_name' },
    { name: 'Updated By', value: storyInfo?.updatedBy_name, key: 'updatedBy_name' },
    { name: 'Published By', value: storyInfo?.publish_by_name, key: 'publish_by_name' },
    { name: 'Published At', value: storyInfo?.published_at ? getFormatedDate(storyInfo.published_at) : '-', key: 'published_at' },
    { name: 'Edited By', value: storyInfo?.edited_by_name, key: 'edited_by_name' },
    { name: 'Assigned To', value: storyInfo?.assigned_to_name, key: 'assigned_to_name' },
    { name: 'Created At', value: storyInfo?.created_at ? getFormatedDate(storyInfo.created_at) : '-', key: 'created_at' },
    { name: 'Updated At', value: storyInfo?.updated_at ? getFormatedDate(storyInfo.updated_at) : '-', key: 'updated_at' },
    { name: 'Category URL', value: storyInfo?.category_url, key: 'category_url', fullWidth: true, isLink: true },
    { name: 'Complete Slug', value: storyInfo?.complete_slug, key: 'complete_slug', fullWidth: true }
  ] : []
  
  // Person Info Fields (for admin/user logs)
  const personInfoFields = personInfo && isAdminLog ? [
    { name: 'User ID', value: personInfo?._id, key: '_id' },
    { name: 'First Name', value: personInfo?.firstName, key: 'firstName' },
    { name: 'Last Name', value: personInfo?.lastName, key: 'lastName' },
    { name: 'Email', value: personInfo?.email, key: 'email' },
    { name: 'Domain', value: personInfo?.domain, key: 'domain' },
    { name: 'Created By', value: personInfo?.createdBy_name, key: 'createdBy_name' },
    { name: 'Updated By', value: personInfo?.updatedBy_name, key: 'updatedBy_name' },
    { name: 'Created At', value: personInfo?.createdAt ? getFormatedDate(personInfo.createdAt) : '-', key: 'createdAt' },
    { name: 'Updated At', value: personInfo?.updatedAt ? getFormatedDate(personInfo.updatedAt) : '-', key: 'updatedAt' }
  ] : []
  
  // Page Info Fields (for page manager logs)
  const pageInfoFields = hasPageManagerData && isPageManagerLog ? [
    { name: 'Page ID', value: pageInfo?._id, key: '_id' },
    { name: 'Title', value: pageInfo?.title, key: 'title' },
    { name: 'Page Type', value: pageInfo?.pageType, key: 'pageType' },
    { name: 'Slug', value: pageInfo?.slug, key: 'slug' },
    { name: 'Status', value: pageInfo?.status, key: 'status' },
    { name: 'Platform', value: pageInfo?.platform, key: 'platform' },
    { name: 'Created By', value: pageInfo?.createdBy_name || pageInfo?.createdBy, key: 'createdBy' },
    { name: 'Updated By', value: pageInfo?.updatedBy_name || pageInfo?.updatedBy, key: 'updatedBy' },
    { name: 'Created At', value: pageInfo?.createdAt ? getFormatedDate(pageInfo.createdAt) : '-', key: 'createdAt' },
    { name: 'Updated At', value: pageInfo?.updatedAt ? getFormatedDate(pageInfo.updatedAt) : '-', key: 'updatedAt' }
  ] : []

  const logMetaData = [
    {
      name: 'Log ID',
      value: logInfo?._id
    },
    {
      name: 'Updated At',
      value: `${getFormatedDate(logInfo?.updatedAt)} / ${logInfo?.updatedBy?.firstName || ''} ${logInfo?.updatedBy?.lastName || ''}`
    }
  ]

  const markdownFields = ['content', 'description', 'body', 'text', 'html']
  const colorFields = ['color', 'font_color', 'background', 'bg_color', 'border_color']

  const isEmptyValue = (value) => {
    if (value === null || value === undefined) return true
    if (typeof value === 'string' && value.trim() === '') return true
    if (typeof value === 'object') {
      if (Array.isArray(value)) {
        return value.length === 0
      }

      return Object.keys(value).length === 0
    }

    return false
  }

  const isHexColor = (value) => {
    if (typeof value !== 'string') return false

    return /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(value)
  }

  // Convert snake_case or camelCase to readable text
  const formatKeyName = (key) => {
    // Keep original field name (show "category_id" as "Category Id")
    const formatted = key.replace(/_/g, ' ')
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())

    return formatted
  }

  // Check if key is an ID field
  const isIdField = (key) => {
    const idPatterns = [
      /_id$/i,
      /^id$/i,
      /Id$/,
      /publish_by/i,
      /assigned_to/i,
      /edited_by/i,
    ]

    return idPatterns.some(pattern => pattern.test(key))
  }

  const getFilteredEntries = (obj) => {
    if (!obj) return []

    return Object.entries(obj).filter(
      ([key, value]) => key !== '_id' && !isEmptyValue(value)
    )
  }

  const convertUrlsToLinks = (text) => {
    if (typeof text !== 'string') return text

    return text.replace(
      /(https?:\/\/[^\s]+)/g,
      '<a href="$1" target="_blank" rel="noopener noreferrer" style="color:#1976d2;text-decoration:none;">$1</a>'
    )
  }

  // Check if value contains HTML tags
  const containsHtml = (value) => {
    if (typeof value !== 'string') return false

    return /<[^>]+>/.test(value)
  }

  // Render HTML or plain text using dangerouslySetInnerHTML
  const renderHtmlContent = (value, fallbackText = '-') => {
    if (!value) return fallbackText
    if (typeof value !== 'string') return fallbackText
    if (value.trim() === '') return fallbackText
    
    const htmlContent = convertUrlsToLinks(value)

    return (
      <Box
        component="span"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
        sx={{ 
          '& p': { margin: '4px 0', display: 'inline' },
          '& strong': { fontWeight: 600 },
          '& br': { display: 'inline', content: '""', 'line-height': '1.5' },
          '& a': { color: 'primary.main', textDecoration: 'none' },
          '& a:hover': { textDecoration: 'underline' }
        }}
      />
    )
  }

  // Render array values with item count and formatted list
  const renderArrayValue = (value, label = 'item') => {
    if (!Array.isArray(value) || value.length === 0) {
      return <Typography variant="caption">-</Typography>
    }
    
    // Check if array contains complex objects
    const hasComplexObjects = value.some(item => typeof item === 'object' && item !== null)
    
    if (hasComplexObjects) {
      return (
        <JsonViewer 
          data={value} 
          title={`${value.length} ${value.length === 1 ? label : `${label}s`}`}
          defaultExpanded={false}
          showCopyButton={true}
          level={1}
          maxHeight={300}
        />
      )
    }
    
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
          {value.length} {value.length === 1 ? label : `${label}s`}
        </Typography>
        <Box component="ol" sx={{ m: 0, pl: 2, '& li': { fontSize: '0.8rem', mb: 0.25 } }}>
          {value.map((item, idx) => {
            // Handle array of objects with 'point' key (like ai_summary)
            const pointValue = item?.point || item?.text || item?.title || item
            const displayValue = typeof pointValue === 'string' ? pointValue : JSON.stringify(item)
            
            return (
              <li key={idx}>
                <Typography variant="caption" sx={{ wordBreak: 'break-word' }}>
                  {displayValue}
                </Typography>
              </li>
            )
          })}
        </Box>
      </Box>
    )
  }

  const renderValue = (key, value, parentObj) => {
    // Handle undefined, null, or empty values
    if (value === undefined || value === null) {
      return '-'
    }

    const strValue = String(value)

    if (strValue === 'undefined' || strValue === 'null' || strValue.trim() === '') {
      return '-'
    }

    const isMarkdown = markdownFields.some(field => key.toLowerCase().includes(field))

    // For ID fields, show in monospace box
    if (isIdField(key)) {
      return (
        <Typography
          variant="body2"
          sx={{
            fontFamily: 'monospace',
            bgcolor: 'grey.100',
            px: 1,
            py: 0.5,
            borderRadius: 1,
            fontSize: '0.75rem',
            display: 'inline-block'
          }}
        >
          {strValue}
        </Typography>
      )
    }

    if (isMarkdown && typeof value === 'string') {
      // Use dangerouslySetInnerHTML for HTML rendering
      const htmlContent = convertUrlsToLinks(value)

      return (
        <Box
          sx={{ 
            maxHeight: 300, 
            overflow: 'auto',
            '& p': { margin: '8px 0' },
            '& strong': { fontWeight: 600 },
            '& a': { color: 'primary.main', textDecoration: 'none' },
            '& a:hover': { textDecoration: 'underline' }
          }}
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      )
    }

    // Handle array values
    if (Array.isArray(value)) {
      return renderArrayValue(value)
    }

    if (typeof value === 'object' && value !== null) {
      return (
        <JsonViewer 
          data={value} 
          title={formatKeyName(key)}
          defaultExpanded={false}
          showCopyButton={true}
          level={1}
          maxHeight={300}
        />
      )
    }

    if (isHexColor(strValue)) {
      return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 20,
              height: 20,
              backgroundColor: value,
              borderRadius: 1,
              border: '1px solid #ccc'
            }}
          />
          <Typography>{value}</Typography>
        </Box>
      )
    }

    return (
      <span
        dangerouslySetInnerHTML={{ __html: convertUrlsToLinks(strValue) }}
      />
    )
  }

  // Check if we have enhancedDiff.summary for user-friendly display
  const hasEnhancedSummary = () => {
    return logInfo?.enhancedDiff?.summary && Array.isArray(logInfo.enhancedDiff.summary) && logInfo.enhancedDiff.summary.length > 0
  }

  // Fallback to diff if no enhanced summary
  const hasDiffEntries = () => {
    return getFilteredEntries(logInfo?.diff || {}).length > 0
  }

  if (!hasEnhancedSummary() && !hasDiffEntries()) return null

  return (
    <Card
      sx={{
        mb: 2,
        boxShadow: 'none',
        border: '1px solid #e0e0e0',
        borderRadius: 2,
        overflow: 'hidden'
      }}
    >
      <CardContent sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%', maxWidth: '100%', overflow: 'hidden' }}>

          {/* Story Info Section - Show when available */}
          {storyInfo && (
            <Box sx={{ width: '100%' }}>
              <Card sx={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)', border: '1px solid #e8e8e8', borderRadius: 2, overflow: 'hidden' }}>
                {/* Header with Title and Status */}
                <Box sx={{ p: 1.5, bgcolor: 'primary.main', color: 'white' }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5, wordBreak: 'break-word' }}>
                    {storyInfo?.title || 'Story Information'}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                    <Chip 
                      label={storyInfo?.status || '-'} 
                      size="small" 
                      sx={{ bgcolor: 'white', color: 'primary.main', fontWeight: 600, height: 22, fontSize: '0.7rem' }}
                    />
                    <Chip 
                      label={storyInfo?.stage || '-'} 
                      size="small" 
                      sx={{ bgcolor: 'secondary.main', color: 'white', fontWeight: 600, height: 22, fontSize: '0.7rem' }}
                    />
                    {storyInfo?.story_id && (
                      <Chip 
                        label={`ID: ${storyInfo.story_id}`} 
                        size="small" 
                        sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 500, height: 22, fontSize: '0.7rem' }}
                      />
                    )}
                  </Box>
                </Box>
                
                {/* Story Details Grid */}
                <Box sx={{ p: 1.5 }}>
                  <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                        Category:
                      </Typography>
                      <Chip label={storyInfo?.category_name || '-'} size="small" variant="outlined" color="primary" sx={{ height: 20, fontSize: '0.7rem' }} />
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                        Subcategory:
                      </Typography>
                      <Chip label={storyInfo?.subcategory_name || '-'} size="small" variant="outlined" sx={{ height: 20, fontSize: '0.7rem' }} />
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                        Author:
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 500 }}>
                        {storyInfo?.author_name || '-'}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Divider sx={{ my: 1 }} />
                  
                  {/* Details Table */}
                  <TableContainer sx={{ maxWidth: '100%', overflow: 'auto' }}>
                    <Table size="small">
                      <TableBody>
                        {storyInfoFields.filter(f => !['title', 'status', 'stage', 'story_id', 'category_name', 'subcategory_name', 'author_name'].includes(f.key)).map((field, idx) => (
                          <TableRow key={idx}>
                            <TableCell sx={{ fontWeight: 600, width: 120, py: 0.75, px: 1, bgcolor: 'grey.50', fontSize: '0.8rem' }}>
                              {field.name}
                            </TableCell>
                            <TableCell sx={{ py: 0.75, px: 1, maxWidth: 300, wordBreak: 'break-word' }}>
                              {field.isLink && field.value ? (
                                <a 
                                  href={field.value} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  style={{ color: '#1976d2', textDecoration: 'none', fontSize: '0.8rem', wordBreak: 'break-all' }}
                                >
                                  {field.value}
                                </a>
                              ) : field.value === true || field.value === false ? (
                                <Chip 
                                  label={field.value ? 'Yes' : 'No'} 
                                  size="small" 
                                  color={field.value ? 'success' : 'default'}
                                  variant="outlined"
                                  sx={{ height: 20, fontSize: '0.7rem' }}
                                />
                              ) : (
                                <Typography variant="caption" sx={{ wordBreak: 'break-all', color: 'text.secondary' }}>
                                  {field.value || '-'}
                                </Typography>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Card>
            </Box>
          )}

          {/* Person Info Section - Show for admin/user logs */}
          {personInfo && isAdminLog && (
            <Box sx={{ width: '100%' }}>
              <Card sx={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)', border: '1px solid #e8e8e8', borderRadius: 2, overflow: 'hidden' }}>
                {/* Header with Name */}
                <Box sx={{ p: 1.5, bgcolor: 'info.main', color: 'white' }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5, wordBreak: 'break-word' }}>
                    {`${personInfo?.firstName || ''} ${personInfo?.lastName || ''}`.trim() || 'User Information'}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                    {personInfo?._id && (
                      <Chip 
                        label={`ID: ${personInfo._id}`} 
                        size="small" 
                        sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 500, height: 22, fontSize: '0.7rem' }}
                      />
                    )}
                  </Box>
                </Box>
                
                {/* Person Details Grid */}
                <Box sx={{ p: 1.5 }}>
                  <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                        Email:
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 500 }}>
                        {personInfo?.email || '-'}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                        Domain:
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 500 }}>
                        {personInfo?.domain || '-'}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Divider sx={{ my: 1 }} />
                  
                  {/* Details Table */}
                  <TableContainer sx={{ maxWidth: '100%', overflow: 'auto' }}>
                    <Table size="small">
                      <TableBody>
                        {personInfoFields.filter(f => !['_id', 'firstName', 'lastName', 'email', 'domain'].includes(f.key)).map((field, idx) => (
                          <TableRow key={idx}>
                            <TableCell sx={{ fontWeight: 600, width: 120, py: 0.75, px: 1, bgcolor: 'grey.50', fontSize: '0.8rem' }}>
                              {field.name}
                            </TableCell>
                            <TableCell sx={{ py: 0.75, px: 1, maxWidth: 300, wordBreak: 'break-word' }}>
                              <Typography variant="caption" sx={{ wordBreak: 'break-all', color: 'text.secondary' }}>
                                {field.value || '-'}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Card>
            </Box>
          )}

          {/* Page Info Section - Show for page manager logs */}
          {pageInfo && isPageManagerLog && (
            <Box sx={{ width: '100%' }}>
              <Card sx={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)', border: '1px solid #e8e8e8', borderRadius: 2, overflow: 'hidden' }}>
                {/* Header with Page Name and Status */}
                <Box sx={{ p: 1.5, bgcolor: 'success.main', color: 'white' }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5, wordBreak: 'break-word' }}>
                    {pageInfo?.title || 'Page Information'}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                    <Chip 
                      label={pageInfo?.status ? 'Active' : 'Inactive'} 
                      size="small" 
                      sx={{ bgcolor: 'white', color: pageInfo?.status ? 'success.main' : 'error.main', fontWeight: 600, height: 22, fontSize: '0.7rem' }}
                    />
                    <Chip 
                      label={pageInfo?.pageType || '-'} 
                      size="small" 
                      sx={{ bgcolor: 'secondary.main', color: 'white', fontWeight: 600, height: 22, fontSize: '0.7rem' }}
                    />
                    {pageInfo?._id && (
                      <Chip 
                        label={`ID: ${pageInfo._id}`} 
                        size="small" 
                        sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 500, height: 22, fontSize: '0.7rem' }}
                      />
                    )}
                  </Box>
                </Box>
                
                {/* Page Details Grid */}
                <Box sx={{ p: 1.5 }}>
                  <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                        Slug:
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 500 }}>
                        {pageInfo?.slug || '-'}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                        Platform:
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 500 }}>
                        {pageInfo?.platform || '-'}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Divider sx={{ my: 1 }} />
                  
                  {/* Details Table */}
                  <TableContainer sx={{ maxWidth: '100%', overflow: 'auto' }}>
                    <Table size="small">
                      <TableBody>
                        {pageInfoFields.filter(f => !['_id', 'title', 'pageType', 'slug', 'status', 'platform'].includes(f.key)).map((field, idx) => (
                          <TableRow key={idx}>
                            <TableCell sx={{ fontWeight: 600, width: 120, py: 0.75, px: 1, bgcolor: 'grey.50', fontSize: '0.8rem' }}>
                              {field.name}
                            </TableCell>
                            <TableCell sx={{ py: 0.75, px: 1, maxWidth: 300, wordBreak: 'break-word' }}>
                              <Typography variant="caption" sx={{ wordBreak: 'break-all', color: 'text.secondary' }}>
                                {field.value || '-'}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Card>
            </Box>
          )}

          {/* Log Meta Data */}
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            {logMetaData.map((item, idx) => (
              <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                  {item.name}:
                </Typography>
                <Typography variant="caption">
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* Enhanced Diff Summary section - User-friendly format */}
          {hasEnhancedSummary() && (
            <Box sx={{ width: '100%' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                Changed Fields:
              </Typography>
              <Box sx={{ width: '100%', overflow: 'auto' }}>
                <TableContainer
                  component={Paper}
                  sx={{ boxShadow: 'none', border: '1px solid #f0f0f0', minWidth: 0 }}
                >
                  <Table size="small" sx={{ minWidth: 500 }}>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 700, width: 150, bgcolor: 'grey.100', fontSize: '0.8rem', py: 1 }}>
                          Section
                        </TableCell>
                        <TableCell sx={{ fontWeight: 700, bgcolor: 'grey.100', fontSize: '0.8rem', py: 1 }}>
                          Before
                        </TableCell>
                        <TableCell sx={{ fontWeight: 700, bgcolor: 'grey.100', fontSize: '0.8rem', py: 1 }}>
                          After
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {logInfo.enhancedDiff.summary.map((change, idx) => (
                        <TableRow key={idx}>
                          <TableCell sx={{ fontWeight: 600, fontSize: '0.8rem', py: 1 }}>
                            {change.field}
                          </TableCell>
                          <TableCell sx={{ bgcolor: 'error.lighter', verticalAlign: 'top', py: 1, maxWidth: 250 }}>
                            {Array.isArray(change.before) ? (
                              <JsonViewer 
                                data={change.before} 
                                title=""
                                defaultExpanded={false}
                                showCopyButton={false}
                                level={1}
                                maxHeight={200}
                              />
                            ) : typeof change.before === 'object' && change.before !== null ? (
                              <JsonViewer 
                                data={change.before} 
                                title=""
                                defaultExpanded={false}
                                showCopyButton={false}
                                level={1}
                                maxHeight={200}
                              />
                            ) : (
                              <Typography variant="caption" sx={{ color: 'error.dark', textDecoration: containsHtml(change.before) ? 'none' : 'line-through' }}>
                                {renderHtmlContent(change.before)}
                              </Typography>
                            )}
                          </TableCell>
                          <TableCell sx={{ bgcolor: 'success.lighter', verticalAlign: 'top', py: 1, maxWidth: 250 }}>
                            {Array.isArray(change.after) ? (
                              <JsonViewer 
                                data={change.after} 
                                title=""
                                defaultExpanded={false}
                                showCopyButton={false}
                                level={1}
                                maxHeight={200}
                              />
                            ) : typeof change.after === 'object' && change.after !== null ? (
                              <JsonViewer 
                                data={change.after} 
                                title=""
                                defaultExpanded={false}
                                showCopyButton={false}
                                level={1}
                                maxHeight={200}
                              />
                            ) : (
                              <Typography variant="caption" sx={{ color: 'success.dark' }}>
                                {renderHtmlContent(change.after)}
                              </Typography>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            </Box>
          )}

          {/* Fallback: Changed Log section using diff */}
          {!hasEnhancedSummary() && hasDiffEntries() && (
            <Box sx={{ width: '100%' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                Changed Log:
              </Typography>
              <Box sx={{ width: '100%', overflow: 'auto' }}>
                <TableContainer
                  component={Paper}
                  sx={{ boxShadow: 'none', border: '1px solid #f0f0f0', minWidth: 0 }}
                >
                  <Table size="small">
                    <TableBody>
                      {getFilteredEntries(logInfo.diff).map(([key, value], idx) => (
                        <TableRow key={idx}>
                          <TableCell sx={{ fontWeight: 700, width: 150, fontSize: '0.8rem', py: 1 }}>
                            {formatKeyName(key)}
                          </TableCell>
                          <TableCell sx={{ py: 1, maxWidth: 400 }}>
                            {renderValue(key, value, logInfo.diff)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            </Box>
          )}

        </Box>
      </CardContent>
    </Card>
  )
}

export default LogViewer
