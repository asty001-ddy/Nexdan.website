// /solutions/iot/ (v2) — connected clinics and facilities, asset and equipment monitoring, cold chain,
// machinery monitoring with ML. Services, not existing deployments. Signature visual: the sensor dashboard.
import type {
  Bilingual, PageShell, HeroSection, FeatureBentoSection, SensorDashboardVisual, MechanismSection, FaqSection,
  CtaBandSection,
} from '../types';

export interface IotPage extends PageShell {
  sections: [HeroSection, FeatureBentoSection, SensorDashboardVisual, MechanismSection, FaqSection, CtaBandSection];
}

export const page = {
  ar: {
    meta: {
      title: 'إنترنت الأشياء ومراقبة سلسلة التبريد والأجهزة | نيكسدان',
      description:
        'حلول إنترنت الأشياء في المملكة: مراقبة سلسلة التبريد للقاحات والأدوية، وتتبع الأجهزة الطبية والأصول، ومراقبة المرافق والمعدات بتعلّم الآلة للتنبيه المبكر.',
      ogTitle: 'إنترنت الأشياء لمنشأتك: مستشعرات وتنبيهات لحظية',
    },
    breadcrumb: 'إنترنت الأشياء',
    h1: 'إنترنت الأشياء: مستشعرات ولوحات متابعة لحظية لمنشأتك',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead: 'نربط الأجهزة والمرافق بمستشعرات، ونعرض قراءاتها في لوحة واحدة، وننبّه فريقك حين تخرج قراءة عن نطاقها.',
        primary: { label: 'اطلب جلسة تعارف', to: 'contact', interest: 'solutions' },
        secondary: { label: 'شاهد لوحة توضيحية', to: 'iot', hash: 'dashboard' },
      },
      {
        kind: 'feature-bento',
        id: 'services',
        heading: 'ما نقدمه',
        items: [
          { title: 'العيادات والمرافق المتصلة', text: 'حرارة الغرف ورطوبتها، واستهلاك الطاقة، وحالة الأجهزة في المبنى.' },
          { title: 'سلسلة التبريد', text: 'مراقبة ثلاجات اللقاحات والأدوية، مع سجل حرارة يمكن مراجعته.' },
          { title: 'تتبع الأجهزة والأصول', text: 'مكان الأجهزة الطبية وحالتها ومواعيد صيانتها في لوحة واحدة.' },
          { title: 'مراقبة المعدات بتعلّم الآلة', text: 'نماذج تتعلم الأداء الطبيعي لكل معدّة، وتنبّه حين يبدأ أداؤها بالانحراف.' },
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'sensor-dashboard',
        id: 'dashboard',
        heading: 'كل قراءة في مكانها، وكل تنبيه يصل إلى المسؤول',
        label: 'مثال توضيحي',
        caption: 'لوحة توضيحية ببيانات افتراضية. يُحدَّد النطاق المسموح لكل جهاز مع فريقكم.',
        data: {
          title: 'لوحة المرافق · فرع (مثال)',
          sensors: [
            { id: 'fridge-1', name: 'ثلاجة اللقاحات', place: 'الصيدلية', value: '4.2', unit: '°م', range: '2 إلى 8', state: 'ok', series: [4.1, 4.3, 4.0, 4.2, 4.4, 4.2] },
            { id: 'fridge-2', name: 'ثلاجة الأدوية', place: 'المختبر', value: '8.6', unit: '°م', range: '2 إلى 8', state: 'warn', series: [5.1, 5.6, 6.4, 7.2, 8.0, 8.6] },
            { id: 'server-room', name: 'غرفة الخوادم', place: 'الطابق الأرضي', value: '22', unit: '°م', range: '18 إلى 27', state: 'ok', series: [21, 22, 22, 23, 22, 22] },
            { id: 'chiller', name: 'وحدة التبريد (الشيلر)', place: 'السطح', value: '2.1', unit: 'مم/ث', range: 'حتى 4.5', state: 'ok', series: [1.9, 2.0, 2.2, 2.1, 2.0, 2.1] },
          ],
          alert: { title: 'ثلاجة الأدوية خارج النطاق', text: 'أُرسل تنبيه إلى مسؤول المختبر.', time: '10:42 ص' },
        },
      },
      {
        kind: 'mechanism',
        id: 'delivery',
        heading: 'كيف نعمل',
        steps: [
          { title: 'تحديد ما يُراقب', text: 'نحدد معك الأجهزة والمرافق التي تستحق المراقبة، والنطاق المسموح لكل منها.' },
          { title: 'تركيب المستشعرات وربطها', text: 'نختار المستشعر وطريقة الاتصال المناسبة لكل موقع، ونختبرها.' },
          { title: 'لوحة وتنبيهات', text: 'لوحة متابعة واحدة، وتنبيه يصل إلى المسؤول المحدد حين تخرج قراءة عن نطاقها.' },
          { title: 'التحسين بالبيانات', text: 'نراجع القراءات معك دورياً، ونضيف نماذج تعلم الآلة حين تتوفر بيانات كافية.' },
        ],
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'أسئلة عن إنترنت الأشياء',
        items: [
          {
            q: 'كيف أراقب حرارة ثلاجة اللقاحات؟',
            a: 'بمستشعر حرارة داخل الثلاجة يرسل قراءاته على فترات منتظمة إلى لوحة متابعة واحدة. تحددون النطاق المسموح، مثل 2 إلى 8 درجات، فيصل تنبيه إلى المسؤول حين تخرج القراءة عنه، ويُحفظ سجل الحرارة للمراجعة. ونختار نوع المستشعر وطريقة الاتصال حسب موقع الثلاجة.',
          },
          {
            q: 'هل تعمل المستشعرات مع أنظمتنا الحالية؟',
            a: 'في أغلب الحالات نعم. نربط المستشعرات بلوحة متابعة خاصة بمنشأتكم، ويمكن تمرير القراءات والتنبيهات تلقائياً إلى أنظمة الصيانة أو ERP لديكم عبر واجهات ربط. نراجع أنظمتكم الحالية أولاً، ونوضح في الخطة المكتوبة ما يمكن ربطه مباشرة وما يحتاج إلى تطوير إضافي.',
          },
          {
            q: 'وش دور تعلّم الآلة في مراقبة المعدات؟',
            a: 'يتعلم النموذج من قراءات الآلة، مثل الاهتزاز والحرارة واستهلاك الطاقة، شكل التشغيل الطبيعي لها، ثم ينبّه الفريق حين يبدأ الأداء بالانحراف عن المعتاد. وهذا يساعد فريق الصيانة على التدخل مبكراً. ونبدأ بآلة أو خط واحد لنتحقق من فائدة النموذج قبل التوسع إلى بقية الآلات.',
          },
          {
            q: 'هل تقدمون إنترنت الأشياء للمصانع والمستودعات؟',
            a: 'نعم. نصمم حلول إنترنت الأشياء للمنشآت الصحية، وللمستودعات والمرافق والمصانع داخل المملكة العربية السعودية، من سلسلة التبريد إلى مراقبة الآلات. ونبدأ بجلسة تعارف نحدد فيها معكم ما يستحق المراقبة، ثم ننفذ تجربة صغيرة في موقع واحد قبل أي توسع في مواقع أخرى.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'ابدأ بموقع واحد',
        text: 'نحدد معك ما يستحق المراقبة، ثم تجربة صغيرة قبل أي توسع.',
        primary: { label: 'اطلب جلسة تعارف', to: 'contact', interest: 'solutions' },
        secondary: { label: 'كل الحلول', to: 'solutions' },
      },
    ],
  },
  en: {
    meta: {
      title: 'IoT, Cold-Chain and Equipment Monitoring | NEXDAN',
      description:
        'IoT in Saudi Arabia: cold-chain monitoring for vaccines and medicines, medical equipment tracking, and facility and machinery monitoring with ML.',
      ogTitle: 'IoT for your organisation: sensors and live alerts',
    },
    breadcrumb: 'IoT',
    h1: 'IoT: sensors and live monitoring dashboards for your organisation',
    sections: [
      {
        kind: 'hero',
        id: 'top',
        lead: 'We connect equipment and facilities to sensors, show their readings in one dashboard, and alert your team when a reading leaves its range.',
        primary: { label: 'Request an introductory call', to: 'contact', interest: 'solutions' },
        secondary: { label: 'See an illustrative dashboard', to: 'iot', hash: 'dashboard' },
      },
      {
        kind: 'feature-bento',
        id: 'services',
        heading: 'What we deliver',
        items: [
          { title: 'Connected clinics and facilities', text: 'Room temperature and humidity, energy use, and the state of equipment in the building.' },
          { title: 'Cold chain', text: 'Monitoring of vaccine and medicine fridges, with a temperature log you can review.' },
          { title: 'Equipment and asset tracking', text: 'Where medical equipment is, its condition and its maintenance dates, in one dashboard.' },
          { title: 'Machinery monitoring with ML', text: 'Models that learn each machine’s normal behaviour and alert you when it starts to drift.' },
        ],
      },
      {
        kind: 'visual-aid',
        visual: 'sensor-dashboard',
        id: 'dashboard',
        heading: 'Every reading in its place, every alert to the right person',
        label: 'Illustrative example',
        caption: 'Illustrative dashboard with made-up data. Each device’s allowed range is set with your team.',
        data: {
          title: 'Facilities dashboard · branch (example)',
          sensors: [
            { id: 'fridge-1', name: 'Vaccine fridge', place: 'Pharmacy', value: '4.2', unit: '°C', range: '2 to 8', state: 'ok', series: [4.1, 4.3, 4.0, 4.2, 4.4, 4.2] },
            { id: 'fridge-2', name: 'Medicine fridge', place: 'Laboratory', value: '8.6', unit: '°C', range: '2 to 8', state: 'warn', series: [5.1, 5.6, 6.4, 7.2, 8.0, 8.6] },
            { id: 'server-room', name: 'Server room', place: 'Ground floor', value: '22', unit: '°C', range: '18 to 27', state: 'ok', series: [21, 22, 22, 23, 22, 22] },
            { id: 'chiller', name: 'Chiller compressor', place: 'Roof', value: '2.1', unit: 'mm/s', range: 'up to 4.5', state: 'ok', series: [1.9, 2.0, 2.2, 2.1, 2.0, 2.1] },
          ],
          alert: { title: 'Medicine fridge out of range', text: 'Alert sent to the laboratory lead.', time: '10:42 am' },
        },
      },
      {
        kind: 'mechanism',
        id: 'delivery',
        heading: 'How we work',
        steps: [
          { title: 'Decide what to monitor', text: 'We agree with you which equipment and spaces need monitoring, and each one’s allowed range.' },
          { title: 'Install and connect sensors', text: 'We choose the right sensor and connection for each location, and test it.' },
          { title: 'Dashboard and alerts', text: 'One dashboard, and an alert to the named person when a reading leaves its range.' },
          { title: 'Improve with data', text: 'We review readings with you regularly, and add ML models once there is enough data.' },
        ],
      },
      {
        kind: 'faq',
        id: 'faq',
        heading: 'Questions about IoT',
        items: [
          {
            q: 'How do I monitor a vaccine fridge’s temperature?',
            a: 'With a temperature sensor inside the fridge that sends readings at regular intervals to a monitoring dashboard. You set the allowed range, for example 2 to 8 degrees, the responsible person is alerted when a reading leaves it, and the temperature log is kept for review. We choose the sensor and connection to suit the fridge’s location.',
          },
          {
            q: 'Do the sensors work with our current systems?',
            a: 'In most cases, yes. We connect the sensors to your own monitoring dashboard, and readings and alerts can be passed to maintenance or ERP systems through integration interfaces. We review your systems first, and the written plan sets out what can be connected and what needs extra development.',
          },
          {
            q: 'What does ML add to machinery monitoring?',
            a: 'The model learns a machine’s normal operation from its readings, such as vibration, temperature and energy use, then alerts you when performance starts to drift. That helps the maintenance team step in early. We start with one machine or line to confirm the model is useful before expanding.',
          },
          {
            q: 'Do you offer IoT for factories and warehouses?',
            a: 'Yes. We design IoT solutions for healthcare providers and for warehouses, facilities and factories in the Kingdom, from cold chain to machinery monitoring. We start with an introductory call to decide what is worth monitoring, then a small pilot at one site before any expansion.',
          },
        ],
      },
      {
        kind: 'cta-band',
        id: 'cta',
        heading: 'Start with one site',
        text: 'We agree with you what is worth monitoring, then run a small pilot before expanding.',
        primary: { label: 'Request an introductory call', to: 'contact', interest: 'solutions' },
        secondary: { label: 'All solutions', to: 'solutions' },
      },
    ],
  },
} satisfies Bilingual<IotPage>;
