import RepublicSpinner from 'src/components/common/spinner'
import usePageManagerDetailsPage from './usePageManagerDetailsPage'

const PageManagerDetailsPage = () => {
  // ** Custom hooks
  const { loading, PageTemplate } = usePageManagerDetailsPage()

  return (
    <>
      <PageTemplate />
      <RepublicSpinner open={loading} />
    </>
  )
}

export default PageManagerDetailsPage
