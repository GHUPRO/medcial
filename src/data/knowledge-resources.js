// 各知识小条目的延伸学习资源。图片为项目本地 SVG；视频和文章链接指向中国境内的卫生健康/公共科普网站。
const categoryResources = {
  d1: [
    { type: 'image', title: '科学就医与健康信息辨别示意图', description: '通过记录症状、核实权威来源和规范就医沟通，帮助理解健康信息。', publisher: '项目原创示意图', image: '/media/medical/health-literacy.svg', url: 'https://www.nhc.gov.cn/xcs/c100123/202404/c30d31cb877749ce94ce23d2c55ad973/files/1733220375762_77083.pdf' },
    { type: 'image', title: '科学就医与健康信息辨别示意图', description: '通过记录症状、核实权威来源和规范就医沟通，帮助理解健康信息。', publisher: '项目原创示意图', image: '/media/medical/health-literacy.svg', url: 'https://www.nhc.gov.cn/xcs/c100123/202404/c30d31cb877749ce94ce23d2c55ad973/files/1733220375762_77083.pdf' },
    { type: 'article', title: '中国公民健康素养——基本知识与技能', description: '国家卫生健康委发布的健康知识与基本技能资料，可用于常见疾病识别、健康检查和科学就医的延伸阅读。', publisher: '国家卫生健康委员会', url: 'https://www.nhc.gov.cn/xcs/c100123/202404/c30d31cb877749ce94ce23d2c55ad973/files/1733220375762_77083.pdf' }
  ],
  d2: [
    { type: 'image', title: '呼吸系统结构与日常防护示意图', description: '帮助认识鼻腔、气管、支气管和肺的基本关系；日常注意远离烟草烟雾、适度通风并按建议做好防护。', publisher: '项目原创示意图', image: '/media/medical/respiratory-system.svg', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/' },
    { type: 'article', title: '中国疾控中心传染病健康科普', description: '查看呼吸道传染病、流感等相关健康提示和预防建议。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/' }
  ],
  d3: [
    { type: 'image', title: '消化系统与日常照护示意图', description: '认识消化道主要部分，并关注规律进餐、饮食卫生和持续异常信号。', publisher: '项目原创示意图', image: '/media/medical/digestive-health.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5628.html' },
    { type: 'image', title: '消化系统与日常照护示意图', description: '认识消化道主要部分，并关注规律进餐、饮食卫生和持续异常信号。', publisher: '项目原创示意图', image: '/media/medical/digestive-health.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5628.html' },
    { type: 'video', title: '肠道健身房', description: '由广东省第二人民医院提供的肠道健康科普视频资源。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5628.html' },
    { type: 'video', title: '胆结石相关科普：你以为是胃痛？', description: '由南方医科大学珠江医院提供的胆结石健康科普视频资源。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5407.html' }
  ],
  d4: [
    { type: 'image', title: '心血管健康管理示意图', description: '把血压、血糖、血脂监测与生活方式管理结合起来，定期记录并按医嘱复诊。', publisher: '项目原创示意图', image: '/media/medical/cardiovascular-health.svg', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/xxg/202612/t20261203_1843356.html' },
    { type: 'video', title: '基层高血压患者健康管理科普视频', description: '包含血压平稳后能否停药、生活注意事项等主题，帮助理解高血压的长期管理。', publisher: '国家卫生健康委员会', url: 'https://www.nhc.gov.cn/jws/s3578/202010/2cc018d8384d474bb59fe862fdae930c.shtml' }
  ],
  d5: [
    { type: 'image', title: '脑卒中 FAST 早期识别示意图', description: '留意面部不对称、单侧手臂无力和言语异常；疑似卒中应立即拨打120。', publisher: '项目原创示意图', image: '/media/medical/stroke-fast.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_6403.html' },
    { type: 'video', title: '警惕你的大脑在发出预警', description: '由医疗机构专家参与制作的脑健康科普视频资源。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5579.html' }
  ],
  d6: [
    { type: 'image', title: '日常感染预防重点示意图', description: '概括手部卫生、环境通风及按建议接种疫苗等基本防护方向。', publisher: '项目原创示意图', image: '/media/medical/infection-prevention.svg', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/' },
    { type: 'image', title: '日常感染预防重点示意图', description: '概括手部卫生、环境通风及按建议接种疫苗等基本防护方向。', publisher: '项目原创示意图', image: '/media/medical/infection-prevention.svg', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/' },
    { type: 'article', title: '中国疾控中心传染病健康科普', description: '按病种查看传染病传播途径、预防和近期健康提示。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/' },
    { type: 'video', title: '起病急、传染性强：警惕手足口病', description: '面向公众介绍手足口病的常见表现与防控知识。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_6421.html' }
  ],
  d7: [
    { type: 'image', title: '慢性病长期管理流程示意图', description: '把指标监测、生活方式管理和定期复诊结合起来，具体计划遵循医嘱。', publisher: '项目原创示意图', image: '/media/medical/chronic-care.svg', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/xxg/' },
    { type: 'image', title: '慢性病长期管理流程示意图', description: '把指标监测、生活方式管理和定期复诊结合起来，具体计划遵循医嘱。', publisher: '项目原创示意图', image: '/media/medical/chronic-care.svg', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/xxg/' },
    { type: 'article', title: '慢性非传染性疾病健康科普', description: '包含心血管疾病、慢性呼吸道疾病、肥胖与代谢性疾病等主题。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/xxg/' },
    { type: 'video', title: '糖尿病患者的运动指南', description: '由社区卫生服务中心专业人员提供的慢性病运动科普视频；具体活动安排需结合个人健康情况。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5555.html' }
  ],
  d8: [
    { type: 'image', title: '危急重症危险信号示意图', description: '识别明显呼吸异常、意识异常和严重胸痛等情况，及时拨打120。', publisher: '项目原创示意图', image: '/media/medical/critical-warning.svg', url: 'https://www.nhc.gov.cn/xcs/c100123/202404/c30d31cb877749ce94ce23d2c55ad973/files/1733220375762_77083.pdf' },
    { type: 'image', title: '危急重症危险信号示意图', description: '识别明显呼吸异常、意识异常和严重胸痛等情况，及时拨打120。', publisher: '项目原创示意图', image: '/media/medical/critical-warning.svg', url: 'https://www.nhc.gov.cn/xcs/c100123/202404/c30d31cb877749ce94ce23d2c55ad973/files/1733220375762_77083.pdf' },
    { type: 'video', title: '脑出血别慌：预警信号与急救求助', description: '介绍脑出血危险信号及及时求助的重要性。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_6403.html' },
    { type: 'article', title: '中国公民健康素养——基本知识与技能', description: '可查阅突发健康问题识别及及时就医相关的基础知识。', publisher: '国家卫生健康委员会', url: 'https://www.nhc.gov.cn/xcs/c100123/202404/c30d31cb877749ce94ce23d2c55ad973/files/1733220375762_77083.pdf' }
  ],
  d9: [
    { type: 'image', title: '正确洗手步骤示意图', description: '提醒在餐前便后、外出返家后等情况清洁双手，重点清洁指缝、指尖和拇指。', publisher: '项目原创示意图', image: '/media/medical/hand-hygiene.svg', url: 'https://www.ndcpa.gov.cn/jbkzzx/c100040/common/content/content_1713796202614878208.html' },
    { type: 'article', title: '全球洗手日：干净的手，触手可及', description: '国家疾控局介绍洗手时机、基本要领和手部卫生的重要性。', publisher: '国家疾病预防控制局', url: 'https://www.ndcpa.gov.cn/jbkzzx/c100040/common/content/content_1713796202614878208.html' }
  ],
  d10: [
    { type: 'image', title: '均衡膳食结构示意图', description: '以食物多样和合理搭配为核心，帮助理解谷薯、蔬果、蛋白质食物及油盐糖的整体关系。', publisher: '项目原创示意图', image: '/media/medical/food-guide.svg', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/xxg/202612/t20261203_1843356.html' },
    { type: 'article', title: '高血压患者饮食指南', description: '中国疾控中心介绍减盐、食物搭配和日常饮食管理要点，可作为均衡膳食的延伸阅读。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/xxg/202612/t20261203_1843356.html' },
    { type: 'video', title: '食物红黑榜：糖尿病朋友应该怎么吃？', description: '由医疗机构专家参与制作的合理膳食科普视频，具体饮食方案应遵循个人诊疗建议。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5484.html' }
  ],
  d11: [
    { type: 'image', title: '康复管理流程示意图', description: '以专业评估、个体化目标、循序训练和随访反馈构成康复管理闭环。', publisher: '项目原创示意图', image: '/media/medical/rehab-plan.svg', url: 'https://www.nhc.gov.cn/wjw/c100175/202108/df1789a9ba174678b1979bc14117b58f/files/1645425839055_46009.pdf' },
    { type: 'article', title: '中国脑卒中康复指导规范', description: '国家卫生健康委发布的康复指导资料，涉及运动、语言、吞咽、认知和日常生活能力康复。', publisher: '国家卫生健康委员会', url: 'https://www.nhc.gov.cn/wjw/c100175/202108/df1789a9ba174678b1979bc14117b58f/files/1645425839055_46009.pdf' }
  ],
  d12: [
    { type: 'image', title: '心脏骤停公众应对流程示意图', description: '强调现场安全、呼叫120、取得AED并听从急救调度员及设备语音提示。', publisher: '项目原创示意图', image: '/media/medical/cpr-aed.svg', url: 'https://www.ynredcross.cn/ztysx/article.jsp?id=7433&itemId=185' },
    { type: 'video', title: '黄金4分钟：正确认识AED急救', description: '广州市健康科普信息平台的AED科普视频入口。实际操作应遵循设备语音和急救调度指导。', publisher: '广州市卫生健康委员会', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/' },
    { type: 'article', title: '健康教育之心肺复苏操作流程', description: '红十字会系统的心肺复苏公众健康教育资料。', publisher: '中国红十字会地方组织', url: 'https://www.ynredcross.cn/ztysx/article.jsp?id=7433&itemId=185' }
  ]
}

const itemResources = {
  influenza: [{ type: 'article', title: '流感防治8问8答', description: '中国疾控中心介绍流感疫苗、重点人群防护和流感季注意事项。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/202611/t20261104_1842705.html' }],
  'hand-foot-mouth': [{ type: 'article', title: '手足口病秋季防控要点', description: '中国疾控中心介绍手足口病传播特点及托幼机构、家庭防控措施。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/202611/t20261108_1842817.html' }],
  'covid-19': [{ type: 'article', title: '传染病健康科普与防护知识', description: '中国疾控中心传染病科普栏目，可按病种查看传播途径、常见表现及防护建议。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/' }],
  norovirus: [{ type: 'article', title: '传染病健康科普与防护知识', description: '中国疾控中心传染病科普栏目，可进一步查阅病毒性胃肠炎等疾病的防护知识。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/' }],
  hypertension: [{ type: 'article', title: '高血压患者饮食指南', description: '中国疾控中心介绍减盐、膳食搭配、运动及长期管理注意事项。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/xxg/202612/t20261203_1843356.html' }],
  'diabetes-2': [{ type: 'video', title: '糖尿病患者的运动指南', description: '了解慢性病日常活动管理；具体运动计划应先结合个人病情咨询医务人员。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5555.html' }],
  gallstones: [{ type: 'video', title: '你以为是胃痛？其实是胆结石在“捣乱”！', description: '由南方医科大学珠江医院提供的胆结石科普资源。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5407.html' }],
  'stroke-rehab': [{ type: 'article', title: '中国脑卒中康复指导规范', description: '专业康复团队可结合运动、语言、吞咽、认知和日常活动能力制定康复计划。', publisher: '国家卫生健康委员会', url: 'https://www.nhc.gov.cn/wjw/c100175/202108/df1789a9ba174678b1979bc14117b58f/files/1645425839055_46009.pdf' }],
  stroke: [{ type: 'video', title: '脑出血别慌：预警信号与急救求助', description: '科普突发脑出血的预警信号和及时急救的重要性。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_6403.html' }],
  cpr: [{ type: 'article', title: '健康教育之心肺复苏操作流程', description: '公众急救知识参考；学习心肺复苏应参加正规培训并听从急救调度员指引。', publisher: '中国红十字会地方组织', url: 'https://www.ynredcross.cn/ztysx/article.jsp?id=7433&itemId=185' }],
  aed: [{ type: 'video', title: '黄金4分钟：手把手教你正确使用AED急救', description: '了解AED的基本用途和公共急救准备；实际操作须遵循设备语音提示。', publisher: '广州市卫生健康委员会', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/' }]
}

function dedupe(resources) {
  const seen = new Set()
  return resources.filter(item => {
    const key = item.image || item.url
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function getKnowledgeResources(knowledgeId, categoryIds = []) {
  const selected = [
    ...(itemResources[knowledgeId] || []),
    ...categoryIds.flatMap(id => categoryResources[id] || [])
  ]
  return dedupe(selected).slice(0, 6)
}

export function getCategoryResources(categoryId) {
  return dedupe(categoryResources[categoryId] || []).slice(0, 4)
}
