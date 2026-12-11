const daysAgo = (days) => new Date(Date.now() - days * 86400000).toISOString()

const locations = [
  { region: 'Western', district: 'Tarkwa-Nsuaem', community: 'Akyempim', lat: 5.3038, lng: -1.9904 },
  { region: 'Western', district: 'Prestea-Huni Valley', community: 'Bogoso', lat: 5.5752, lng: -2.0062 },
  { region: 'Ashanti', district: 'Obuasi Municipal', community: 'Tutuka', lat: 6.2024, lng: -1.6672 },
  { region: 'Central', district: 'Upper Denkyira East', community: 'Dunkwa-on-Offin', lat: 5.9656, lng: -1.7798 },
  { region: 'Western North', district: 'Bibiani-Anhwiaso-Bekwai', community: 'Bibiani', lat: 6.4635, lng: -2.3194 },
  { region: 'Western', district: 'Tarkwa-Nsuaem', community: 'Aboso', lat: 5.2806, lng: -2.0187 },
  { region: 'Eastern', district: 'Denkyembour', community: 'Akwatia', lat: 6.0403, lng: -0.8024 },
  { region: 'Ashanti', district: 'Amansie Central', community: 'Jacob', lat: 6.1583, lng: -1.9922 },
  { region: 'Western', district: 'Wassa East', community: 'Daboase', lat: 5.2818, lng: -1.8272 },
  { region: 'Western North', district: 'Sefwi Wiawso Municipal', community: 'Sefwi Wiawso', lat: 6.2146, lng: -2.4881 },
  { region: 'Eastern', district: 'Kwaebibirem Municipal', community: 'Kade', lat: 6.0919, lng: -0.8414 },
  { region: 'Ashanti', district: 'Adansi North', community: 'Fomena', lat: 6.2169, lng: -1.7015 },
]

const reportSeeds = [
  ['Water clarity concern near the community crossing', 'Water Pollution', 'Under Review', 81, 2, 'Residents have noticed a change in the appearance of water near a commonly used crossing. The observation is shared for assessment; no cause has been established.'],
  ['Fresh earthworks observed beside a small stream', 'Land Degradation', 'Submitted', 93, 1, 'A community member observed recent soil disturbance close to a seasonal stream and is requesting an assessment of possible runoff impacts.'],
  ['Tree cover change along an access track', 'Deforestation', 'Verified', 64, 3, 'A change in tree cover was reported along an established access track. An agency review recorded the observation and recommended a follow-up visit.'],
  ['Unusual sediment after rainfall', 'Water Pollution', 'Resolved', 121, 0, 'A resident noted increased sediment in a local waterway after heavy rainfall. Follow-up sampling was recorded and the case was closed with a public update.'],
  ['Night-time vehicle activity reported', 'Suspected Illegal Mining', 'Under Review', 55, 2, 'A report describes vehicle movement at night near a previously disturbed area. This is an unverified observation and requires independent review.'],
  ['Bank erosion observed near footpath', 'Land Degradation', 'Submitted', 43, 0, 'The riverbank appears to have receded near a community footpath. The report asks for a site assessment and safety guidance.'],
  ['Vegetation clearing near farm boundary', 'Deforestation', 'Verified', 34, 4, 'A farmer reported a patch of cleared vegetation near a farm boundary. Reviewers documented the location and shared restoration guidance.'],
  ['Community concern about water colour', 'Water Pollution', 'Under Review', 29, 1, 'A temporary colour change was observed in a small water channel. The observation has not been linked to a confirmed source.'],
  ['Possible excavation near an old access road', 'Suspected Illegal Mining', 'Submitted', 18, 2, 'A community report notes a newly disturbed patch near an old access road. The location is approximate and needs verification.'],
  ['Waste disposal near a drainage channel', 'Other Environmental Concerns', 'Resolved', 15, 5, 'Household and construction waste was reported beside a drainage channel. A local clean-up was documented in the follow-up.'],
  ['Runoff concern near a cultivated slope', 'Land Degradation', 'Under Review', 11, 0, 'A resident is concerned that recent ground disturbance may increase runoff toward nearby cultivated land. Assessment is pending.'],
  ['Community requests stream quality check', 'Water Pollution', 'Submitted', 6, 0, 'Residents requested a water quality check after noticing an unfamiliar odour. No measurements are available in this demonstration record.'],
]

export const seedReports = reportSeeds.map(([title, category, status, riskScore, age, description], index) => {
  const place = locations[index]
  const id = `ET-${String(2401 + index).padStart(5, '0')}`
  return {
    id,
    title,
    category,
    status,
    riskScore,
    description,
    ...place,
    observedAt: daysAgo(age + 1),
    createdAt: daysAgo(age),
    reporter: 'Community contributor',
    contact: '',
    evidence: index % 3 === 0 ? [] : [`https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=900&auto=format&fit=crop`],
    demonstration: true,
  }
})

export const seedComments = [
  { id: 'c-1', reportId: 'ET-02401', name: 'Ama K.', text: 'Thank you for sharing this. It would be helpful to know when a site visit is scheduled.', createdAt: daysAgo(1) },
  { id: 'c-2', reportId: 'ET-02401', name: 'Community member', text: 'We have also noticed the water looks different after heavy rain. Hope it can be checked.', createdAt: daysAgo(0) },
  { id: 'c-3', reportId: 'ET-02403', name: 'Kojo Mensah', text: 'Appreciate the update and the clear explanation of the follow-up.', createdAt: daysAgo(4) },
  { id: 'c-4', reportId: 'ET-02405', name: 'Nana B.', text: 'Please keep the community informed. This is close to a footpath used by children.', createdAt: daysAgo(2) },
]

export const seedCaseHistory = seedReports.map((report, index) => ({
  [report.id]: [
    { id: `${report.id}-h1`, type: 'submitted', status: 'Submitted', actor: 'Community contributor', note: 'Demonstration report submitted for review.', createdAt: report.createdAt },
    ...(report.status !== 'Submitted' ? [{
      id: `${report.id}-h2`,
      type: 'status',
      status: report.status,
      actor: 'Agency reviewer',
      note: report.status === 'Verified' ? 'Reviewed by an authorised agency user. This does not establish criminal responsibility.' : report.status === 'Resolved' ? 'Follow-up recorded and case marked resolved.' : 'Initial review started; further assessment may be required.',
      createdAt: daysAgo(Math.max(0, index * 2)),
    }] : []),
  ],
})).reduce((all, record) => Object.assign(all, record), {})

export const seedSites = [
  { id: 'ET-S01', name: 'Offin community station', region: 'Western', community: 'Dunkwa-on-Offin', lat: 5.9656, lng: -1.7798, status: 'Active', sensor: 'DEMO-WQ-014' },
  { id: 'ET-S02', name: 'Ankobra basin station', region: 'Western', community: 'Prestea', lat: 5.5752, lng: -2.0062, status: 'Active', sensor: 'DEMO-WQ-022' },
  { id: 'ET-S03', name: 'Birim field station', region: 'Eastern', community: 'Akwatia', lat: 6.0403, lng: -0.8024, status: 'Maintenance', sensor: 'DEMO-WQ-031' },
  { id: 'ET-S04', name: 'Tarkwa reference point', region: 'Western', community: 'Tarkwa', lat: 5.3038, lng: -1.9904, status: 'Active', sensor: 'DEMO-WQ-046' },
]

export const seedReadings = seedSites.flatMap((site, siteIndex) =>
  Array.from({ length: 10 }, (_, index) => {
    const day = (9 - index) * 7
    return {
      id: `${site.id}-R${index + 1}`,
      siteId: site.id,
      timestamp: daysAgo(day),
      turbidity: Number((11 + siteIndex * 3 + Math.sin(index * 0.8 + siteIndex) * 5 + index * 0.4).toFixed(1)),
      temperature: Number((25 + siteIndex * 0.6 + Math.cos(index * 0.7) * 1.4).toFixed(1)),
      ph: Number((6.8 + Math.sin(index + siteIndex) * 0.5).toFixed(1)),
      simulated: true,
    }
  }),
)

export const seedArticles = [
  { slug: 'mining-and-the-living-landscape', title: 'Mining and the living landscape: understanding the impacts', category: 'Land & Forests', author: 'EcoTrace Ghana Editorial', date: '2025-11-18', minutes: 6, image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1200&auto=format&fit=crop', excerpt: 'How changes to land cover can affect soils, forests and the communities that depend on them.', body: ['Landscapes are connected systems. When soil is disturbed, vegetation removed or waterways altered, the effects can reach far beyond the original site.', 'Understanding these changes takes careful observation and context. Seasonal rainfall, farming, road works and other activities may also influence what people see. Responsible reporting records the location, date and observable details without assuming a cause.', 'Community observations can help direct attention to places that may benefit from a closer look. They are a starting point for investigation, not a substitute for independent assessment.'] },
  { slug: 'why-water-quality-matters', title: 'Why water quality matters to every community', category: 'Water', author: 'EcoTrace Ghana Editorial', date: '2025-10-29', minutes: 5, image: 'https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?w=1200&auto=format&fit=crop', excerpt: 'A practical introduction to water observations, measurements and their limitations.', body: ['Water supports health, livelihoods and ecosystems. Clear communication about water observations helps communities and institutions decide when further assessment may be useful.', 'Colour, smell and clarity can prompt a question, but none can identify a contaminant on its own. Reliable conclusions require appropriate sampling, validated methods and a clear record of when and where measurements were taken.', 'If you notice a change, record what you observed and when. Avoid direct contact with water you believe may be unsafe and follow local public health guidance.'] },
  { slug: 'community-observation-to-action', title: 'From community observation to informed action', category: 'Community', author: 'EcoTrace Ghana Editorial', date: '2025-10-12', minutes: 4, image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&auto=format&fit=crop', excerpt: 'Small, well-documented observations can support transparent follow-up.', body: ['Good environmental reporting is specific, respectful and rooted in observable facts. A location, date and a concise description help reviewers understand what was seen.', 'Avoid identifying people or making accusations. A report is an allegation or observation until an authorised review establishes what can be confirmed.', 'Clear updates, including what is not yet known, build trust between communities and the people responsible for follow-up.'] },
  { slug: 'protecting-freshwater-resources', title: 'Protecting freshwater resources together', category: 'Water', author: 'EcoTrace Ghana Editorial', date: '2025-09-24', minutes: 7, image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&auto=format&fit=crop', excerpt: 'Ways communities and institutions can work together to care for freshwater.', body: ['Freshwater resources connect households, farms and habitats. Protecting them takes shared responsibility and reliable information.', 'Local knowledge can point to changes that deserve attention. Technical measurements can add useful context, but they must be collected and interpreted carefully.', 'Partnerships work best when observations, methods and limitations are shared clearly, and when communities can see how concerns are followed up.'] },
  { slug: 'forests-soils-and-resilience', title: 'Forests, soils and environmental resilience', category: 'Land & Forests', author: 'EcoTrace Ghana Editorial', date: '2025-09-05', minutes: 5, image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&auto=format&fit=crop', excerpt: 'Why healthy vegetation and soil can make a difference in changing conditions.', body: ['Vegetation and soil help regulate water movement, support biodiversity and sustain livelihoods. Disturbance can change these relationships, although the scale and duration of effects vary.', 'Restoration planning benefits from local knowledge and assessment of the underlying causes of change. A single image or observation rarely tells the full story.', 'Sharing careful, dated observations can help document change over time and support better-informed decisions.'] },
  { slug: 'reading-environmental-data-responsibly', title: 'Reading environmental data responsibly', category: 'Data & Monitoring', author: 'EcoTrace Ghana Editorial', date: '2025-08-16', minutes: 6, image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200&auto=format&fit=crop', excerpt: 'What timestamps, sensors and confidence can—and cannot—tell us.', body: ['Measurements need context. The instrument, method, calibration, sample location and timestamp all influence how a reading should be understood.', 'A monitoring trend is not proof of a cause. Weather, local conditions and instrument quality can all affect observed values. Missing or stale readings should be clearly identified.', 'Transparent data practices show both what is known and what remains uncertain, helping readers avoid overstating conclusions.'] },
]

export const seedActivities = [
  { id: 'a-1', reportId: 'ET-02403', type: 'status', actor: 'Agency reviewer', description: 'Report marked Verified after human review.', createdAt: daysAgo(3) },
  { id: 'a-2', reportId: 'ET-02404', type: 'status', actor: 'Agency reviewer', description: 'Follow-up recorded and case marked Resolved.', createdAt: daysAgo(7) },
]

export const seedData = {
  reports: seedReports,
  comments: seedComments,
  sites: seedSites,
  readings: seedReadings,
  articles: seedArticles,
  activities: seedActivities,
  caseHistory: seedCaseHistory,
  settings: { agencyName: 'Environmental Protection Agency — Demo Workspace', displayDensity: 'Comfortable' },
}
