import * as reportService from '../services/reportService.js';
import { ValidationError } from '../utils/errors.js';
import { sendSuccess } from '../utils/respond.js';

// Query-string options shared by every report, validated before any SQL runs.
function readOptions(query) {
  const days = query.days === undefined ? 90 : Number(query.days);
  const limit = query.limit === undefined ? 5 : Number(query.limit);
  const bucket = query.bucket ?? 'week';
  const errors = {};
  if (!Number.isInteger(days) || days < 1 || days > 366) errors.days = 'days must be a whole number from 1 to 366.';
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) errors.limit = 'limit must be a whole number from 1 to 50.';
  if (!Object.hasOwn(reportService.BUCKETS, bucket)) errors.bucket = 'bucket must be day, week or month.';
  if (Object.keys(errors).length) throw new ValidationError(errors);
  return { days, limit, bucket };
}

export async function summary(req, res) {
  const { days } = readOptions(req.query);
  sendSuccess(res, await reportService.getSummary(days));
}

export async function salesByPeriod(req, res) {
  const { days, bucket } = readOptions(req.query);
  sendSuccess(res, await reportService.getSalesByPeriod(days, bucket));
}

export async function topProducts(req, res) {
  const { days, limit } = readOptions(req.query);
  sendSuccess(res, await reportService.getTopProducts(days, limit));
}

export async function salesByCustomer(req, res) {
  const { days, limit } = readOptions(req.query);
  sendSuccess(res, await reportService.getSalesByCustomer(days, limit));
}

export async function productPerformance(req, res) {
  const { days } = readOptions(req.query);
  sendSuccess(res, await reportService.getProductPerformance(days));
}
