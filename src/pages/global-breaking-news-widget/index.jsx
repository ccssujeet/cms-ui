import BreakingNewsWidget from 'src/components/breakingNewsWidget/listing'
import { BREAKING_NEWS_TYPE } from 'src/utils/Constants'

const GlobalBreakingNewsWidgetPage = () => {
  return <BreakingNewsWidget breakingNewsType={BREAKING_NEWS_TYPE.GLOBAL_BREAKING_NEWS} />
}

export default GlobalBreakingNewsWidgetPage
