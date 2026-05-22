import React, { useState } from 'react'
import {
  Box,
  Typography,
  Chip,
  Collapse,
  IconButton,
  Tooltip,
  Paper
} from '@mui/material'
import Icon from 'src/@core/components/icon'
import { getFormatedDate } from 'src/utils/Date'

// Separate component for expandable field to handle its own state
const ExpandableField = ({ label, value, valueType, level, renderValue, formatKeyName, JsonViewerComponent }) => {
  const [expanded, setExpanded] = useState(false)
  
  const isExpandable = valueType === 'object' || valueType === 'array'

  const isEmpty = 
    value === null || 
    value === undefined ||
    (valueType === 'array' && value.length === 0) ||
    (valueType === 'object' && Object.keys(value).length === 0)

  // Render array preview
  const renderArrayPreview = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) {
      return <Typography sx={{ color: 'text.disabled', fontStyle: 'italic', fontSize: '0.8rem' }}>Empty Array []</Typography>
    }

    const previewItems = arr.slice(0, 3)
    const remaining = arr.length - 3

    return (
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, alignItems: 'center' }}>
        {previewItems.map((item, idx) => {
          const itemType = typeof item === 'object' && item !== null ? 'object' : 'primitive'
          
          if (itemType === 'object') {
            const name = item.name || item.title || item._id || `Object ${idx + 1}`
            const displayName = String(name).length > 15 ? `${String(name).substring(0, 15)}...` : String(name)

            return (
              <Chip key={idx} label={displayName} size="small" variant="outlined" color="primary" sx={{ fontSize: '0.7rem', height: 22 }} />
            )
          }

          const displayVal = String(item).length > 15 ? `${String(item).substring(0, 15)}...` : String(item)

          return <Chip key={idx} label={displayVal} size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 22 }} />
        })}
        {remaining > 0 && <Chip label={`+${remaining} more`} size="small" color="secondary" sx={{ fontSize: '0.7rem', height: 22 }} />}
      </Box>
    )
  }

  // Render object preview
  const renderObjectPreview = (obj) => {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return null
    const keys = Object.keys(obj)
    if (keys.length === 0) return <Typography sx={{ color: 'text.disabled', fontStyle: 'italic', fontSize: '0.8rem' }}>Empty Object {}</Typography>

    const keyFields = ['name', 'title', 'widgetType', 'template', 'status', '_id']
    const foundFields = keyFields.filter(field => obj[field] !== undefined)

    if (foundFields.length > 0) {
      return (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, alignItems: 'center' }}>
          {foundFields.slice(0, 3).map(field => (
            <Box key={field} sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.7rem' }}>
                {formatKeyName(field)}:
              </Typography>
              {renderValue(obj[field], field)}
            </Box>
          ))}
          {keys.length > foundFields.length && (
            <Chip label={`${keys.length - foundFields.length}+`} size="small" variant="outlined" sx={{ fontSize: '0.65rem', height: 18 }} />
          )}
        </Box>
      )
    }

    return <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>{keys.length} {keys.length === 1 ? 'field' : 'fields'}</Typography>
  }

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 1,
          p: 0.75,
          borderRadius: 0.5,
          bgcolor: isEmpty ? 'transparent' : 'grey.50',
          '&:hover': { bgcolor: isEmpty ? 'grey.50' : 'grey.100' },
          flexWrap: 'wrap'
        }}
      >
        <Typography sx={{ fontWeight: 600, color: 'primary.dark', minWidth: 80, maxWidth: 150, fontSize: '0.8rem', flexShrink: 0, wordBreak: 'break-word' }}>
          {formatKeyName(label)}
        </Typography>

        <Box sx={{ flex: 1, minWidth: 0, maxWidth: '100%' }}>
          {isExpandable ? (
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer', flexWrap: 'wrap' }} onClick={() => setExpanded(!expanded)}>
                {valueType === 'array' && renderArrayPreview(value)}
                {valueType === 'object' && renderObjectPreview(value)}
                <Icon icon={expanded ? 'mdi:chevron-down' : 'mdi:chevron-right'} fontSize={16} sx={{ flexShrink: 0 }} />
              </Box>
              <Collapse in={expanded}>
                <Box sx={{ mt: 1 }}>
                  <JsonViewerComponent data={value} title="" defaultExpanded={false} showCopyButton={false} level={level + 1} maxHeight={200} />
                </Box>
              </Collapse>
            </Box>
          ) : (
            renderValue(value, label)
          )}
        </Box>
      </Box>
    </Box>
  )
}

// Separate component for array items
const ArrayItem = ({ item, idx, getValueType, renderValue, JsonViewerComponent }) => {
  const [expanded, setExpanded] = useState(false)
  const itemType = getValueType(item)
  
  // Helper to render a simple preview value
  const renderPreviewValue = (val) => {
    if (val === null || val === undefined) return '-'
    if (typeof val === 'object') return '{...}'
    const str = String(val)

    return str.length > 20 ? `${str.substring(0, 20)}...` : str
  }
  
  if (itemType === 'object' || itemType === 'array') {
    return (
      <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 1,
            py: 0.5,
            bgcolor: 'grey.50',
            cursor: 'pointer'
          }}
          onClick={() => setExpanded(!expanded)}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 600 }}>
              [{idx}]
            </Typography>
            {itemType === 'object' && (
              <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                {Object.keys(item).slice(0, 2).map(key => (
                  <Chip key={key} label={renderPreviewValue(item[key])} size="small" variant="outlined" sx={{ fontSize: '0.65rem', height: 18 }} />
                ))}
              </Box>
            )}
            {itemType === 'array' && (
              <Chip label={`${item.length} items`} size="small" color="info" sx={{ fontSize: '0.65rem', height: 18 }} />
            )}
          </Box>
          <Icon icon={expanded ? 'mdi:chevron-up' : 'mdi:chevron-down'} fontSize={18} />
        </Box>
        <Collapse in={expanded}>
          <Box sx={{ p: 1 }}>
            <JsonViewerComponent data={item} title="" defaultExpanded={false} showCopyButton={false} level={1} maxHeight={250} />
          </Box>
        </Collapse>
      </Box>
    )
  }
  
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 0.75, bgcolor: 'grey.50', borderRadius: 0.5 }}>
      <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 600, minWidth: 30 }}>
        [{idx}]
      </Typography>
      {renderValue(item)}
    </Box>
  )
}

const JsonViewer = ({ 
  data, 
  title = '', 
  defaultExpanded = true,
  showCopyButton = true,
  level = 0,
  maxHeight = 400
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded)
  const [copied, setCopied] = useState(false)

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(JSON.stringify(text, null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Check if value is a valid date string
  const isDateString = (value) => {
    if (typeof value !== 'string') return false
    const dateRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/

    return dateRegex.test(value)
  }

  // Check if value is a MongoDB ObjectId
  const isObjectId = (value) => {
    if (typeof value !== 'string') return false

    return /^[a-f\d]{24}$/i.test(value)
  }

  // Check if value is a hex color
  const isHexColor = (value) => {
    if (typeof value !== 'string') return false

    return /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(value)
  }

  // Get value type with additional checks
  const getValueType = (value) => {
    if (value === null) return 'null'
    if (value === undefined) return 'undefined'
    if (Array.isArray(value)) return 'array'
    if (isDateString(value)) return 'date'
    if (isObjectId(value)) return 'objectId'
    if (isHexColor(value)) return 'color'

    return typeof value
  }

  // Format key name for display
  const formatKeyName = (key) => {
    return key
      .replace(/_/g, ' ')
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim()
  }

  // Render a single value with appropriate styling
  const renderValue = (value, key = '') => {
    const type = getValueType(value)

    switch (type) {
      case 'null':
      case 'undefined':
        return <Typography component="span" sx={{ color: 'text.disabled', fontStyle: 'italic', fontSize: '0.8rem' }}>{type === 'null' ? 'null' : 'undefined'}</Typography>

      case 'boolean':
        return <Chip label={value ? 'true' : 'false'} size="small" color={value ? 'success' : 'error'} sx={{ height: 20, fontSize: '0.7rem' }} />

      case 'number':
        return <Typography component="span" sx={{ color: 'primary.main', fontFamily: 'monospace', fontSize: '0.8rem', fontWeight: 600 }}>{value}</Typography>

      case 'date':
        return (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Icon icon="mdi:calendar" fontSize={14} style={{ color: '#9c27b0' }} />
            <Typography component="span" sx={{ color: '#9c27b0', fontSize: '0.8rem' }}>{getFormatedDate(value)}</Typography>
          </Box>
        )

      case 'objectId':
        return (
          <Tooltip title="MongoDB ObjectId">
            <Typography component="span" sx={{ fontFamily: 'monospace', bgcolor: 'grey.100', px: 0.75, py: 0.25, borderRadius: 0.5, fontSize: '0.7rem', color: 'text.secondary', cursor: 'pointer', wordBreak: 'break-all' }}>{value}</Typography>
          </Tooltip>
        )

      case 'color':
        return (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Box sx={{ width: 16, height: 16, backgroundColor: value, borderRadius: 0.5, border: '1px solid #ccc', flexShrink: 0 }} />
            <Typography component="span" sx={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'text.secondary' }}>{value}</Typography>
          </Box>
        )

      case 'string':
        if (value.startsWith('http://') || value.startsWith('https://')) {
          return (
            <Typography component="a" href={value} target="_blank" rel="noopener noreferrer" sx={{ color: 'primary.main', textDecoration: 'none', fontSize: '0.8rem', wordBreak: 'break-all', '&:hover': { textDecoration: 'underline' } }}>
              {value.length > 50 ? `${value.substring(0, 50)}...` : value}
            </Typography>
          )
        }
        
        if (value.trim() === '') {
          return <Typography component="span" sx={{ color: 'text.disabled', fontStyle: 'italic', fontSize: '0.8rem' }}>(empty)</Typography>
        }

        const displayValue = value.length > 100 ? `${value.substring(0, 100)}...` : value

        return <Typography component="span" sx={{ color: 'text.primary', fontSize: '0.8rem', wordBreak: 'break-word' }}>{displayValue}</Typography>

      case 'object':
      case 'array':
        // For objects/arrays in renderValue, show a compact representation
        if (Array.isArray(value)) {
          return <Chip label={`${value.length} items`} size="small" color="info" sx={{ fontSize: '0.7rem', height: 20 }} />
        }

        return <Chip label={`${Object.keys(value).length} fields`} size="small" color="primary" sx={{ fontSize: '0.7rem', height: 20 }} />

      default:
        return <Typography component="span" sx={{ color: 'text.primary', fontSize: '0.8rem' }}>{String(value)}</Typography>
    }
  }

  // Main render
  if (!data || typeof data !== 'object') {
    return <Paper sx={{ p: 1.5, maxWidth: '100%', overflow: 'hidden' }}>{renderValue(data)}</Paper>
  }

  const isArray = Array.isArray(data)
  const count = isArray ? data.length : Object.keys(data).length

  return (
    <Paper
      sx={{
        borderRadius: 1,
        overflow: 'hidden',
        border: '1px solid',
        borderColor: level > 0 ? 'divider' : 'primary.light',
        bgcolor: level > 0 ? 'grey.50' : 'background.paper',
        maxWidth: '100%',
        width: '100%'
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 1.5,
          py: level > 0 ? 0.75 : 1,
          bgcolor: level > 0 ? 'grey.100' : 'primary.main',
          color: level > 0 ? 'text.primary' : 'white',
          cursor: 'pointer',
          minHeight: 36
        }}
        onClick={() => setExpanded(!expanded)}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, minWidth: 0, flex: 1 }}>
          <Icon icon="mdi:code-json" fontSize={level > 0 ? 16 : 18} />
          <Typography variant={level > 0 ? 'caption' : 'subtitle2'} sx={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {title || (isArray ? 'Array' : 'Object')}
          </Typography>
          <Chip
            label={`${count} ${isArray ? 'items' : 'fields'}`}
            size="small"
            sx={{
              bgcolor: level > 0 ? 'grey.200' : 'rgba(255,255,255,0.2)',
              color: level > 0 ? 'text.primary' : 'white',
              height: 18,
              fontSize: '0.65rem',
              flexShrink: 0
            }}
          />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>
          {showCopyButton && level === 0 && (
            <Tooltip title={copied ? 'Copied!' : 'Copy JSON'}>
              <IconButton size="small" onClick={(e) => { e.stopPropagation(); copyToClipboard(data) }} sx={{ color: 'inherit', p: 0.25 }}>
                <Icon icon={copied ? 'mdi:check' : 'mdi:content-copy'} fontSize={16} />
              </IconButton>
            </Tooltip>
          )}
          <Icon icon={expanded ? 'mdi:chevron-up' : 'mdi:chevron-down'} fontSize={level > 0 ? 18 : 20} />
        </Box>
      </Box>

      {/* Content */}
      <Collapse in={expanded}>
        <Box 
          sx={{ 
            p: level > 0 ? 1 : 1.5, 
            maxHeight: level === 0 ? maxHeight : 300, 
            overflow: 'auto',
            '&::-webkit-scrollbar': { width: 6, height: 6 },
            '&::-webkit-scrollbar-track': { bgcolor: 'grey.100' },
            '&::-webkit-scrollbar-thumb': { bgcolor: 'grey.300', borderRadius: 3 }
          }}
        >
          {isArray ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {data.map((item, idx) => (
                <ArrayItem key={idx} item={item} idx={idx} getValueType={getValueType} renderValue={renderValue} JsonViewerComponent={JsonViewer} />
              ))}
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              {Object.entries(data).map(([key, value]) => (
                <ExpandableField
                  key={key}
                  label={key}
                  value={value}
                  valueType={getValueType(value)}
                  level={level}
                  renderValue={renderValue}
                  formatKeyName={formatKeyName}
                  JsonViewerComponent={JsonViewer}
                />
              ))}
            </Box>
          )}
        </Box>
      </Collapse>
    </Paper>
  )
}

export default JsonViewer
