import { permissionsList } from 'src/helper/constant'
import { PATH } from 'src/router/Path'
import { MODULE } from 'src/translations/constants'
import { USER_ROLE } from 'src/utils/Constants'

const navigation = (module, user) => {

  return new Map([
    [PATH.HOME, {
      path: PATH.HOME,
      title: 'Home',
      action: 'read',
      auth: false,
      icon: 'mdi:home-outline',
      visibility: true
    }],

    [PATH.USER_LIST, {
      path: PATH.USER_LIST,
      subject: permissionsList.ACCOUNTS_AND_ACCESS_MANAGER.key,
      title: module?.[MODULE.userManagement]?.title,
      icon: 'flat-color-icons:manager',
      action: 'read',
      visibility: true
    }],

    [PATH.WRITING_STORY, {
      path: PATH.WRITING_STORY,
      subject: permissionsList.WRITING_STORY.key,
      action: 'read',
      visibility: false
    }],

    [PATH.ASSIGN_STORY, {
      path: PATH.ASSIGN_STORY,
      subject: permissionsList.ASSIGN_STORY.key,
      action: 'read',
      visibility: false
    }],


    [PATH.AGENCY_STORY_LIST, {
      path: PATH.AGENCY_STORY_LIST,
      subject: permissionsList.AGENCY_STORY.key,
      title: module?.[MODULE.agencyStory]?.title,
      action: 'read',
      icon: 'vscode-icons:folder-type-story-opened',
      visibility: true
    }],

    [PATH.WRITER_DASHBOARD, {
      path: PATH.WRITER_DASHBOARD,
      subject: permissionsList.WRITERS_DASHBOARD.key,
      title: module?.[MODULE.dashboard]?.[MODULE.writer]?.title,
      action: 'read',
      icon: 'mdi:monitor-dashboard',
      visibility: true
    }],

    [PATH.EDITOR_DASHBOARD, {
      path: PATH.EDITOR_DASHBOARD,
      subject: permissionsList.EDITOR_DASHBOARD.key,
      title: module?.[MODULE.dashboard]?.[MODULE.editor]?.title,
      action: 'read',
      icon: 'mdi:view-dashboard-edit',
      visibility: true
    }],

    [PATH.DEBATE, {
      path: PATH.DEBATE,
      subject: permissionsList.DEBATES.key,
      title: module?.[MODULE.debate]?.title,
      action: 'read',
      icon: 'healthicons:group-discussion-meetingx3',
      visibility: true
    }],

    [PATH.CATEGORY_LIST, {
      path: PATH.CATEGORY_LIST,
      subject: permissionsList.CATEGORY_MANAGER.key,
      title: module?.[MODULE.categoryManagement]?.title,
      icon: 'material-symbols:category',
      action: 'read',
      visibility: true
    }],

    [PATH.POLL_LIST, {
      path: PATH.POLL_LIST,
      subject: permissionsList.POLL_MANAGER.key,
      title: module?.[MODULE.pollManagement]?.title,
      action: 'read',
      icon: 'mdi:human-male-board-poll',
      visibility: true
    }],

    [PATH.QUICK_LIST, {
      path: PATH.QUICK_LIST,
      subject: permissionsList.QUICKS.key,
      title: module?.[MODULE.quicks]?.title,
      action: 'read',
      icon: 'solar:video-frame-play-vertical-outline',
      visibility: true
    }],

    [PATH.DAILY_FEED_LIST, {
      path: PATH.DAILY_FEED_LIST,
      subject: permissionsList.DAILY_FEED.key,
      title: "Daily Feed",
      action: 'read',
      icon: 'mdi:rss-box',
      visibility: true
    }],

    [PATH.BREAKING_NEWS_LIST, {
      path: PATH.BREAKING_NEWS_LIST,
      subject: permissionsList.BREAKING_NEWS.key,
      title: module?.[MODULE.newsManagement]?.[MODULE.breakingNews]?.title,
      action: 'read',
      icon: 'emojione-monotone:newspaper',
      visibility: true
    }],

    [PATH.GLOBAL_BREAKING_NEWS_LIST, {
      path: PATH.GLOBAL_BREAKING_NEWS_LIST,
      subject: permissionsList.GLOBAL_BREAKING_NEWS.key,
      title: module?.[MODULE.newsManagement]?.[MODULE.globalBreakingNews]?.title,
      action: 'read',
      icon: 'emojione-monotone:newspaper',
      visibility: true
    }],

    [PATH.PAGE_MANAGER_LIST, {
      path: PATH.PAGE_MANAGER_LIST,
      subject: permissionsList.PAGE_MANAGER.key,
      title: module?.[MODULE.pageManager]?.title,
      action: 'read',
      icon: 'fluent-mdl2:page-header-edit',
      visibility: true
    }],

    [PATH.PLAYLIST_LIST, {
      path: PATH.PLAYLIST_LIST,
      subject: permissionsList.PLAYLIST_MANAGER.key,
      title: module?.[MODULE.playlistManager]?.title,
      action: 'read',
      icon: 'dashicons:playlist-video',
      visibility: true
    }],

    [PATH.IMAGE_BANK_LIST, {
      path: PATH.IMAGE_BANK_LIST,
      subject: permissionsList.IMAGE_BANK_MANAGER.key,
      title: module?.[MODULE.imageBank]?.title,
      action: 'read',
      icon: 'flat-color-icons:edit-image',
      visibility: true
    }],

    [PATH.VIDEO_BANK_LIST, {
      path: PATH.VIDEO_BANK_LIST,
      subject: permissionsList.VIDEO_BANK_MANAGER.key,
      title: module?.[MODULE.videoBank]?.title,
      action: 'read',
      icon: 'vscode-icons:file-type-video',
      visibility: true
    }],

    [PATH.FILE_BANK_LIST, {
      path: PATH.FILE_BANK_LIST,
      subject: permissionsList.FILE_BANK_LIST.key,
      title: module?.[MODULE.fileBankManager]?.title,
      action: 'read',
      icon: 'vscode-icons:default-file',
      visibility: true
    }],

    [PATH.DISCLAIMER_LIST, {
      path: PATH.DISCLAIMER_LIST,
      subject: permissionsList.DISCLAIMER_MANAGER.key,
      title: module?.[MODULE.disclaimerManager]?.title,
      action: 'read',
      icon: 'flat-color-icons:disclaimer',
      visibility: true
    }],

    [PATH.COMPANY_DOCUMENT, {
      path: PATH.COMPANY_DOCUMENT,
      subject: permissionsList.COMPANY_DOCUMENT.key,
      title: "Company Document",
      action: 'read',
      icon: 'carbon:document',
      visibility: false
    }],

    [PATH.REPORTS, {
      title: module?.[MODULE.report]?.title,
      action: 'read',
      icon: 'mdi:report-line-stacked',
      children: [
        {
          path: PATH.ARTICLE_REPORT,
          subject: permissionsList.ARTICLES_REPORT.key,
          title: module?.[MODULE.report]?.[MODULE.articlesReport].title,
          icon: 'fluent-mdl2:articles',
          action: 'read',
          visibility: true
        }
      ],
      visibility: true
    }],

    [PATH.LABEL_SET, {
      path: PATH.LABEL_SET,
      title: module?.[MODULE.stickerAndPrefix]?.title,
      icon: 'solar:sticker-smile-square-bold',
      action: 'read',
      children: [
        {
          path: PATH.PREFIX_LIST,
          subject: permissionsList.PREFIX.key,
          title: module?.[MODULE.stickerAndPrefix]?.[MODULE.prefix]?.title,
          icon: 'mdi-server-plus',
          action: 'read',
          visibility: true
        },
        {
          path: PATH.STICKER_LIST,
          subject: permissionsList.STICKER.key,
          title: module?.[MODULE.stickerAndPrefix]?.[MODULE.sticker]?.title,
          icon: 'mdi-server',
          action: 'read',
          visibility: true
        }
      ],
      visibility: true
    }],

    [PATH.TAG_PERSONALITY_LIST, {
      path: PATH.TAG_PERSONALITY_LIST,
      subject: permissionsList.TAG_MANAGER.key,
      title: module?.[MODULE.tagAndPersonality]?.title,
      action: 'read',
      icon: 'mdi:account-tag',
      visibility: true
    }],

    [PATH.NOTIFICATION_LIST, {
      path: PATH.NOTIFICATION_LIST,
      subject: permissionsList.NOTIFICATION.key,
      title: module?.[MODULE.notification]?.title,
      action: 'read',
      icon: 'iconamoon:notification-duotone',
      visibility: true
    }],

    [PATH.STATIC_PAGE_LIST, {
      path: PATH.STATIC_PAGE_LIST,
      subject: permissionsList.STATIC_PAGES.key,
      title: module?.[MODULE.staticPages]?.title,
      action: 'read',
      icon: 'fxemoji:pages',
      visibility: true
    }],

    [PATH.MENU_LIST, {
      path: PATH.MENU_LIST,
      subject: permissionsList.MENU_MANAGER.key,
      title: module?.[MODULE.menuManager]?.title,
      action: 'read',
      icon: 'pepicons-pop:menu',
      visibility: true
    }],

    [PATH.SPONSOR_LIST, {
      path: PATH.SPONSOR_LIST,
      subject: permissionsList.SPONSOR_MANAGER.key,
      title: module?.[MODULE.sponsorManager]?.title,
      action: 'read',
      icon: 'carbon:user-sponsor',
      visibility: true
    }],

    [PATH.STORY_HISTORY_LOGS, {
      path: PATH.STORY_HISTORY_LOGS,
      subject: permissionsList.STORY_HISTORY_LOGS.key,
      title: module?.[MODULE.storyLogs]?.title,
      action: 'read',
      icon: 'vscode-icons:folder-type-log-opened',
      visibility: true
    }],

    [PATH.DOMAIN_PAGE_LIST, {
      path: PATH.DOMAIN_PAGE_LIST,
      subject: permissionsList.DOMAIN.key,
      title: module?.[MODULE.domain]?.title,
      action: 'read',
      icon: 'gridicons:domains',
      visibility: true
    }],

    [PATH.TEMPLATE_LIST, {
      path: PATH.TEMPLATE_LIST,
      subject: permissionsList.TEMPLATE.key,
      title: module?.[MODULE.template]?.title,
      action: 'read',
      icon: 'icon-park-solid:page-template',
      visibility: true
    }],

    [PATH.CACHE_MANAGER, {
      path: PATH.CACHE_MANAGER,
      subject: permissionsList.CACHE_MANAGER.key,
      title: module?.[MODULE.cacheManager]?.title,
      action: 'read',
      icon: 'arcticons:cache-cleaner',
      visibility: true
    }],

    [PATH.OPERATION_LOG, {
      path: PATH.OPERATION_LOG,
      subject: permissionsList.OPERATION_LOG.key,
      title: "Operation Log",
      action: 'read',
      icon: 'arcticons:one-hand-operation',
      visibility: true
    }],
    [PATH.USER_PROFILE, {
      path: PATH.USER_PROFILE,
      subject: permissionsList.USER_PROFILE.key,
      title: "Profile",
      action: 'read',
      icon: 'iconamoon:profile-circle-fill',
      visibility: false
    }],
    [PATH.USER_PROFILE_REQUEST, {
      path: PATH.USER_PROFILE_REQUEST,
      subject: permissionsList.USER_PROFILE_REQUEST.key,
      title: "Profile Update Request",
      action: 'read',
      icon: 'clarity:administrator-solid',
      visibility: true
    }],
    [PATH.PLAYER_MANAGER, {
      path: PATH.PLAYER_MANAGER,
      subject: permissionsList.PLAYER_MANAGER.key,
      title: "Player Manager",
      action: 'read',
      icon: 'carbon:data-player',
      visibility: true
    }],
    [PATH.ADS_FILE, {
      path: PATH.ADS_FILE,
      subject: permissionsList.ADS_FILE.key,
      title: "Ads File",
      action: 'read',
      icon: 'mdi:ads',
      visibility: true
    }],
    [PATH.HELP_CENTER, {
      path: PATH.HELP_CENTER,
      subject: permissionsList.HELP_CENTER.key,
      title: "Help Center",
      action: 'read',
      icon: 'fluent-mdl2:qand-a',
      visibility: true
    }],
    [PATH.ERROR_LOGS, {
      path: PATH.ERROR_LOGS,
      subject: permissionsList.ERROR_LOGS.key,
      title: "Error Logs",
      action: 'read',
      icon: 'bx:bxs-error',
      visibility: true
    }],
    [PATH.CAREER, {
      path: PATH.CAREER,
      subject: permissionsList.CAREER.key,
      title: "Career Manager",
      icon: 'uit:bag',
      action: 'read',
      visibility: user?.accessType !== USER_ROLE.ADMIN.key
    }],

    [PATH.CAREER_DEPARTMENT, {
      path: PATH.CAREER_DEPARTMENT,
      subject: permissionsList.CAREER.key,
      title: "Department Manager",
      icon: 'mdi-server',
      action: 'read',
      visibility: user?.accessType !== USER_ROLE.HR.key && user?.accessType !== USER_ROLE.ADMIN.key
    }],

    [PATH.CAREER_LOGS, {
      path: PATH.CAREER_LOGS,
      subject: permissionsList.CAREER.key,
      title: "HR Career Logs",
      icon: 'mdi:file-document-outline',
      action: 'read',
      visibility: user?.accessType !== USER_ROLE.HR.key && user?.accessType !== USER_ROLE.ADMIN.key
    }],

    [PATH.REDIRECT_URL_MANAGER, {
      path: PATH.REDIRECT_URL_MANAGER,
      subject: permissionsList.REDIRECT_URL_MANAGER.key,
      title: "Redirect URL Manager",
      action: 'read',
      icon: 'bi:arrow-repeat',
      visibility: true
    }],

    [PATH.SYNC_PERMISSIONS, {
      path: PATH.SYNC_PERMISSIONS,
      subject: permissionsList.SYNC_PERMISSIONS.key,
      title: "Sync Permissions",
      action: 'read',
      icon: 'mdi:sync',
      visibility: true
    }]
  ])
}

export default navigation
