import { useEffect, useState } from 'react'
import { GET_ADS_FILE, GET_STATIC_PAGES } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { Stack, Typography } from '@mui/material'
import useDebounce from 'src/utils/UseDebounce'
import { useRouter } from 'next/router'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import Link from 'next/link'
import { getFormatedDate } from 'src/utils/Date'
import { PATH } from 'src/router/Path'

const useAdsFileListing = () => {
    const router = useRouter()

    // ** States
    const [searchValue, setSearchValue] = useState('')
    const [response, setResponse] = useState()
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

    // ** Custom hooks
    const debouncedSearch = useDebounce(searchValue, 1000)
    const translation = useTranslation(MODULE.adsFile)
    const listingTranslation = translation?.listing

    // ** Variables
    const columns = [
        {
            flex: 1,
            field: 'name',
            headerName: listingTranslation?.tableColumn?.name,
            renderCell: ({ row }) => {
                return <Link href="#" target='_blank'
                    style={{ textDecoration: 'none', display: 'flex', justifyContent: 'center', flexDirection: 'row', gap: 5 }}>
                    <Icon icon={'lets-icons:view-alt-light'} />
                    <Typography>{row?.name}</Typography>
                </Link >
            }
        },
        {
            flex: 0.5,
            field: 'createdAt',
            headerName: listingTranslation?.tableColumn?.createdAt,
            renderCell: ({ row }) => {
                return (
                    <Typography>{getFormatedDate(row?.createdAt)}</Typography>
                )
            }
        },
        {
            flex: 0.3,
            field: 'Actions',
            type: 'actions',
            headerName: listingTranslation?.tableColumn?.action,
            getActions: params => [
                <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
                    <Icon
                        onClick={() => {
                            router.push(`${PATH.ADS_FILE}/${params.row._id}`)
                        }}
                        cursor={'pointer'}
                        icon={'line-md:edit-twotone'}
                        fontSize={25}
                        padding={10}
                    />
                </Stack>
            ]
        }
    ]

    const createHandler = () => {
        router.push(`${PATH.CREATE_ADS_FILE}`)
    }

    const handleSearch = value => {
        setSearchValue(value)
    }

    const getListing = () => {
        const responseHandler = {
            onResponseSuccess(response) {
                setResponse(response.data)
            }
        }

        getApiCall(GET_ADS_FILE(searchValue, paginationModel.page, paginationModel.pageSize), responseHandler)
    }

    useEffect(() => {
        getListing()
    }, [paginationModel, debouncedSearch])

    return {
        columns,
        response,

        paginationModel,
        setPaginationModel,

        searchValue,
        setSearchValue,

        createHandler,

        handleSearch,

        translation
    }
}

export default useAdsFileListing
