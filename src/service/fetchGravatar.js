import md5 from 'crypto-js/md5';

export const gravatarUrlPush = (email) => {
  const hash = md5(email).toString();
  const gravatarUrl = `https://www.gravatar.com/avatar/${hash}`;
  return gravatarUrl;
};
