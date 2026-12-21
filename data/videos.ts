/**
 * AAM POWER's own Facebook videos for the home page "Videos" section.
 * Each url is a video's link from the company's Facebook page
 * (Share → Copy link), e.g. https://www.facebook.com/AAMPOWER/videos/1234567890
 * or https://www.facebook.com/reel/1234567890. While this list is empty, the
 * section is not shown.
 */
export type FacebookVideo = {
  title: string;
  url: string;
  /** Reels and other upright (phone) videos. */
  vertical?: boolean;
};

export const videos: FacebookVideo[] = [];

/** Facebook's own video player for a video link. */
export const facebookEmbedUrl = (v: FacebookVideo) =>
  `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(v.url)}&show_text=false&autoplay=true&width=${v.vertical ? 360 : 640}`;
