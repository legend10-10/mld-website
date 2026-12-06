import { b, rt } from './helpers'

/**
 * Starting content, taken from the MLD Company Profile 2026 (English and Chinese).
 * Obvious typing errors in the Chinese source have been corrected; everything here
 * can be edited in the admin.
 */

export const images = {
  mark: { file: 'mld-mark.png', alt: b('MLD logo', 'MLD 标志') },
  lockup: { file: 'mld-lockup.png', alt: b('MLD Star Chain Cloud Technology (UK) Co., Ltd logo', 'MLD星链云科技（英国）有限公司标志') },
  solarHero: { file: 'solar-hero.jpg', alt: b('Solar panels and a wind turbine under a clear blue sky', '蓝天下的太阳能电池板与风力发电机') },
  londonCity: { file: 'london-city.jpg', alt: b('The City of London skyline at dusk', '黄昏时分的伦敦金融城天际线') },
  shanghai: { file: 'shanghai.jpg', alt: b('The Shanghai skyline along the Huangpu River', '黄浦江畔的上海天际线') },
  globalNetwork: { file: 'global-network.jpg', alt: b('The Earth from space with lines of light connecting cities', '从太空俯瞰地球，光线连接各大城市') },
  solarCity: { file: 'solar-city.jpg', alt: b('Solar panels among greenery in front of a modern city', '现代城市前绿植环绕的太阳能电池板') },
  offshoreWind: { file: 'offshore-wind.jpg', alt: b('An offshore wind farm stretching to the horizon', '延伸至海平线的海上风电场') },
  infrastructure: { file: 'infrastructure.jpg', alt: b('Aerial view of a motorway interchange surrounded by trees', '绿树环绕的高速公路立交桥鸟瞰图') },
  cloud: { file: 'cloud.jpg', alt: b('A green leaf on a circuit board', '电路板上的一片绿叶') },
  londonTelecom: { file: 'london-telecom.jpg', alt: b('A red telephone box in front of Big Ben, London', '伦敦大本钟前的红色电话亭') },
  connectedCity: { file: 'connected-city.jpg', alt: b('A city at night overlaid with network connections', '夜色中的城市与网络连接示意') },
  wastewater: { file: 'wastewater.jpg', alt: b('Aerial view of a wastewater treatment plant', '污水处理厂鸟瞰图') },
  ev: { file: 'ev-charging.jpg', alt: b('An electric car charging at a wall-mounted charger', '正在壁挂式充电桩充电的电动汽车') },
  towerBridge: { file: 'tower-bridge.jpg', alt: b('Tower Bridge, London, at night', '夜色中的伦敦塔桥') },
  solarPark: { file: 'solar-park.jpg', alt: b('Rows of solar panels in a park beside city buildings', '城市建筑旁成排的太阳能电池板') },
} as const

export type ImageKey = keyof typeof images

// ---------- Sectors ----------
export const sectors = [
  {
    slug: 'solar-energy',
    order: 1,
    image: 'solarPark' as ImageKey,
    title: b('Solar Power and Energy Storage', '太阳能与储能'),
    tagline: b('Leading the way in solar power', '引领太阳能领域'),
    summary: b(
      'Advanced solar energy solutions, from high-efficiency modules to integrated storage and smart charging.',
      '先进的太阳能解决方案，涵盖高效组件、集成储能与智能充电。',
    ),
    body: b(
      rt(`We’re pioneering advanced solar energy solutions, including high-efficiency P- and N-type modules, integrated solar storage, and smart charging systems.

Our intelligent systems combine clean solar power with battery storage and charging infrastructure, promoting energy independence and reducing fossil fuel reliance.`),
      rt(`我们致力于创新先进的太阳能解决方案，包括高效的P型和N型组件、集成太阳能储能系统和智能充电系统。

我们的智能系统将清洁的太阳能与电池储能和充电基础设施相结合，推动能源独立，减少对化石燃料的依赖。`),
    ),
    highlights: [
      { title: b('High-efficiency modules', '高效组件'), text: b('P-type and N-type photovoltaic modules.', 'P型与N型光伏组件。') },
      { title: b('Integrated storage', '集成储能'), text: b('Solar generation paired with battery storage.', '太阳能发电与电池储能相结合。') },
      { title: b('Smart charging', '智能充电'), text: b('Charging infrastructure powered by clean energy.', '由清洁能源驱动的充电基础设施。') },
    ],
  },
  {
    slug: 'infrastructure',
    order: 2,
    image: 'infrastructure' as ImageKey,
    gallery: ['offshoreWind'] as ImageKey[],
    title: b('Infrastructure Development', '基础设施建设'),
    tagline: b('Investing in a sustainable energy future', '投资于可持续能源的未来'),
    summary: b(
      'Building and upgrading national energy grids to integrate renewable energy and deliver reliable power.',
      '建设和升级国家电网，高效整合可再生能源，提供可靠电力。',
    ),
    body: b(
      rt(`We understand the crucial role of strong infrastructure in a green economy.

MLD is actively involved in building and upgrading national energy grids to efficiently integrate renewable energy sources and provide a reliable, sustainable power supply. Alongside the power sector, we pursue projects in healthcare and public infrastructure across Europe, the Americas and Africa.`),
      rt(`我们深知强大的基础设施在绿色经济中的关键作用。

MLD积极参与建设和升级国家电网，以高效整合可再生能源，并提供可靠、可持续的电力供应。除电力领域外，我们还在欧洲、美洲和非洲开展医疗保健及公共基础设施项目。`),
    ),
  },
  {
    slug: 'cloud-technology',
    order: 3,
    image: 'cloud' as ImageKey,
    title: b('Cloud Technology', '云科技'),
    tagline: b('Empowering green innovation with cloud technology', '以云技术赋能绿色创新'),
    summary: b(
      'Using the cloud to optimise resources, analyse energy data and help researchers share knowledge.',
      '利用云技术优化资源、分析能源数据，并助力研究人员共享知识。',
    ),
    body: b(
      rt(`Cloud technology is essential for optimising resources and fostering collaboration.

We’re harnessing the cloud to support green initiatives, such as data analysis for energy-efficient buildings and smart cities. Additionally, we’re providing a platform for researchers and developers to share knowledge and accelerate the development of sustainable solutions.`),
      rt(`云技术在优化资源和促进协作方面至关重要。

我们利用云技术支持绿色项目，如能源高效建筑和智慧城市的数据分析。此外，我们还为研究人员和开发者提供平台，以共享知识，加速可持续解决方案的开发。`),
    ),
  },
  {
    slug: 'telecommunications',
    order: 4,
    image: 'londonTelecom' as ImageKey,
    gallery: ['connectedCity'] as ImageKey[],
    title: b('Telecommunications', '网络通讯'),
    tagline: b('MP Express Telecom, serving London since 2012', 'MP Express Telecom，自2012年起服务伦敦'),
    summary: b(
      'A long-established international communications network serving the Chinese community in the UK.',
      '历史悠久的国际通信网络公司，长期服务在英华人社区。',
    ),
    body: b(
      rt(`Our family-owned business, with branches in central London, is a long-established international communications (IC) network company that has served the Chinese community for many years.

Officially registered as **MP EXPRESS TELECOM LIMITED**, the company was founded on 3 April 2012 by Mr Zhang Min, who currently serves as its Chairman and Chief Executive Officer. MP began as a joint venture with Jewish partners, creating our international IP card brand. As a long-standing Chinese telecom company in London, we have evolved with the global digital age.

## Operations

MP Express Telecom (MPET) is an international telecommunications provider with partnerships with major operators worldwide, including Vodafone, O2, EE, Three, Lebara, Lyca, Giffgaff, China Telecom, China Unicom and China Mobile. We offer seamless international network communication services for Chinese business professionals and students in the UK, providing convenient, language-friendly solutions.`),
      rt(`我们的家族企业在伦敦市中心设有分支，是一家历史悠久的国际通信网络公司，长期为华人社区服务。

公司正式注册为 **MP EXPRESS TELECOM LIMITED**，于2012年4月3日由张敏先生创立。目前，张先生担任公司董事长兼首席执行官（CEO）。MP初期是与犹太合作伙伴合资创建的国际IP卡品牌。作为伦敦一家历史悠久的中国电信公司，我们与全球数字化时代共同发展。

## 业务概述

MP Express Telecom（MPET）是一家国际电信服务提供商，与全球主要运营商建立了合作伙伴关系，包括Vodafone、O2、EE、Three、Lebara、Lyca、Giffgaff、中国电信、中国联通和中国移动。我们为在英国的中国商务人士和学生提供无缝的国际网络通信服务，提供方便、语言友好的解决方案。`),
    ),
  },
  {
    slug: 'wastewater-ecosystems',
    order: 5,
    image: 'wastewater' as ImageKey,
    title: b('Wastewater Treatment and Ecosystem Restoration', '废水处理与生态系统恢复'),
    tagline: b('Protecting our planet', '保护我们的星球'),
    summary: b(
      'Wastewater treatment technology for cleaner water, and restoration projects that protect biodiversity.',
      '以废水处理技术守护清洁水源，以生态修复项目保护生物多样性。',
    ),
    body: b(
      rt(`We believe in a healthy environment for a sustainable future.

MLD is at the forefront of wastewater treatment technology, ensuring cleaner water resources and preventing pollution. We’re also committed to ecosystem restoration projects, promoting biodiversity and fostering a harmonious relationship between human development and nature.`),
      rt(`我们相信健康的环境是可持续未来的基础。

MLD在废水处理技术上处于领先地位，确保水资源的清洁并防止污染。我们还致力于促进生态系统修复项目，促进生物多样性，推动人类发展与自然之间的和谐共存。`),
    ),
  },
  {
    slug: 'electric-vehicles',
    order: 6,
    image: 'ev' as ImageKey,
    title: b('Electric Vehicles and Smart Mobility', '电动汽车与智能出行'),
    tagline: b('Driving a cleaner future', '推动更清洁的未来'),
    summary: b(
      'Charging infrastructure and smart mobility that work hand in hand with renewable energy.',
      '与可再生能源相融合的充电基础设施与智能出行方案。',
    ),
    body: b(
      rt(`Transportation is a major source of greenhouse gas emissions.

MLD is actively promoting electric vehicles (EVs) by developing supporting infrastructure and raising awareness. We envision a future with smart mobility solutions that integrate seamlessly with renewable energy, reducing our carbon footprint and creating cleaner cities.`),
      rt(`交通是温室气体排放的主要来源。

MLD积极推动电动汽车（EV）的发展，致力于构建配套基础设施并提升公众意识。我们展望一个智能出行与可再生能源无缝融合的未来，减少碳足迹，打造更清洁的城市。`),
    ),
  },
]

// ---------- Reusable copy ----------
export const ceoQuote = {
  blockType: 'quote',
  quote: b(
    'With the UK’s advanced high-tech industry, overseas Chinese businesspeople should seize the opportunity of China’s current industrial upgrading and development, leveraging their unique role to promote cooperation between China and the UK in the high-tech sector.',
    '英国高新技术产业发达，侨商应抓住中国当前产业升级发展的机遇，发挥侨商作用，推动中英两国在高新技术领域的对接合作。',
  ),
  author: b('Zhang Min', '张敏'),
  role: b('Chief Executive Officer', '首席执行官'),
  tone: 'default',
}

export const aboutIntro = b(
  rt(`MLD Star Chain Cloud Technology (UK) Co., Ltd is a UK-based company dedicated to sustainable technology solutions. Founded in 2022, we connect the UK, China and global partners to tackle climate change and environmental issues, with particular emphasis on cooperation with developing countries and regions.

As overseas Chinese entrepreneurs, we are dedicated to showcasing Chinese technological innovations and products on the global stage, helping them gain recognition and success in international markets.`),
  rt(`MLD星链云科技（英国）有限公司是一家总部位于英国的公司，致力于可持续技术解决方案。公司成立于2022年，我们连接英国、中国及全球合作伙伴，共同应对气候变化和环境问题，尤其重视与发展中国家和地区的合作。

作为海外华商，我们致力于在全球舞台上展示中国的技术创新和产品，帮助它们在国际市场上获得认可和成功。`),
)

export const africaText = b(
  'We are currently carrying out energy and infrastructure cooperation projects with several African countries, and some projects have already been successfully completed.',
  '目前，我们正与非洲多国开展能源及基础设施合作项目，部分项目已圆满完成。',
)
