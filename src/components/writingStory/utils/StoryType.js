export class StoryType {
  static TEXT = new StoryType('TEXT', 'Text')
  static VIDEO = new StoryType('VIDEO', 'Video')
  static GALLERY = new StoryType('GALLERY', 'Gallery')
  static DEEP_FOCUS = new StoryType('DEEP_FOCUS', 'Deep Focus')
  static LIVE_BLOG = new StoryType('LIVE_BLOG', 'Live Blog')
  static AGENCY = new StoryType('AGENCY', 'Agency')
  static OPINION = new StoryType('OPINION', 'Opinion')

  constructor(type, display) {}

  static valueOf(type) {
    if (type === 'TEXT') return StoryType.TEXT
    if (type === 'VIDEO') return StoryType.VIDEO
    if (type === 'GALLERY') return StoryType.GALLERY
    if (type === 'DEEP_FOCUS') return StoryType.DEEP_FOCUS
    if (type === 'LIVE_BLOG') return StoryType.LIVE_BLOG
    if (type === 'AGENCY') return StoryType.AGENCY
    if (type === 'OPINION') return StoryType.OPINION
  }

  toString() {
    return this.type
  }
}
