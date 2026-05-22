import BreakingNewsWidget from 'src/components/breakingNewsWidget/listing'
import { BREAKING_NEWS_TYPE } from 'src/utils/Constants'

const BigBreakingNewsWidgetPage = () => {
  return <BreakingNewsWidget breakingNewsType={BREAKING_NEWS_TYPE.BIG_BREAKING_NEWS} />
}

export default BigBreakingNewsWidgetPage
