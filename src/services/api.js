import { companyInfo } from '../data/company';
import { branchesData, branchStates } from '../data/branches';
import { silverRates } from '../data/silverRates';
import { testimonials } from '../data/testimonials';

export function getCompanyInfo() {
  return companyInfo;
}

export function getBranches(state = 'All') {
  if (!state || state === 'All') return branchesData;
  return branchesData.filter((branch) => branch.state === state);
}

export function getBranchStates() {
  return branchStates;
}

export function getSilverRates() {
  return silverRates;
}

export function getTestimonials() {
  return testimonials;
}

export async function submitEnquiry(payload) {
  return { ok: true, submittedAt: new Date().toISOString(), payload };
}
