import { LANGUAGE } from 'src/utils/Constants'

export const PAGE_LIST = {
  HOME_PAGE: {
    slug: 'homepage'
  },
  TRENDING: {
    slug: 'trending'
  },
  LIVE_TV: {
    slug: 'live-tv'
  },
  GLOBAL_PINNING: {
    slug: 'global-pinning'
  }
}

export const PAGE_SECTIONS = {
  [LANGUAGE.ENGLISH.value]: {
    [PAGE_LIST.HOME_PAGE.slug]: {
      liveTv: 'live_tv',
      bigStory: 'big_stories_right_now',
      latestNews: 'latest_news',
      poll: 'arnab_poll',
      liveBlog: 'live_blog',
      bigBreaking: 'big_breaking_section'
    }
  },
  [LANGUAGE.HINDI.value]: {
    [PAGE_LIST.HOME_PAGE.slug]: {
      liveTv: 'livetv',
      aajKaAgenda: 'aajKaAgenda',
      bigBreaking: 'big_breaking_section'
    }
  }
}

export const HOME_PAGE_INFO = {
  slug: 'homepage',
  uuid: '649b169491f66870cec69497'
}