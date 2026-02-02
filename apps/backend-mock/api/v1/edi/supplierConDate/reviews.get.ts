import { faker } from '@faker-js/faker';
import { eventHandler, getQuery } from 'h3';
import { verifyAccessToken } from '~/utils/jwt-utils';
import { sleep, unAuthorizedResponse } from '~/utils/response';

interface ReviewRecord {
  id: number;
  updated_at: string;
  created_at: string;
  user_id: number;
  user: {
    id: number;
    nickname: string;
    username: string;
  };
  status: string;
  endpoint: string;
  original_payload: {
    [key: string]: unknown;
    data: Array<Record<string, unknown>>;
  };
  modified_payload?: {
    [key: string]: unknown;
    data: Array<Record<string, unknown>>;
  };
  review_comment?: string;
  reason?: string;
}

function generateMockReviewList(
  count: number,
  endpoint: string,
): ReviewRecord[] {
  const dataList: ReviewRecord[] = [];

  for (let i = 0; i < count; i++) {
    const userId = faker.number.int({ min: 1, max: 10 });
    const listItemCount = faker.number.int({ min: 1, max: 5 });
    const list = Array.from({ length: listItemCount }, () => ({
      supplierCode: '',
      releaseEdition: '',
      materialCode: '',
      plantId: '',
      feedbackResults: '',
      ventureType: '',
      ventureSpecific: '',
      measures: '',
      startDate: '',
      quantityMeet1: 1,
      quantityMeet2: 1,
      quantityMeet3: 1,
      quantityMeet4: 1,
      quantityMeet5: 1,
      quantityMeet6: 1,
      quantityMeet7: 1,
      quantityMeet8: 1,
      quantityMeet9: 1,
      quantityMeet10: 1,
      quantityMeet11: 1,
      quantityMeet12: 1,
      quantityMeet13: 1,
      quantityMeet14: 1,
      quantityMeet15: 1,
      quantityMeet16: 1,
      quantityMeet17: 1,
      quantityMeet18: 1,
      quantityMeet19: 1,
      quantityMeet20: 1,
      quantityMeet21: 1,
      quantityMeet22: 1,
      quantityMeet23: 1,
      quantityMeet24: 1,
      quantityMeet25: 1,
      quantityMeet26: 1,
      quantityMeet27: 1,
      quantityMeet28: 1,
      quantityMeet29: 1,
      quantityMeet30: 1,
      quantityMeet31: 1,
    }));

    const status = faker.helpers.arrayElement([
      'pending',
      'approved',
      'rejected',
    ]);

    const dataItem: ReviewRecord = {
      id: faker.number.int({ min: 1000, max: 9999 }),
      updated_at: faker.date.recent({ days: 30 }).toISOString(),
      created_at: faker.date.recent({ days: 30 }).toISOString(),
      user_id: userId,
      user: {
        id: userId,
        username: faker.person.fullName(),
        nickname: faker.person.fullName(),
      },
      status,
      endpoint,
      original_payload: {
        data: list,
      },
      modified_payload: {
        data: list,
      },
      review_comment:
        status === 'rejected' ? faker.lorem.sentence() : undefined,
      reason: status === 'rejected' ? faker.lorem.paragraph() : undefined,
    };

    dataList.push(dataItem);
  }

  return dataList;
}

const mockData = generateMockReviewList(30, 'supplierConMmrp');

export default eventHandler(async (event) => {
  const userinfo = verifyAccessToken(event);
  if (!userinfo) {
    return unAuthorizedResponse(event);
  }

  await sleep(600);

  const query = getQuery(event);
  const page = Number.parseInt(
    Array.isArray(query.page) ? query.page[0] : query.page || '1',
    10,
  );
  const limit = Number.parseInt(
    Array.isArray(query.limit) ? query.limit[0] : query.limit || '10',
    10,
  );
  const userId = Array.isArray(query.user_id)
    ? query.user_id[0]
    : query.user_id;
  const status = Array.isArray(query.status) ? query.status[0] : query.status;
  const created_at_from = Array.isArray(query.created_at_from)
    ? query.created_at_from[0]
    : query.created_at_from;
  const created_at_to = Array.isArray(query.created_at_to)
    ? query.created_at_to[0]
    : query.created_at_to;

  let filteredData = structuredClone(mockData);

  // Filter to show only invalid/pending records (for manual review)
  filteredData = filteredData.filter(
    (item) => item.status === 'pending' || item.status === 'rejected',
  );

  // Apply additional filters
  if (userId) {
    filteredData = filteredData.filter(
      (item) => item.user_id === Number.parseInt(String(userId), 10),
    );
  }

  if (status) {
    filteredData = filteredData.filter((item) => item.status === status);
  }

  if (created_at_from) {
    filteredData = filteredData.filter(
      (item) => item.created_at >= created_at_from,
    );
  }

  if (created_at_to) {
    filteredData = filteredData.filter(
      (item) => item.created_at <= created_at_to,
    );
  }

  const pageData = filteredData.slice((page - 1) * limit, page * limit);

  return {
    code: 0,
    data: {
      list: pageData,
      total: filteredData.length,
    },
    message: 'ok',
    error: null,
  };
});
