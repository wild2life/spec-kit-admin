/**
 * Zod validation schema for SupplierConMmrp form
 */

import { z } from '@vben/common-ui';

/**
 * Base schema with always-required fields
 */
const baseSchema = z.object({
  supplierCode: z.string().min(1, 'Supplier code is required'),
  releaseEdition: z.string().min(1, 'Release edition is required'),
  materialCode: z.string().min(1, 'Material code is required'),
  plantId: z.string().min(1, 'Plant ID is required'),
  feedbackResults: z.enum(['0', '1'], {
    required_error: 'Feedback results is required',
  }),
  ventureType: z.string().optional(),
  ventureSpecific: z.string().optional(),
  measures: z.string().optional(),
  startMonth: z
    .string()
    .regex(/^\d{4}-\d{2}$/, 'Start month must be in yyyy-MM format'),
  quantityMeet1: z.number().min(0),
  quantityMeet2: z.number().min(0),
  quantityMeet3: z.number().min(0),
  quantityMeet4: z.number().min(0),
  quantityMeet5: z.number().min(0),
  quantityMeet6: z.number().min(0),
  quantityMeet7: z.number().min(0),
  quantityMeet8: z.number().min(0),
  quantityMeet9: z.number().min(0),
  quantityMeet10: z.number().min(0),
  quantityMeet11: z.number().min(0),
  quantityMeet12: z.number().min(0),
});

/**
 * Conditional schema refinement
 * When feedbackResults is "1", ventureType, ventureSpecific, and measures are required
 */
export const formSchema = baseSchema.refine(
  (data) => {
    if (data.feedbackResults === '1') {
      return (
        data.ventureType &&
        data.ventureSpecific &&
        data.measures &&
        ['人员不足', '其他', '原材料不足', '生产节拍不足', '设备异常'].includes(
          data.ventureType,
        )
      );
    }
    return true;
  },
  {
    message:
      'Venture type, venture specific, and measures are required when feedback results is "1"',
    path: ['feedbackResults'],
  },
);

/**
 * Type inference from schema
 */
export type FormSchemaType = z.infer<typeof formSchema>;
