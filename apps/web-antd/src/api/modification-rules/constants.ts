/**
 * Modification Rules Constants
 */

import { $t } from '@vben/locales';

/**
 * All available endpoint options for rule management
 * Includes existing module endpoints and new module endpoints
 */
export const ENDPOINT_OPTIONS = [
  // Existing modules (parsed from current API usage)
  {
    label: $t('page.materialMasterData.title'),
    value: 'supplierProMaterialData',
  },
  {
    label: $t('page.bomMasterData.title'),
    value: 'supplierBom',
  },
  {
    label: $t('page.incomingInspectionData.title'),
    value: 'supplierProMaterialStock',
  },
  {
    label: $t('page.processRoute.title'),
    value: 'supplierProProcess',
  },
  {
    label: $t('page.stationFirstPassRate.title'),
    value: 'supplierProStationFirstPassyield',
  },
  {
    label: $t('page.oeeTimeDetails.title'),
    value: 'supplierProOeeTimeDetails',
  },
  {
    label: $t('page.processEquipment.title'),
    value: 'supplierProProcessEquipment',
  },
  {
    label: $t('page.productFirstPassRate.title'),
    value: 'supplierProFirstPassyield',
  },
  {
    label: $t('page.oeeAchievementRate.title'),
    value: 'supplierProOeeAchievementRate',
  },
  {
    label: $t('page.supplierSinvData.title'),
    value: 'supplierSinvData',
  },
  // New modules
  {
    label: $t('page.personnelQualification.title'),
    value: 'supplierEmployee',
  },
  {
    label: $t('page.attachmentData.title'),
    value: 'supplierProAttachmentData',
  },
  {
    label: $t('page.supplierBasicInfo.title'),
    value: 'supplierInfo',
  },
  {
    label: $t('page.processControlQuality.title'),
    value: 'supplierProCps',
  },
  {
    label: $t('page.productionScheduling.title'),
    value: 'supplierProScheduling',
  },
  {
    label: $t('page.defectBusinessData.title'),
    value: 'supplierProFlaw',
  },
  {
    label: $t('page.purchaseOrderRisk.title'),
    value: 'supplierConPo',
  },
] as const;
