import { News, Report, Company, Achievement, Expert, Requirement, Event } from '@/types'

export const mockNews: News[] = [
  {
    id: '1',
    title: '激光工艺制备硅-石墨烯电池负极，2000次循环后容量保持率超98%',
    excerpt: '特拉维夫大学Fernando Patolsky教授团队开发了一种单步激光工艺，在常温大气条件下制备预锂化硅-石墨烯电池负极。该电极在5 A g⁻¹下经过2000次循环后容量保持率超过98%，提供超过1700 mAh g⁻¹的容量。',
    content: '这项突破性技术采用激光直接在常温大气环境下制备预锂化硅-石墨烯复合负极材料，解决了传统硅负极材料在充放电过程中体积膨胀导致的容量快速衰减问题。实验室测试显示，该电极在5 A g⁻¹的电流密度下经过2000次循环后，容量保持率超过98%，可提供超过1700 mAh g⁻¹的比容量，初始库伦效率高于97%。该工艺具有制备简单、成本低、环境友好等优点，为下一代高能量密度锂电池的商业化应用开辟了新路径。',
    author: 'Nanowerk',
    date: '2026-03-18',
    tags: ['电池', '石墨烯', '硅', '激光工艺', '锂电'],
    category: '科研突破',
    coverImage: ''
  },
  {
    id: '2',
    title: '双栅石墨烯晶体管使液体生物传感灵敏度提高20倍',
    excerpt: '宾夕法尼亚州立大学研究人员设计了一种新型场效应晶体管，在富含液体的环境中实现高灵敏度传感。传感器对化学和生物信号的灵敏度比传统设计高20倍。',
    content: '宾夕法尼亚州立大学的研究团队成功设计了一种新型双栅石墨烯场效应晶体管，能够在富含液体的环境中实现超高灵敏度传感。该传感器对多巴胺、血清素、IL-6和PFAS等化学和生物信号的检测灵敏度比传统设计高出20倍。这项技术突破为实时生物传感、环境监测和医疗诊断等领域带来了新的可能性，特别是在液体环境中的快速检测应用前景广阔。',
    author: 'Nanowerk',
    date: '2026-03-18',
    tags: ['传感器', '生物传感', '石墨烯', '晶体管'],
    category: '科研突破',
    coverImage: ''
  },
  {
    id: '3',
    title: 'Black Swan Graphene完成英国工厂产能扩张，年产能增至140吨以上',
    excerpt: 'Black Swan Graphene Inc. 完成其英国康塞特工厂的产能扩张，年产能从40吨增加到140吨以上。此次升级安装了GEA 3160 Ariete系统。',
    content: '加拿大石墨烯生产商Black Swan Graphene宣布已完成其英国康塞特工厂的产能扩张项目。通过安装先进的GEA 3160 Ariete生产系统，工厂的年产能从原来的40吨大幅提升至140吨以上，产能增长了超过250%。此次产能扩张将显著提升公司在石墨烯增强聚合物母粒（Graphene Enhanced Masterbatch）和GraphCore产品线方面的生产能力，满足全球市场对石墨烯材料不断增长的需求。',
    author: 'StockTitan',
    date: '2026-03-18',
    tags: ['产业化', '产能扩张', '石墨烯生产'],
    category: '产业动态',
    coverImage: ''
  },
  {
    id: '4',
    title: '氧化石墨烯量子点实现抑郁症生物标志物超灵敏传感',
    excerpt: '发表于《Biosensors and Bioelectronics》的研究报道，开发了一种基于氧化石墨烯量子点（GO-QDs）的电化学生物传感器，检测限低至0.6 nM。',
    content: '伊朗设拉子大学研究团队在《Biosensors and Bioelectronics》期刊发表重要研究，成功开发了一种基于氧化石墨烯量子点（GO-QDs）的电化学生物传感器，可以超高灵敏度检测血清中的抑郁症关键生物标志物——5-羟色胺（血清素）和皮质醇。研究团队在丝网印刷电极上修饰GO-QDs并功能化特异性适体，构建双靶标同步检测平台。实测结果显示：5-羟色胺检测限0.6 nM，皮质醇检测限1.2 nM，整个检测过程仅需15分钟，无需昂贵仪器，有望发展为便携式抑郁症辅助诊断工具。',
    author: 'Graphene-Info',
    date: '2026-03-16',
    tags: ['生物医学', '传感器', '氧化石墨烯', '量子点'],
    category: '科研突破',
    coverImage: ''
  },
  {
    id: '5',
    title: '厦大张荣院士团队：石墨烯/氮化镓界面自旋注入效率突破25%',
    excerpt: '厦门大学张荣院士领衔的宽禁带半导体团队在《Nature Communications》发表重要成果：实现室温下25%的自旋注入效率。',
    content: '厦门大学张荣院士领衔的宽禁带半导体团队在《Nature Communications》发表重要成果：通过精确调控石墨烯与氮化镓（GaN）的界面电荷转移和自旋轨道耦合，实现了室温下25%的自旋注入效率，刷新了氮化物半导体领域的自旋注入效率纪录。该突破的关键在于在石墨烯/GaN界面引入原子级平整的六方氮化硼（h-BN）隔离层，既消除了界面散射，又保留了石墨烯超长自旋弛豫时间的特性。实验采用非局域四端测量方法，在300K室温下获得高达320 μm的自旋扩散长度，比此前同类最优结果提升约4倍，为未来自旋场效应管器件奠定关键基础。',
    author: '新浪财经',
    date: '2026-03-16',
    tags: ['自旋电子学', 'Nature论文', '石墨烯', '氮化镓'],
    category: '科研突破',
    coverImage: ''
  },
  {
    id: '6',
    title: 'GMG THERMAL-XR®获美国EPA首次基础注册批准',
    excerpt: '澳大利亚GMG宣布，旗舰石墨烯热管理涂层产品THERMAL-XR®正式获得美国环境保护署的商业销售注册，成为全球首款获得EPA完整合规批准的石墨烯功能涂层。',
    content: '澳大利亚石墨烯制造集团（GMG, Graphene Manufacturing Group）3月16日宣布，旗舰石墨烯热管理涂层产品THERMAL-XR®正式获得美国环境保护署（EPA）的商业销售注册，成为全球首款获得EPA完整合规批准的石墨烯功能涂层产品，标志着石墨烯材料产品化进程迈入监管合规新阶段。EPA注册允许THERMAL-XR®在美国境内以涂层形式应用于工业设备、制冷系统和建筑设施的热管理，合规范围覆盖商业和工业用途。GMG表示将立即启动美国市场商务拓展，预计今年Q2开始规模交付。',
    author: 'Google News',
    date: '2026-03-16',
    tags: ['EPA监管', '石墨烯涂层', '热管理', '商业化'],
    category: '产业动态',
    coverImage: ''
  },
  {
    id: '7',
    title: 'Adisyn成立石墨烯雷达国防科技子公司，研发下一代低功耗雷达系统',
    excerpt: '澳大利亚科技公司Adisyn Ltd正式宣布成立全资国防科技子公司Adisyn Defense Technologies，专注于将石墨烯基纳米材料集成至雷达系统中。',
    content: '澳大利亚科技公司Adisyn Ltd正式宣布成立全资国防科技子公司Adisyn Defense Technologies，专注于将石墨烯基纳米材料集成至雷达系统和电磁感知设备中，开发新一代超薄、超轻量、低功耗军用雷达平台。子公司将依托Adisyn已取得突破的石墨烯天线技术——该技术通过将石墨烯喷墨印刷至柔性基底，制备出比传统铜天线轻约90%的宽频天线，且在Ka/Ku波段（军用主流频段）的辐射效率优于传统金属天线。目前已与澳大利亚国防部及两家北约国家国防承包商就概念验证项目展开谈判。',
    author: 'Graphene-Info',
    date: '2026-03-16',
    tags: ['国防雷达', '石墨烯天线', '国防科技'],
    category: '产业动态',
    coverImage: ''
  },
  {
    id: '8',
    title: '浙大高超团队主导：氧化石墨烯国际标准正式发布（IEC 62565-6-3）',
    excerpt: '国际电工委员会（IEC）正式发布石墨烯纳米材料国际标准IEC 62565-6-3，该标准由浙江大学高超教授团队主导制定。',
    content: '国际电工委员会（IEC）正式发布石墨烯纳米材料国际标准IEC 62565-6-3，该标准由浙江大学高超教授团队主导制定，是全球首个针对氧化石墨烯（GO）的综合性国际标准，填补了该领域长达十余年的国际标准空白。该标准系统规定了氧化石墨烯的术语定义、表征方法、质量要求及检测规范，为全球氧化石墨烯的生产、贸易和应用提供了统一的技术语言。高超教授团队历经5年国际协商，联合中、美、英、德、日、韩等12个国家专家共同起草完成。这是中国科学家在纳米材料国际标准领域取得的重要突破，将有力推动全球石墨烯产业的规范化发展，提升中国在全球石墨烯供应链中的话语权。',
    author: '腾讯新闻',
    date: '2026-03-17',
    tags: ['国际标准', '氧化石墨烯', 'IEC'],
    category: '政策标准',
    coverImage: ''
  },
  {
    id: '9',
    title: '国家石墨烯创新中心：中试平台撬动全产业链，推动石墨烯量产化落地',
    excerpt: '国家石墨烯创新中心（常州）发布2026年首季度工作进展报告，中心自主建设的石墨烯中试平台已累计完成超过32个企业技术攻关项目。',
    content: '国家石墨烯创新中心（常州）发布2026年首季度工作进展报告，中心自主建设的石墨烯中试平台已累计完成超过32个企业技术攻关项目，帮助12家中小企业实现石墨烯基材料的规模化生产突破，年产值转化超过4.7亿元。中心重点推进三大方向：石墨烯导热膜在消费电子散热领域的规模应用、石墨烯防腐涂料在海洋工程中的示范工程、以及石墨烯改性锂电池隔膜的量产技术。目前已与宁德时代、海洋化工研究院等头部企业签署战略合作协议。中心的核心价值在于打通"实验室—中试—量产"三级跨越的最后一公里，通过共享仪器设备、工艺诊断、可靠性测试等服务，大幅降低中小企业的创新成本。',
    author: '新浪财经',
    date: '2026-03-17',
    tags: ['产业化', '中试平台', '石墨烯量产'],
    category: '产业动态',
    coverImage: ''
  },
  {
    id: '10',
    title: '阳光激活石墨烯膜从卤水中高效回收电池级锂，能耗降低60%',
    excerpt: '发表于《自然·可持续发展》的最新研究揭示了一种利用太阳光激活氧化石墨烯（GO）膜，从盐湖卤水中高选择性提取锂离子的新技术。',
    content: '发表于《自然·可持续发展》的最新研究揭示了一种利用太阳光激活氧化石墨烯（GO）膜，从盐湖卤水中高选择性提取锂离子的新技术。该技术由澳大利亚蒙纳士大学联合中科院长春应用化学研究所共同开发。核心机制：在太阳光照射下，GO膜的光热效应在膜表面形成温度梯度，结合表面官能团对Li⁺的选择性配位，实现对Mg²⁺/Li⁺分离系数高达4500:1的超高选择性。相比传统蒸发池提锂，能耗降低约60%，提锂效率提升3倍，且无需外部电力驱动。这对解决全球锂资源紧缺问题具有重要意义——全球已探明的盐湖卤水中储存了约58%的可开采锂资源，但传统提取成本极高。',
    author: 'Graphene-Info',
    date: '2026-03-17',
    tags: ['储能', '锂提取', '石墨烯膜', '盐湖提锂'],
    category: '科研突破',
    coverImage: ''
  },
  {
    id: '11',
    title: '花生壳制备高质量石墨烯：农业废弃物变身先进功能材料新路径',
    excerpt: '澳大利亚科廷大学研究团队在《Carbon》期刊发表研究，成功以花生壳作为碳源，通过优化的化学气相沉积（CVD）工艺制备出高品质石墨烯。',
    content: '澳大利亚科廷大学研究团队在《Carbon》期刊发表研究，成功以花生壳作为碳源，通过优化的化学气相沉积（CVD）工艺，制备出导电性、结晶质量与商业级石墨烯相当的高品质单层/双层石墨烯薄膜。研究关键突破：利用花生壳中天然的碳水化合物（纤维素+木质素）组分，在特定热解条件下产生高纯碳源气体，避免了传统CVD工艺对甲烷等化石燃料的依赖。拉曼光谱测试显示，所得石墨烯的2D/G峰强比达到2.1（接近理想单层石墨烯的2.0），缺陷峰（D峰）极低，表明晶体质量优异。此方法每公斤花生壳可产出约0.8g高质量石墨烯，同时每吨花生壳可减少约1.2吨CO₂排放（相比直接焚烧），为农业废弃物的高值化利用提供了全新路径。',
    author: 'Sustainability Matters',
    date: '2026-03-17',
    tags: ['绿色制备', '农业废弃物', 'CVD工艺'],
    category: '科研突破',
    coverImage: ''
  },
  {
    id: '12',
    title: 'Holcim UK与金丝雀码头集团合作，探索石墨烯增强混凝土在超高层建筑中的应用',
    excerpt: '全球建材巨头Holcim UK与伦敦金丝雀码头集团签署合作备忘录，将共同评估在金丝雀码头未来建设项目中大规模使用石墨烯增强混凝土的可行性。',
    content: '全球建材巨头Holcim UK与伦敦金丝雀码头集团（Canary Wharf Group）签署合作备忘录，将共同评估在金丝雀码头未来建设项目中大规模使用石墨烯增强混凝土的可行性，这将是迄今为止规模最大的石墨烯混凝土实际工程应用测试。Holcim将提供其专利的EcoPath G®石墨烯混凝土配方，该配方通过在混凝土中添加极低剂量（约0.01%重量比）的功能化石墨烯片，可使混凝土抗压强度提升22-28%，水灰比降低15%，从而在保持强度的同时大幅减少水泥用量，降低碳排放。金丝雀码头将在其正在规划的新一批超高层商业楼宇中开展实地试验。',
    author: 'Graphene-Info',
    date: '2026-03-17',
    tags: ['建筑材料', '石墨烯混凝土', '超高层建筑'],
    category: '产业应用',
    coverImage: ''
  },
  {
    id: '13',
    title: 'GMG热管理涂层THERMAL-XR®再获美国EPA新批准，商业化提速',
    excerpt: '澳大利亚石墨烯制造集团（GMG）宣布，其旗舰产品THERMAL-XR®石墨烯热管理涂层获得美国环保署追加扩展应用批准。',
    content: '澳大利亚石墨烯制造集团（GMG, Graphene Manufacturing Group）宣布，其旗舰产品THERMAL-XR®石墨烯热管理涂层获得美国环保署（EPA）追加扩展应用批准，允许该产品在更广泛的工业设备、暖通空调（HVAC）系统及数据中心散热场景中商业销售。此次批准是GMG在3月16日首次获得EPA基础注册许可后的快速延伸，标志着THERMAL-XR®的合规销售范围已覆盖美国全境主要商业应用场景。该涂层可在金属或非金属表面形成单原子层厚度的石墨烯薄膜，实测导热效率提升可达30-45%，并具备防腐蚀特性。获得EPA的扩展批准意味着GMG可以立即向美国大型数据中心和工业客户提供THERMAL-XR®，这是商业化进程中的一个关键里程碑。',
    author: 'Graphene-Info',
    date: '2026-03-17',
    tags: ['EPA监管', '石墨烯涂层', '热管理'],
    category: '产业动态',
    coverImage: ''
  },
  {
    id: '14',
    title: 'HydroGraph分形石墨烯获EPA商业化许可，爆轰法制备路线打通市场准入',
    excerpt: '加拿大石墨烯公司HydroGraph Clean Power宣布其通过独特爆轰法制备的分形石墨烯正式获得EPA商业授权。',
    content: '加拿大石墨烯公司HydroGraph Clean Power宣布其通过独特爆轰法（Detonation Synthesis）制备的分形石墨烯（Fractal Graphene）正式获得EPA商业授权，可在美国市场销售并用于特定工业应用。HydroGraph是全球极少数获得此类许可的石墨烯制造商之一。爆轰法石墨烯的独特优势在于每次爆轰可在毫秒级时间内产生大量纳米尺度的三维分形碳结构（兼具石墨烯和富勒烯的特性），生产成本极低，且无需昂贵的CVD设备。该公司表示将重点拓展橡胶复合材料增强、电池导电剂、润滑油添加剂三大市场方向。获得EPA许可意味着美国市场的大门正式向HydroGraph打开，分形石墨烯在轮胎工业中的应用测试已经显示出令人振奋的结果。',
    author: 'Google News',
    date: '2026-03-16',
    tags: ['EPA监管', '爆轰法', '分形石墨烯'],
    category: '产业动态',
    coverImage: ''
  },
  {
    id: '15',
    title: 'Lyten收购Northvolt ReVolt锂硫电池回收工厂，加速锂硫体系产业化布局',
    excerpt: '美国石墨烯/锂硫电池公司Lyten宣布完成对已破产的瑞典电池制造商Northvolt旗下ReVolt电池回收工厂的收购。',
    content: '美国石墨烯/锂硫电池公司Lyten宣布完成对已破产的瑞典电池制造商Northvolt旗下ReVolt电池回收工厂的收购，工厂位于挪威奥斯陆近郊，拥有成熟的电池材料回收线和部分锂硫电池小批量生产设备。Lyten的锂硫电池以石墨烯/硫复合正极为核心，能量密度理论值高达500 Wh/kg（锂离子电池约250 Wh/kg），且不含钴、镍等稀缺金属，材料成本更低。此次收购将使Lyten在欧洲快速获得生产制造基地，加速进入航空航天和国防轻量化电池市场。公司表示工厂将在12个月内完成改造并投入Li-S电芯生产。ReVolt工厂让Lyten能够以极低的成本在欧洲建立制造和回收的完整闭环，石墨烯锂硫电池正在进入工程化阶段。',
    author: 'Graphene-Info',
    date: '2026-03-16',
    tags: ['储能电池', '锂硫电池', '石墨烯复合正极'],
    category: '产业动态',
    coverImage: ''
  },
  {
    id: '16',
    title: 'Hawkeye Bio获美国专利：GFET石墨烯场效应管生物传感器平台',
    excerpt: '美国初创公司Hawkeye Bio宣布获得美国专利商标局授权的核心专利，涵盖其石墨烯场效应管（GFET）生物传感器阵列平台的完整技术方案。',
    content: '美国初创公司Hawkeye Bio宣布获得美国专利商标局（USPTO）授权的核心专利，涵盖其石墨烯场效应管（GFET）生物传感器阵列平台的完整技术方案，用于无标记、实时、高通量检测病原体蛋白质和核酸。GFET传感器工作原理：将特异性探针（抗体/适体/CRISPR-Cas）共价功能化于石墨烯沟道表面，目标分子与探针结合后引发石墨烯表面电位变化，通过测量器件转移特性曲线（Dirac Point偏移）实现aM（阿托摩尔）级超灵敏检测，完全无需荧光标记或PCR扩增，可在5分钟内给出结果。Hawkeye Bio表示将首先针对流感、新冠变异株和败血症早期诊断推出商业产品。GFET代表了即时诊断（POC）的未来——芯片上的石墨烯可以直接"读出"血液中的病毒，就像晶体管读取信号一样直接。',
    author: 'Graphene-Info',
    date: '2026-03-16',
    tags: ['生物医学', 'GFET', '生物传感器', '专利'],
    category: '科研突破',
    coverImage: ''
  },
  {
    id: '17',
    title: '石墨烯纱线面料亮相中国国际纺织面辅料（春夏）博览会',
    excerpt: '2026中国国际纺织面辅料（春夏）博览会在上海开幕，多家企业携石墨烯功能性纱线和面料参展。',
    content: '2026中国国际纺织面辅料（春夏）博览会（Intertextile Shanghai）3月16日在上海国家会展中心开幕，多家企业携石墨烯功能性纱线和面料参展，成为本届展会最受瞩目的功能材料方向之一。其中，青岛纺联石墨烯科技展示了其量产的石墨烯/聚酯复合导电纱线，导电率稳定在10⁻³ S/cm量级，抗静电效果持久耐洗（超过100次洗涤后仍保留85%以上性能），已获得H&M、安踏等品牌的大规模采购订单；烯旺科技展出石墨烯远红外发热面料，在3.6V低电压下即可将体表温度提升约5-8°C，适用于智能发热服装和物理治疗设备。',
    author: '新华社',
    date: '2026-03-16',
    tags: ['纺织材料', '石墨烯纱线', '功能性面料'],
    category: '产业应用',
    coverImage: ''
  }
]

export const mockReports: Report[] = [
  {
    id: '1',
    title: '2024年中国新材料产业白皮书',
    description: '全面梳理中国新材料产业发展现状、存在问题及未来趋势，提供权威行业洞察。',
    publishDate: '2024-01-10',
    category: '综合报告',
    price: 2999,
    isFree: false,
    pages: 156,
    fileSize: '15.6MB'
  },
  {
    id: '2',
    title: '先进金属材料市场分析报告',
    description: '深入分析先进金属材料的市场规模、竞争格局和发展前景。',
    publishDate: '2024-01-05',
    category: '细分市场',
    price: 1999,
    isFree: false,
    pages: 98,
    fileSize: '9.8MB'
  },
  {
    id: '3',
    title: '新型复合材料技术发展报告',
    description: '详细介绍新型复合材料的技术路线、应用场景和产业化进程。',
    publishDate: '2024-01-01',
    category: '技术报告',
    isFree: true,
    pages: 76,
    fileSize: '7.6MB'
  },
  {
    id: '4',
    title: '高性能聚合物材料行业调研',
    description: '针对高性能聚合物材料的市场需求、技术特点和投资机会进行分析。',
    publishDate: '2023-12-25',
    category: '细分市场',
    price: 1599,
    isFree: false,
    pages: 112,
    fileSize: '11.2MB'
  },
  {
    id: '5',
    title: '新材料企业创新能力评价体系',
    description: '构建新材料企业创新能力评价指标体系，为行业评价提供参考。',
    publishDate: '2023-12-20',
    category: '研究报告',
    isFree: true,
    pages: 65,
    fileSize: '6.5MB'
  }
]

export const mockCompanies: Company[] = [
  {
    id: '1',
    name: '中科新材料科技有限公司',
    industry: '先进复合材料',
    scale: '大型企业',
    description: '专注于先进复合材料研发、生产和销售，产品广泛应用于航空航天、汽车、建筑等领域。',
    location: '北京',
    established: '2010',
    tags: ['高新技术企业', '专精特新', 'ISO9001认证'],
    field: '先进复合材料'
  },
  {
    id: '2',
    name: '华信纳米材料研究院',
    industry: '纳米材料',
    scale: '中型企业',
    description: '致力于纳米材料的研发和应用，在纳米涂层、纳米粉体等领域具有核心技术优势。',
    location: '上海',
    established: '2015',
    tags: ['科研院所', '技术领先', '产学研合作'],
    field: '纳米材料'
  },
  {
    id: '3',
    name: '绿色新材料集团',
    industry: '环保材料',
    scale: '大型企业',
    description: '专注于环保新材料的研发和生产，推动绿色制造和可持续发展。',
    location: '深圳',
    established: '2008',
    tags: ['绿色制造', '环保认证', '可持续发展'],
    field: '环保材料'
  },
  {
    id: '4',
    name: '精工特种材料有限公司',
    industry: '特种材料',
    scale: '中型企业',
    description: '专业生产和销售特种材料，产品包括高温合金、特种陶瓷等。',
    location: '苏州',
    established: '2012',
    tags: ['特种材料', '军工配套', '质量认证'],
    field: '特种材料'
  },
  {
    id: '5',
    name: '创新材料科技股份公司',
    industry: '功能材料',
    scale: '小型企业',
    description: '专注于功能材料的研发和应用，产品涵盖智能材料、传感材料等新兴领域。',
    location: '杭州',
    established: '2018',
    tags: ['创新型', '初创企业', '技术驱动'],
    field: '功能材料'
  },
  {
    id: '6',
    name: '环球新材料贸易公司',
    industry: '材料贸易',
    scale: '大型企业',
    description: '专业从事新材料进出口贸易，连接全球新材料供需双方。',
    location: '广州',
    established: '2005',
    tags: ['国际贸易', '供应链', '物流服务'],
    field: '材料贸易'
  }
]

export const mockAchievements: Achievement[] = [
  {
    id: '1',
    title: '高强度石墨烯复合材料制备技术',
    description: '成功研发出高强度石墨烯复合材料，抗拉强度达到国际领先水平。',
    type: '技术',
    organization: '中科新材料科技有限公司',
    date: '2024-01-05',
    status: '已认证',
    category: '复合材料',
    author: '中科新材料科技有限公司研发团队'
  },
  {
    id: '2',
    title: '一种新型纳米涂层材料的制备方法',
    description: '开发出一种环保型纳米涂层材料制备方法，获得国家发明专利授权。',
    type: '专利',
    organization: '华信纳米材料研究院',
    date: '2024-01-02',
    status: '已认证',
    category: '纳米材料',
    author: '华信纳米材料研究院'
  },
  {
    id: '3',
    title: '可降解生物基复合材料',
    description: '成功研制出可降解生物基复合材料，可用于环保包装领域。',
    type: '产品',
    organization: '绿色新材料集团',
    date: '2023-12-28',
    status: '已认证',
    category: '环保材料',
    author: '绿色新材料集团研发中心'
  },
  {
    id: '4',
    title: '耐高温陶瓷基复合材料',
    description: '开发出新型耐高温陶瓷基复合材料，可在1200℃环境下长期使用。',
    type: '技术',
    organization: '精工特种材料有限公司',
    date: '2023-12-20',
    status: '待认证',
    category: '特种材料',
    author: '精工特种材料有限公司'
  },
  {
    id: '5',
    title: '智能变色薄膜材料',
    description: '研发出智能变色薄膜材料，可根据环境温度自动调节透光率。',
    type: '产品',
    organization: '创新材料科技股份公司',
    date: '2023-12-15',
    status: '已认证',
    category: '功能材料',
    author: '创新材料科技股份公司'
  }
]

export const mockExperts: Expert[] = [
  {
    id: '1',
    name: '张志刚',
    title: '首席科学家',
    organization: '中科院材料研究所',
    expertise: ['石墨烯材料', '纳米技术', '复合材料'],
    bio: '博士生导师，享受国务院特殊津贴专家，从事新材料研究30年，发表论文200余篇。',
    rating: 5.0,
    description: '博士生导师，享受国务院特殊津贴专家，从事新材料研究30年，发表论文200余篇。',
    education: '清华大学材料科学与工程博士',
    experience: '30年',
    specialties: ['石墨烯材料', '纳米技术', '复合材料']
  },
  {
    id: '2',
    name: '李美玲',
    title: '技术总监',
    organization: '华信纳米材料研究院',
    expertise: ['纳米材料', '表面工程', '涂层技术'],
    bio: '国家"万人计划"专家，在纳米材料应用领域有突出贡献，拥有专利50余项。',
    rating: 4.9,
    description: '国家"万人计划"专家，在纳米材料应用领域有突出贡献，拥有专利50余项。',
    education: '上海交通大学材料科学博士',
    experience: '15年',
    specialties: ['纳米材料', '表面工程', '涂层技术']
  },
  {
    id: '3',
    name: '王建国',
    title: '高级工程师',
    organization: '中科新材料科技有限公司',
    expertise: ['复合材料', '结构材料', '材料检测'],
    bio: '拥有20年复合材料研发经验，主持多项国家级项目，获得国家科技进步奖。',
    rating: 4.8,
    description: '拥有20年复合材料研发经验，主持多项国家级项目，获得国家科技进步奖。',
    education: '北京科技大学材料工程硕士',
    experience: '20年',
    specialties: ['复合材料', '结构材料', '材料检测']
  },
  {
    id: '4',
    name: '陈思思',
    title: '研究员',
    organization: '绿色新材料集团',
    expertise: ['环保材料', '可降解材料', '绿色制造'],
    bio: '专注于环保新材料研究，在可降解材料领域有重要发现，发表论文100余篇。',
    rating: 4.7,
    description: '专注于环保新材料研究，在可降解材料领域有重要发现，发表论文100余篇。',
    education: '浙江大学高分子材料博士',
    experience: '12年',
    specialties: ['环保材料', '可降解材料', '绿色制造']
  },
  {
    id: '5',
    name: '刘伟',
    title: '教授',
    organization: '清华大学材料学院',
    expertise: ['功能材料', '智能材料', '材料设计'],
    bio: '长江学者特聘教授，在功能材料和智能材料领域有重要贡献，培养博士研究生50余名。',
    rating: 5.0,
    description: '长江学者特聘教授，在功能材料和智能材料领域有重要贡献，培养博士研究生50余名。',
    education: '清华大学材料科学与工程博士',
    experience: '18年',
    specialties: ['功能材料', '智能材料', '材料设计']
  }
]

export const mockRequirements: Requirement[] = [
  {
    id: '1',
    title: '采购高强度碳纤维复合材料',
    description: '我司需要采购一批高强度碳纤维复合材料，用于航空部件制造，年需求量约50吨。',
    category: '碳纤维',
    type: '需求',
    organization: '某航空航天公司',
    contact: '采购部',
    deadline: '2024-03-31',
    status: 'open',
    postDate: '2024-01-10'
  },
  {
    id: '2',
    title: '供应纳米银抗菌涂层材料',
    description: '我司专业生产纳米银抗菌涂层材料，可用于医疗器械、家居用品等领域。',
    category: '纳米材料',
    type: '供应',
    organization: '某纳米材料公司',
    contact: '销售部',
    status: 'open',
    postDate: '2024-01-08'
  },
  {
    id: '3',
    title: '寻求环保型保温材料合作',
    description: '我司研发了一款新型环保保温材料，寻找合作伙伴进行产业化推广。',
    category: '保温材料',
    type: '供应',
    organization: '某新材料公司',
    contact: '技术部',
    deadline: '2024-02-28',
    status: 'open',
    postDate: '2024-01-05'
  },
  {
    id: '4',
    title: '采购高性能工程塑料粒子',
    description: '需要采购一批高性能工程塑料粒子，用于汽车零部件生产。',
    category: '工程塑料',
    type: '需求',
    organization: '某汽车零部件公司',
    contact: '采购部',
    deadline: '2024-04-15',
    status: 'open',
    postDate: '2024-01-03'
  },
  {
    id: '5',
    title: '供应特种陶瓷材料',
    description: '专业生产特种陶瓷材料，包括氧化铝、氮化硅等，产品质量可靠。',
    category: '陶瓷材料',
    type: '供应',
    organization: '某陶瓷材料公司',
    contact: '销售部',
    status: 'open',
    postDate: '2024-01-01'
  },
  {
    id: '6',
    title: '寻求材料测试服务',
    description: '需要专业的材料测试机构为我司提供材料性能测试服务。',
    category: '测试服务',
    type: '需求',
    organization: '某材料公司',
    contact: '质检部',
    deadline: '2024-03-31',
    status: 'open',
    postDate: '2023-12-28'
  }
]

export const mockEvents: Event[] = [
  {
    id: '1',
    title: '2024中国新材料产业高峰论坛',
    description: '汇聚行业专家学者，探讨新材料产业发展趋势，分享前沿技术和创新成果。',
    date: '2024-03-15',
    location: '北京国际会议中心',
    type: '论坛',
    capacity: 500,
    registered: 326,
    price: 2980,
    isFree: false,
    participants: 326
  },
  {
    id: '2',
    title: '先进复合材料技术研讨会',
    description: '聚焦先进复合材料在航空航天、汽车等领域的应用，邀请知名专家做专题报告。',
    date: '2024-02-28',
    location: '上海展览中心',
    type: '研讨会',
    capacity: 200,
    registered: 145,
    price: 1680,
    isFree: false,
    participants: 145
  },
  {
    id: '3',
    title: '纳米材料应用技术培训',
    description: '面向企业技术人员，系统讲解纳米材料的制备、表征和应用技术。',
    date: '2024-03-20',
    location: '深圳科学馆',
    type: '培训',
    capacity: 50,
    registered: 38,
    price: 980,
    isFree: false,
    participants: 38
  },
  {
    id: '4',
    title: '2024国际新材料博览会',
    description: '展示全球最新新材料产品和技术，促进国际交流与合作。',
    date: '2024-04-10',
    location: '广州琶洲会展中心',
    type: '展览',
    capacity: 2000,
    registered: 1234,
    isFree: true,
    participants: 1234
  },
  {
    id: '5',
    title: '绿色新材料产业发展大会',
    description: '推动绿色新材料产业发展，探讨可持续发展路径。',
    date: '2024-03-25',
    location: '杭州国际博览中心',
    type: '会议',
    capacity: 300,
    registered: 198,
    price: 2280,
    isFree: false,
    participants: 198
  }
]

export const menuItems = [
  { label: '首页', path: '/' },
  { label: '关于我们', path: '/about' },
  { label: '行业资讯', path: '/news' },
  {
    label: '智库服务',
    path: '/think-tank',
    children: [
      { label: '行业报告', path: '/think-tank/reports' },
      { label: '企业库', path: '/think-tank/companies' },
      { label: '成果库', path: '/think-tank/achievements' },
      { label: '专家库', path: '/think-tank/experts' }
    ]
  },
  { label: '需求对接', path: '/requirements' },
  { label: '会议活动', path: '/events' },
  { label: '联系我们', path: '/contact' }
]

// 别名导出，方便搜索组件使用
export const newsData = mockNews
export const eventData = mockEvents
export const companyData = mockCompanies
export const expertData = mockExperts
export const achievementData = mockAchievements
