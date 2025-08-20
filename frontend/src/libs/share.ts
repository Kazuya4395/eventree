import { stringify } from 'qs';

type TwitterShareLink = {
  url: string;
  text?: string;
  hashtags?: string[];
  via?: string;
  related?: string;
};

type ShareLink = {
  url: string;
};

export const twitterShareLink = (params: TwitterShareLink) => {
  const queryStr = stringify(params, { arrayFormat: 'comma' });
  return `https://twitter.com/intent/tweet?${queryStr}`;
};

export const facebookShareLink = (params: ShareLink) => {
  const newParams = { u: params.url };
  const queryStr = stringify(newParams);
  return `http://www.facebook.com/share.php?${queryStr}`;
};
