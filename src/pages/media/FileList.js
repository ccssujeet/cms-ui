import React, { useState, useEffect } from 'react'
import { Box, Grid, Pagination } from '@mui/material'
import Card from '@mui/material/Card'
import FileLibraryCard from './FileLibraryCard'
import { imageList } from 'src/services/api/media'

const pageSize = 2 // Number of cards per page

const CardListWithPagination = () => {
  const [images, setImages] = useState([])
  const [totalRows, setTotalRows] = useState(0)

  const [page, setPage] = useState(1)
  const paginationModel = {}

  const filter = {}

  useEffect(() => {
    paginationModel.page = page - 1
    paginationModel.pageSize = pageSize

    getImages()
  }, [page])

  const getImages = async () => {

    const response = await imageList({ paginationModel, filter }, err => {
    })
    if (response.data.data) {
      setImages(response.data.data)
      setTotalRows(response.data.totalData)
    } else {
      setImages([])
      setTotalRows([])
    }
  }

  const handlePageChange = (event, newPage) => {
    setPage(newPage)
  }

  return (
    <Box p={2}>
      <Grid container spacing={2}>
        {images.map(image => (
          <Grid key={image.id} item xs={12} sm={6} md={4} lg={3}>
            <FileLibraryCard image={image} />
          </Grid>
        ))}
      </Grid>
      <Box mt={2} display='flex' justifyContent='center'>
        <Pagination count={Math.ceil(totalRows / pageSize)} page={page} onChange={handlePageChange} />
      </Box>
    </Box>
  )
}

export default CardListWithPagination
