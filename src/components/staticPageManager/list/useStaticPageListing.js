import { useEffect, useState } from 'react'
import { GET_STATIC_PAGES } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { Stack, Typography } from '@mui/material'
import useDebounce from 'src/utils/UseDebounce'
import { getTextFromHtml } from 'src/utils'
import { useRouter } from 'next/router'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import Link from 'next/link'
import { getFormatedDate } from 'src/utils/Date'
import { PATH } from 'src/router/Path'

const useStaticPageListing = () => {
    const router = useRouter()

    // ** States
    const [searchValue, setSearchValue] = useState('')
    const [staticPageResponse, setStaticPageResponse] = useState()
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

    // ** Custom hooks
    const debouncedSearch = useDebounce(searchValue, 1000)
    const staticPageTranslation = useTranslation(MODULE.staticPages)
    const listingTranslation = staticPageTranslation?.listing

    // ** Variables
    const columns = [
        {
            flex: 1,
            field: 'title',
            headerName: listingTranslation?.tableColumn?.title,
            renderCell: ({ row }) => {
                return <Link href={row?.staticPageFullURL} target='_blank'
                    style={{ textDecoration: 'none', display: 'flex', justifyContent: 'center', flexDirection: 'row', gap: 5 }}>
                    <Icon icon={'lets-icons:view-alt-light'} />
                    <Typography>{row?.title}</Typography>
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
            field: 'enable',
            headerName: listingTranslation?.tableColumn?.enable,
            renderCell: params => {
                if (params.value) {
                    return <Icon icon='flat-color-icons:ok' fontSize={25} />
                }

                return <Icon icon='ph:x-circle-fill' color={'red'} fontSize={25} />
            }
        },
        {
            flex: 0.3,
            field: '_id',
            type: 'actions',
            headerName: listingTranslation?.tableColumn?.action,
            getActions: params => [
                <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
                    <Icon
                        onClick={() => {
                            router.push(`${PATH.UPDATE_STATIC_PAGE}/${params.row._id}`)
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

    const createStaticPageHandler = () => {
        router.push(`${PATH.CREATE_STATIC_PAGE}`)
    }

    const handleSearch = value => {
        setSearchValue(value)
    }

    const getStaticPages = () => {
        const responseHandler = {
            onResponseSuccess(response) {
                setStaticPageResponse(response.data)
            }
        }

        getApiCall(GET_STATIC_PAGES(searchValue, paginationModel.page, paginationModel.pageSize), responseHandler)
    }

    useEffect(() => {
        getStaticPages()
    }, [paginationModel, debouncedSearch])

    return {
        columns,
        staticPageResponse,

        paginationModel,
        setPaginationModel,

        searchValue,
        setSearchValue,

        createStaticPageHandler,

        handleSearch,

        staticPageTranslation
    }
}

export default useStaticPageListing
