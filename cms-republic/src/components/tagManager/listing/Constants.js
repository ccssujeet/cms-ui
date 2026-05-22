import CustomChip from '../../../@core/components/mui/chip'
import Typography from '@mui/material/Typography'
import { getFormatedDate } from 'src/utils/Date'

export const columnsDefault = tableColumTranslation => {
  return [
    {
      flex: 0.2,
      minWidth: 230,
      field: 'name',
      headerName: tableColumTranslation?.title,
      renderCell: ({ row }) => {
        return <>{row.name}</>
      }
    },
    {
      flex: 0.2,
      minWidth: 230,
      field: 'createdAt',
      headerName: tableColumTranslation?.createdAt,
      dataType: 'date',
      renderCell: ({ row }) => {
        return <>{getFormatedDate(row.createdAt)}</>
      }
    },
    {
      flex: 0.2,
      minWidth: 200,
      field: 'Updated on',
      headerName: tableColumTranslation?.updatedAt,
      dataType: 'date',
      renderCell: ({ row }) => {
        return <>{getFormatedDate(row.updatedAt)}</>
      }
    },
    {
      flex: 0.2,
      minWidth: 150,
      field: 'type',
      headerName: tableColumTranslation?.type,
      renderCell: ({ row }) => {
        return (
          <Typography noWrap variant='body2'>
            {row.type}
          </Typography>
        )
      }
    },
    {
      flex: 0.2,
      minWidth: 100,
      field: 'isActive',
      headerName: tableColumTranslation?.status,
      renderCell: ({ row }) => {
        return (
          <>
            <CustomChip
              size='medium'
              skin='light'
              color={row.isActive ? 'success' : 'error'}
              label={row.isActive ? 'Yes' : 'No'}
              sx={{ '& .MuiChip-label': { textTransform: 'capitalize' } }}
            />
          </>
        )
      }
    }
  ]
}

export const TAG_PERSONALITY_TYPE = {
  tag: {
    key: 'tag',
    value: 'Tag',
    display: 'Tag'
  },
  personality: {
    key: 'personality',
    value: 'Personality',
    display: 'Personality'
  }
}
