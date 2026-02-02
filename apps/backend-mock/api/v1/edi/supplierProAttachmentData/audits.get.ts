import { eventHandler } from 'h3';
import { verifyAccessToken } from '~/utils/jwt-utils';
import { sleep, unAuthorizedResponse } from '~/utils/response';

import response from './data.json';

export default eventHandler(async (event) => {
  const userinfo = verifyAccessToken(event);
  if (!userinfo) {
    return unAuthorizedResponse(event);
  }

  await sleep(600);

  return response;
});
