import * as saleService from '../services/saleService.js';
import { sendSuccess } from '../utils/respond.js';

export async function listSales(req, res) {
  sendSuccess(res, await saleService.listSales());
}
