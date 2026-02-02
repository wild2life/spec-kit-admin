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
    const data = Array.from({ length: listItemCount }, () => ({
      plantId: '1000',
      dateTime: '2025-12-23 03:50:01',
      plantName: '苏州知行工厂',
      workShift: '晚班',
      workshopId: '10003',
      supplierCode: '9GE',
      supplierName: '知行汽车科技（苏州）股份有限公司',
      workshopName: '组装',
      manufactureNo: '2001551',
      cheryProductNo: 'NA',
      productBatchNo: 'NA',
      defectiveNumber: 0,
      statisticalTime: '2025-12-23 03:50:01',
      vendorProductNo: 'IMBV21000105',
      workOrderNumber: 980,
      acceptableNumber: 2,
      cheryProductName: 'NA',
      productionLineId: '10004',
      vendorProductName: 'IDC,CHERY_T22_D035,ASSY,MP,C1,PHEV',
      productionLineName: '组装-IDC线',
      oncePassRateTagValue: 96,
      oncePassRateRealValue: 100,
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
        data,
        total: data.length,
      },
      modified_payload: {
        data,
        total: data.length,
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
