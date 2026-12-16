import type { ReactNode } from 'react'
import { notFound, redirect } from 'next/navigation'
import { cba } from './cba'
import { nonBank } from './non-bank'
import { trustLoans } from './trust-loans-australia'
import { rba } from './rba-rate-hike-february-2026'
import { trustCase } from './sydney-trust-loan-settlement'
import { prepaidInterest } from './prepaid-interest'
import { commonDebt } from './common-debt-reducer'
import { familyGuarantee } from './family-guarantee'
import { multipleJobs } from './multiple-jobs'
import { creditDefaults } from './credit-defaults'
import { fixedRateExpiry } from './fixed-rate-expiry'
import { incomeBeyondSalary } from './income-beyond-salary'
import { businessDepreciation } from './business-depreciation'
import { loanProcessRevealed } from './loan-process-revealed'
import { choosingAMortgageBroker } from './choosing-a-mortgage-broker'
import { homeLoanRates } from './home-loan-rates'
import { firstHomeBuyersGuide } from './first-home-buyers-guide'
import { loanApprovalTips } from './loan-approval-tips'
import { streamlinedRefinance } from './streamlined-refinance'
import { firstHomeGuarantee } from './first-home-guarantee'
import { mortgageRateLock } from './mortgage-rate-lock'
import { homeLoanApplicationBenefits } from './home-loan-application-benefits'
import { parentalLeaveHomeLoan } from './parental-leave-home-loan'
import { mortgageServiceabilityBuffer } from './mortgage-serviceability-buffer'
import { fiveCsLoanApproval } from './five-cs-loan-approval'
import { missedMortgagePayments } from './missed-mortgage-payments'
import { healthcareLmiWaiver } from './healthcare-lmi-waiver'
import { nurseLmiCaseStudy } from './nurse-lmi-case-study'
import { paygDirectorIncome } from './payg-director-income'
import { finalPropertyInspection } from './final-property-inspection'
import { fixedRateRefinanceOptions } from './fixed-rate-refinance-options'
import { offsetVsRedraw } from './offset-vs-redraw'
import { parentalLeaveRefinanceCase } from './parental-leave-refinance-case'
import { bridgingLoans } from './bridging-loans'
import { mortgagePrisoners } from './mortgage-prisoners'
import { comparisonRateVsSvr } from './comparison-rate-vs-svr'
import { businessCarLoans } from './business-car-loans'

type Translation = { title: string; summary: string; keywords?: string[]; body: ReactNode }
type Post = {
  slug: string
  date: string
  image: string
  en?: Translation
  zh?: Translation
}

const posts: Post[] = [
  cba, nonBank, trustLoans, rba, trustCase, prepaidInterest, commonDebt, familyGuarantee,
  multipleJobs,
  creditDefaults,
  fixedRateExpiry,
  incomeBeyondSalary,
  businessDepreciation,
  loanProcessRevealed,
  choosingAMortgageBroker,
  homeLoanRates,
  firstHomeBuyersGuide,
  loanApprovalTips,
  streamlinedRefinance,
  firstHomeGuarantee,
  mortgageRateLock,
  homeLoanApplicationBenefits,
  parentalLeaveHomeLoan,
  mortgageServiceabilityBuffer,
  fiveCsLoanApproval,
  missedMortgagePayments,
  healthcareLmiWaiver,
  nurseLmiCaseStudy,
  paygDirectorIncome,
  finalPropertyInspection,
  fixedRateRefinanceOptions,
  offsetVsRedraw,
  parentalLeaveRefinanceCase,
  bridgingLoans,
  mortgagePrisoners,
  comparisonRateVsSvr,
  businessCarLoans,
].sort((a, b) => b.date.localeCompare(a.date))

export function articles(locale: string) {
  if (locale !== 'en' && locale !== 'zh') notFound()
  const formatter = new Intl.DateTimeFormat(locale === 'en' ? 'en-AU' : 'zh-CN', {
    dateStyle: 'long', timeZone: 'UTC',
  })
  return posts.flatMap(post => {
    const translation = post[locale]
    if (!translation) return []
    return [{
      ...translation,
      slug: post.slug,
      image: post.image,
      date: post.date,
      displayDate: formatter.format(new Date(post.date)),
    }]
  })
}

export function article({ locale, slug }: { locale: string; slug: string }) {
  const translated = articles(locale).find(post => post.slug === slug)
  if (translated) return translated
  // A language switch can request an existing post with no translation yet.
  if (posts.some(post => post.slug === slug)) redirect(`/${locale}/blog`)
  notFound()
}
