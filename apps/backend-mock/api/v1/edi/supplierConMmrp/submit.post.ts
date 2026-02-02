import { eventHandler, readBody } from 'h3';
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

  const body = await readBody(event);

  // Validate request structure
  if (
    !body ||
    !body.data ||
    !Array.isArray(body.data) ||
    body.data.length === 0
  ) {
    return {
      code: 400,
      msg: 'Bad Request',
      error: 'Invalid payload',
      message: 'Payload must contain a data array with at least one item',
    };
  }

  const formData = body.data[0];

  // Validate required fields
  const requiredFields = [
    'supplierCode',
    'releaseEdition',
    'materialCode',
    'plantId',
    'feedbackResults',
    'startMonth',
  ];

  for (const field of requiredFields) {
    if (!formData[field]) {
      return {
        code: 400,
        msg: 'Bad Request',
        error: 'Validation failed',
        message: `${field} is required`,
      };
    }
  }

  // Validate feedbackResults enum
  if (!['0', '1'].includes(formData.feedbackResults)) {
    return {
      code: 400,
      msg: 'Bad Request',
      error: 'Validation failed',
      message: 'feedbackResults must be "0" or "1"',
    };
  }

  // Validate conditional fields when feedbackResults is "1"
  if (formData.feedbackResults === '1') {
    if (
      !formData.ventureType ||
      !formData.ventureSpecific ||
      !formData.measures
    ) {
      return {
        code: 400,
        msg: 'Bad Request',
        error: 'Validation failed',
        message:
          'ventureType, ventureSpecific, and measures are required when feedbackResults is "1"',
      };
    }

    // Validate ventureType enum
    const validVentureTypes = [
      '生产节拍不足',
      '人员不足',
      '原材料不足',
      '设备异常',
      '其他',
    ];
    if (!validVentureTypes.includes(formData.ventureType)) {
      return {
        code: 400,
        msg: 'Bad Request',
        error: 'Validation failed',
        message: `ventureType must be one of: ${validVentureTypes.join(', ')}`,
      };
    }
  }

  // Validate startMonth format
  if (!/^\d{4}-\d{2}$/.test(formData.startMonth)) {
    return {
      code: 400,
      msg: 'Bad Request',
      error: 'Validation failed',
      message: 'startMonth must be in yyyy-MM format',
    };
  }

  // Validate quantityMeet fields are numbers
  for (let i = 1; i <= 12; i++) {
    const field = `quantityMeet${i}`;
    if (formData[field] === undefined || formData[field] === null) {
      return {
        code: 400,
        msg: 'Bad Request',
        error: 'Validation failed',
        message: `${field} is required`,
      };
    }
    if (typeof formData[field] !== 'number') {
      return {
        code: 400,
        msg: 'Bad Request',
        error: 'Validation failed',
        message: `${field} must be a number`,
      };
    }
  }

  // Simulate successful submission
  return useResponseSuccess({
    id: Math.floor(Math.random() * 1000),
    status: 'approved',
    updated_at: new Date().toISOString(),
    message: 'Review submitted successfully',
  });
});
