import { eventHandler, getRouterParam, readBody } from 'h3';
import { verifyAccessToken } from '~/utils/jwt-utils';
import {
  sleep,
  unAuthorizedResponse,
  useResponseSuccess,
} from '~/utils/response';

export default eventHandler(async (event) => {
  const userinfo = verifyAccessToken(event);
  if (!userinfo) {
    return unAuthorizedResponse(event);
  }

  await sleep(800);

  const reviewId = getRouterParam(event, 'id');
  const body = await readBody(event);

  // Validate that body is the payload object (not wrapped)
  if (!body || typeof body !== 'object') {
    return {
      code: -1,
      data: null,
      error: 'Invalid payload',
      message: 'Payload must be an object',
    };
  }

  // Validate that payload.list exists and is an array
  if (!body.list || !Array.isArray(body.list)) {
    return {
      code: -1,
      data: null,
      error: 'Invalid payload.list',
      message: 'Payload must contain a list field that is an array',
    };
  }

  // Simulate successful submission
  return useResponseSuccess({
    id: reviewId,
    status: 'approved',
    updated_at: new Date().toISOString(),
    payload: body,
    message: 'Review submitted successfully',
  });
});
