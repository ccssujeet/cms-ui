import BreakingNewsWidget from 'src/components/breakingNewsWidget/listing'
import { BREAKING_NEWS_TYPE } from 'src/utils/Constants'

const BreakingNewsWidgetPage = () => {
  return <BreakingNewsWidget breakingNewsType={BREAKING_NEWS_TYPE.BREAKING_NEWS} />
}

export default BreakingNewsWidgetPage
