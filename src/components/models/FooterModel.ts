export interface URLObjType {
  FACEBOOK_LINK?: string;
  INSTAGRAM_LINK?: string;
  LINKEDIN_LINK?: string;
  SNAPCHAT_LINK?: string;
  TIKTOK_LINK?: string;
  TWITTER_LINK?: string;
  YOUTUBE_LINK?: string;
}

export interface ConfigURLModel {
  code: string;
  data: URLObjType;
}

export interface EmailSubscriptionModel {
  email: string;
  eventCode: string;
}
