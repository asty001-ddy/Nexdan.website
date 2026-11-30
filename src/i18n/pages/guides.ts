// /guides/ — index of pillar guides. One guide today; no promises of future titles.
import type { Bilingual, PageShell, HeroSection, LinkListSection } from '../types';

export interface GuidesPage extends PageShell {
  sections: [HeroSection, LinkListSection];
}

export const page = {
  ar: {
    meta: {
      title: 'أدلة المطالبات الطبية ونفيس | نيكسدان',
      description:
        'أدلة نيكسدان لمديري المطالبات ودورة الإيرادات في المملكة: شرح مُوثَّق بالمصادر الرسمية لرموز الرفض في نفيس، ومعايير الترميز، وطرق منع الرفض قبل الرفع.',
      ogTitle: 'أدلة نيكسدان للمطالبات الطبية',
    },
    breadcrumb: 'الأدلة',
    h1: 'أدلة للمطالبات الطبية ودورة الإيرادات',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'نكتب عدداً محدوداً من الأدلة المفصّلة، ونربط كل معلومة فيها بمصدرها الرسمي، ونذكر في كل دليل تاريخ آخر مراجعة.',
        primary: { label: 'اقرأ دليل أسباب رفض المطالبات', to: 'guideRejections' },
      },
      {
        kind: 'link-list',
        id: 'list',
        heading: 'الأدلة',
        items: [
          {
            title: 'لماذا تُرفض مطالبات نفيس، وكيف تمنع الرفض قبل الرفع',
            text: 'الفرق بين خطأ نفيس ورفض شركة التأمين، والرموز الرسمية الـ71 لأسباب الرفض، ومعايير الترميز، وقائمة فحص قبل الرفع.',
            to: 'guideRejections',
            meta: 'آخر مراجعة: 2026-11-30',
          },
        ],
      },
    ],
  },
  en: {
    meta: {
      title: 'Guides to Medical Claims and NPHIES | NEXDAN',
      description:
        'Guides for claims and revenue cycle teams in Saudi Arabia: NPHIES rejection codes, coding standards and how to prevent rejections, from official sources.',
      ogTitle: 'NEXDAN guides to medical claims',
    },
    breadcrumb: 'Guides',
    h1: 'Guides to medical claims and the revenue cycle',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead:
          'We write a few detailed guides. Every fact links to its official source, and every guide carries its last review date.',
        primary: { label: 'Read the claim rejections guide', to: 'guideRejections' },
      },
      {
        kind: 'link-list',
        id: 'list',
        heading: 'Guides',
        items: [
          {
            title: 'Why NPHIES claims are rejected, and how to prevent rejections before submission',
            text: 'The difference between an NPHIES error and an insurer rejection, the 71 official rejection reason codes, coding standards, and a pre-submission checklist.',
            to: 'guideRejections',
            meta: 'Last reviewed: 2026-11-30',
          },
        ],
      },
    ],
  },
} satisfies Bilingual<GuidesPage>;
