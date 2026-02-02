import { eventHandler } from 'h3';
import { verifyAccessToken } from '~/utils/jwt-utils';
import { unAuthorizedResponse, useResponseSuccess } from '~/utils/response';

const mockData = [
  { endpoint: 'supplierProMaterialData', description: '物料主数据' },
  { endpoint: 'supplierBom', description: 'BOM主数据' },
  { endpoint: 'supplierProMaterialStock', description: '来料检验数据' },
  { endpoint: 'supplierProProcess', description: '工艺路线' },
  { endpoint: 'supplierProFirstPassyield', description: '产品一次合格率' },
  {
    endpoint: 'supplierProStationFirstPassyield',
    description: '工位一次合格率',
  },
  { endpoint: 'supplierProOeeTimeDetails', description: 'OEE时间明细' },
  { endpoint: 'supplierProProcessEquipment', description: '工艺装备' },
  { endpoint: 'supplierProOeeAchievementRate', description: 'OEE达成率' },
  { endpoint: 'supplierSinvData', description: '供应商成品库存' },
  { endpoint: 'supplierEmployee', description: '人员资质信息' },
  { endpoint: 'supplierInfo', description: '供应商基础信息' },
  { endpoint: 'supplierConPo', description: '采购订单风险确认' },
  { endpoint: 'supplierProAttachmentData', description: '附件类数据' },
  { endpoint: 'supplierProScheduling', description: '排产数据' },
  { endpoint: 'supplierProCps', description: '过程控制项质量数据' },
  { endpoint: 'supplierProFlaw', description: '缺陷业务数据' },
];

export default eventHandler(async (event) => {
  const userinfo = verifyAccessToken(event);
  if (!userinfo) {
    return unAuthorizedResponse(event);
  }

  const listData = structuredClone(mockData);

  return useResponseSuccess(listData);
});
