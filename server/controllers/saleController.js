import * as saleService from '../services/saleService.js';
import { NotFoundError } from '../utils/errors.js';
import { parseId } from '../utils/params.js';
import { sendSuccess } from '../utils/respond.js';

export async function listSales(req, res) {
  sendSuccess(res, await saleService.listSales());
}

export async function getSale(req, res) {
  const sale = await saleService.getSale(parseId(req.params.id));
  if (!sale) throw new NotFoundError(`Sale ${req.params.id} not found.`);
  sendSuccess(res, sale);
}

export async function createSale(req, res) {
  // The seller is whoever the token says - never a field in the request body.
  const saleId = await saleService.createSale(req.body, req.user.id);
  sendSuccess(res, await saleService.getSale(saleId), 201);
}
