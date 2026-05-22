module.exports = {
  subCategoryApiData: async function (result) {
    let totalPage = null
    let categories = []
    let error = {}
    let errorStatus = 0

    if (await result.status) {
      if ((await result.data.status) === 200) {
        categories = await result.data.data.data
        if (categories.totalRecords) {
          totalPage = parseInt(categories.totalRecords) / 10
          totalPage = Math.ceil(totalPage)
        } else {
          totalPage = 0
        }
        categories = categories.data ?? []
      }
    } else {
      error = result.error
      errorStatus = 1
    }

    return {
      categories,
      totalPage,
      error,
      errorStatus
    }
  }
}
