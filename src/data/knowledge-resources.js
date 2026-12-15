// 参考资料统一使用中国境内可访问的中文科普页面；本地示意图不依赖外部图片服务器。
const categoryResources = {
  d1: [
    { type: 'image', title: '中国公民健康素养基本知识与技能', description: '国家卫生健康委员会发布的健康素养资料，介绍健康理念、基本知识和健康生活技能。', publisher: '国家卫生健康委员会', image: '/media/medical/health-literacy.svg', url: 'https://www.nhc.gov.cn/xcs/c100123/202404/c30d31cb877749ce94ce23d2c55ad973/files/1733220375762_77083.pdf' },
    { type: 'article', title: '中国疾病预防控制中心健康科普', description: '可按传染病、慢性病、营养与健康等栏目继续查阅中文科普内容。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/' }
  ],
  d2: [
    { type: 'image', title: '呼吸系统结构与日常防护示意图', description: '认识呼吸道基本结构，并了解呼吸道感染的常见表现和日常防护。', publisher: '新华网·中国疾病预防控制中心', referenceTitle: '近期，引起急性呼吸道感染的病毒容易趁虚而入，预防办法', image: '/media/medical/respiratory-system.svg', url: 'https://www2.xinhuanet.com/health/20261207/0e6972fcbdba45368837b2b24a9487c6/c.html' },
    { type: 'article', title: '哮喘如何防控？让我们一起学起来！', description: '中华医学会介绍哮喘的常见表现、诱发因素和长期管理要点。', publisher: '中华医学会', url: 'https://www.cma.org.cn/art/2024/2/29/art_4584_55562.html' },
    { type: 'article', title: '慢阻肺病科普宣传材料', description: '中国疾控中心介绍慢阻肺的早期表现、肺功能检查和健康管理。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/mxhx/202611/t20261104_1842700.html' }
  ],
  d3: [
    { type: 'image', title: '消化系统与日常照护示意图', description: '认识消化道主要部分，并关注饮食卫生、规律进餐和持续异常信号。', publisher: '中国疾病预防控制中心', referenceTitle: '为什么诺如病毒肠炎也称作“冬季呕吐疾病”', image: '/media/medical/digestive-health.svg', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/202607/t20260731_1838524.html' },
    { type: 'video', title: '你以为是胃痛？其实是胆结石在“捣乱”！', description: '广州市健康科普信息平台发布的胆结石主题科普内容。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5407.html' },
    { type: 'article', title: '为什么诺如病毒肠炎也称作“冬季呕吐疾病”', description: '中国疾控中心介绍诺如病毒胃肠炎的传播方式、常见表现和预防方法。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/202607/t20260731_1838524.html' }
  ],
  d4: [
    { type: 'image', title: '心血管健康管理示意图', description: '把血压监测、饮食调整和规范就医结合起来，建立长期健康管理意识。', publisher: '中国疾病预防控制中心', referenceTitle: '高血压患者饮食指南', image: '/media/medical/cardiovascular-health.svg', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/xxg/202612/t20261203_1843356.html' },
    { type: 'article', title: '高血压患者饮食指南', description: '中国疾控中心介绍减盐、膳食搭配和高血压日常管理要点。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/xxg/202612/t20261203_1843356.html' },
    { type: 'article', title: '时间就是心肌，时间就是生命', description: '中国疾控中心介绍心肌梗死的常见警示表现和及时求助的重要性。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/xxg/202411/t20241120_302729.html' }
  ],
  d5: [
    { type: 'image', title: '脑卒中早期识别示意图', description: '留意面部不对称、单侧肢体无力和言语异常；疑似卒中应立即拨打120。', publisher: '广州市健康科普信息平台', referenceTitle: '警惕你的大脑在发出预警', image: '/media/medical/stroke-fast.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5579.html' },
    { type: 'video', title: '警惕你的大脑在发出预警', description: '广州市健康科普信息平台发布的脑健康科普内容。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5579.html' },
    { type: 'article', title: '你所知道或不知道的帕金森病', description: '中华医学会介绍帕金森病的主要表现和日常健康管理知识。', publisher: '中华医学会', url: 'https://www.cma.org.cn/art/2023/2/15/art_4584_49617.html' }
  ],
  d6: [
    { type: 'image', title: '日常感染预防重点示意图', description: '概括手部卫生、环境清洁、通风及按建议接种疫苗等基本防护方向。', publisher: '中国疾病预防控制中心', referenceTitle: '行动守护生命——手卫生：最简单、最有效、最经济的健康防线', image: '/media/medical/infection-prevention.svg', url: 'https://www.chinacdc.cn/jkkp/hjjk/xdgr/202609/t20260904_1839829.html' },
    { type: 'article', title: '关于手足口病的8个常见误区，一次说清！', description: '中国疾控中心介绍手足口病表现、传播方式和预防重点。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/202511/t20251107_313353.html' },
    { type: 'article', title: '带你认识肺结核！', description: '中国疾控中心介绍肺结核的可疑症状、传播特点和规范治疗。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/crb/ycr/202409/t20240925_300846.html' },
    { type: 'article', title: '诺如病毒胃肠炎防控知识', description: '中国疾控中心介绍诺如病毒胃肠炎的传播与家庭、学校防护。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/202607/t20260731_1838524.html' }
  ],
  d7: [
    { type: 'image', title: '慢性病长期管理流程示意图', description: '把指标监测、生活方式管理和定期复诊结合起来，具体计划遵循医生建议。', publisher: '中国疾病预防控制中心', referenceTitle: '慢阻肺病科普宣传材料', image: '/media/medical/chronic-care.svg', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/mxhx/202611/t20261104_1842700.html' },
    { type: 'article', title: '慢阻肺病科普宣传材料', description: '了解慢性呼吸系统疾病的早期识别、肺功能检查和持续管理。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/mxhx/202611/t20261104_1842700.html' },
    { type: 'article', title: '高血压患者饮食指南', description: '了解减盐、膳食搭配和长期生活方式管理建议。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/xxg/202612/t20261203_1843356.html' }
  ],
  d8: [
    { type: 'image', title: '危急信号与及时求助示意图', description: '识别突发胸痛、呼吸困难、意识异常等警示信号，及时启动专业救援。', publisher: '广州市健康科普信息平台', referenceTitle: '脑出血别慌，预警信号正确急救关键时用得上', image: '/media/medical/critical-warning.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_6403.html' },
    { type: 'video', title: '脑出血别慌，预警信号正确急救关键时用得上', description: '广州市健康科普信息平台发布的脑出血警示与急救求助科普内容。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_6403.html' },
    { type: 'article', title: '时间就是心肌，时间就是生命', description: '了解急性胸痛的警示表现以及尽快寻求专业救治的重要性。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/xxg/202411/t20241120_302729.html' },
    { type: 'article', title: '又到过敏高发季，你知道过敏该怎么治疗吗？', description: '新华网转载科普中国内容，介绍过敏性疾病及严重过敏时的求助原则。', publisher: '新华网·科普中国', url: 'https://www.xinhuanet.com/science/20241111/cb60ececfa4041c5ba4630f6b9811eb4/c.html' }
  ],
  d9: [
    { type: 'image', title: '规范洗手与日常预防示意图', description: '通过规范洗手、环境清洁和适当防护降低常见感染传播风险。', publisher: '中国疾病预防控制中心', referenceTitle: '行动守护生命——手卫生：最简单、最有效、最经济的健康防线', image: '/media/medical/hand-hygiene.svg', url: 'https://www.chinacdc.cn/jkkp/hjjk/xdgr/202609/t20260904_1839829.html' },
    { type: 'article', title: '行动守护生命——手卫生：最简单、最有效、最经济的健康防线', description: '中国疾控中心介绍规范洗手步骤和常见手卫生误区。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/hjjk/xdgr/202609/t20260904_1839829.html' },
    { type: 'article', title: '预防接种宣传核心信息（2026年版）', description: '中国疾控中心介绍疫苗预防疾病的作用和接种安排的基本原则。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mygh/ztrxc/202604/t20260420_1835154.html' }
  ],
  d10: [
    { type: 'image', title: '均衡膳食结构示意图', description: '以食物多样和合理搭配为核心，理解谷薯、蔬果、蛋白质食物及油盐糖的整体关系。', publisher: '中国疾病预防控制中心', referenceTitle: '营养与健康科普', image: '/media/medical/food-guide.svg', url: 'https://www.chinacdc.cn/jkkp/yyjk/jbyy/202610/t20261010_1842151.html' },
    { type: 'article', title: '营养与健康科普', description: '中国疾控中心介绍日常饮食搭配、食物选择和健康生活方式。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/yyjk/jbyy/202610/t20261010_1842151.html' },
    { type: 'article', title: '家庭减盐行为指南', description: '了解烹调、调味品和预包装食品中的钠来源，以及家庭减盐的实用方法。', publisher: '全民健康生活方式行动', url: 'https://www.chinacdc.cn/jiankang121/gzdt/202306/t20230630_267498.html' },
    { type: 'video', title: '食物红黑榜：糖尿病朋友应该怎么吃？', description: '广州市健康科普信息平台发布的糖尿病饮食科普内容。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5484.html' }
  ],
  d11: [
    { type: 'image', title: '康复管理流程示意图', description: '以专业评估、个体化目标、循序训练和随访反馈构成康复管理过程。', publisher: '国家卫生健康委员会', referenceTitle: '中国脑卒中康复指导规范', image: '/media/medical/rehab-plan.svg', url: 'https://www.nhc.gov.cn/wjw/c100175/202108/df1789a9ba174678b1979bc14117b58f/files/1645425839055_46009.pdf' },
    { type: 'article', title: '中国脑卒中康复指导规范', description: '国家卫生健康委员会发布的康复资料，涉及运动、语言、吞咽、认知和日常生活能力康复。', publisher: '国家卫生健康委员会', url: 'https://www.nhc.gov.cn/wjw/c100175/202108/df1789a9ba174678b1979bc14117b58f/files/1645425839055_46009.pdf' }
  ],
  d12: [
    { type: 'image', title: '公众急救响应与AED示意图', description: '强调现场安全、呼叫120、取得AED并听从急救调度员及设备语音提示。', publisher: '国家卫生健康委员会', referenceTitle: '临床常用急救操作技术：心肺复苏', image: '/media/medical/cpr-aed.svg', url: 'https://www.nhc.gov.cn/wjw/s9494/201209/55876/files/1739782111619_63784.pdf' },
    { type: 'article', title: '临床常用急救操作技术：心肺复苏', description: '国家卫生健康委员会发布的心肺复苏技术规范文件，供了解相关专业标准。', publisher: '国家卫生健康委员会', url: 'https://www.nhc.gov.cn/wjw/s9494/201209/55876/files/1739782111619_63784.pdf' },
    { type: 'article', title: '暑期儿童青少年意外伤害之救护篇', description: '中国疾控中心介绍溺水、烫伤、异物和其他意外伤害的安全与求助知识。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/zlaz_14302/202508/t20250814_309304.html' },
    { type: 'article', title: '暑期儿童青少年意外伤害之救护篇', description: '中国疾控中心介绍溺水、烫伤、异物和其他意外伤害的安全与求助知识。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/zlaz_14302/202508/t20250814_309304.html' }
  ]
}

const itemResources = {
  influenza: [{ type: 'article', title: '近期，引起急性呼吸道感染的病毒容易趁虚而入，预防办法', description: '新华网转载中国疾控中心科普内容，介绍呼吸道感染的常见表现和防护措施。', publisher: '新华网·中国疾病预防控制中心', url: 'https://www2.xinhuanet.com/health/20261207/0e6972fcbdba45368837b2b24a9487c6/c.html' }],
  asthma: [{ type: 'article', title: '哮喘如何防控？让我们一起学起来！', description: '中华医学会介绍哮喘的诱发因素、日常管理和规范治疗。', publisher: '中华医学会', url: 'https://www.cma.org.cn/art/2024/2/29/art_4584_55562.html' }],
  copd: [{ type: 'article', title: '慢阻肺病科普宣传材料', description: '中国疾控中心介绍慢阻肺的识别和管理。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/mxhx/202611/t20261104_1842700.html' }],
  'pneumonia': [{ type: 'article', title: '近期急性呼吸道感染防护知识', description: '了解常见呼吸道感染及日常防护建议。', publisher: '新华网·中国疾病预防控制中心', url: 'https://www2.xinhuanet.com/health/20261207/0e6972fcbdba45368837b2b24a9487c6/c.html' }],
  'hand-foot-mouth': [{ type: 'article', title: '关于手足口病的8个常见误区，一次说清！', description: '中国疾控中心介绍手足口病的主要表现、传播与预防。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/202511/t20251107_313353.html' }],
  'covid-19': [{ type: 'article', title: '近期急性呼吸道感染防护知识', description: '中国疾控中心介绍呼吸道感染预防与日常防护。', publisher: '新华网·中国疾病预防控制中心', url: 'https://www2.xinhuanet.com/health/20261207/0e6972fcbdba45368837b2b24a9487c6/c.html' }],
  norovirus: [{ type: 'article', title: '为什么诺如病毒肠炎也称作“冬季呕吐疾病”', description: '中国疾控中心介绍诺如病毒胃肠炎传播特点和防控要点。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/202607/t20260731_1838524.html' }],
  hypertension: [{ type: 'article', title: '高血压患者饮食指南', description: '中国疾控中心介绍减盐、合理膳食与血压管理。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/xxg/202612/t20261203_1843356.html' }],
  'diabetes-2': [{ type: 'video', title: '食物红黑榜：糖尿病朋友应该怎么吃？', description: '广州市健康科普信息平台发布的饮食科普内容。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5484.html' }],
  gallstones: [{ type: 'video', title: '你以为是胃痛？其实是胆结石在“捣乱”！', description: '广州市健康科普信息平台发布的胆结石科普内容。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5407.html' }],
  stroke: [{ type: 'video', title: '脑出血别慌，预警信号正确急救关键时用得上', description: '广州市健康科普信息平台发布的脑卒中相关警示与求助知识。', publisher: '广州市健康科普信息平台', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_6403.html' }],
  'stroke-rehab': [{ type: 'article', title: '中国脑卒中康复指导规范', description: '国家卫生健康委员会发布的康复指导文件。', publisher: '国家卫生健康委员会', url: 'https://www.nhc.gov.cn/wjw/c100175/202108/df1789a9ba174678b1979bc14117b58f/files/1645425839055_46009.pdf' }],
  'tuberculosis': [{ type: 'article', title: '带你认识肺结核！', description: '中国疾控中心介绍肺结核的可疑症状和规范治疗。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/crb/ycr/202409/t20240925_300846.html' }],
  cpr: [{ type: 'article', title: '临床常用急救操作技术：心肺复苏', description: '国家卫生健康委员会发布的心肺复苏技术规范文件。', publisher: '国家卫生健康委员会', url: 'https://www.nhc.gov.cn/wjw/s9494/201209/55876/files/1739782111619_63784.pdf' }],
  aed: [{ type: 'article', title: '暑期儿童青少年意外伤害之救护篇', description: '中国疾控中心介绍溺水、烫伤、异物和其他意外伤害的安全与求助知识。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/zlaz_14302/202508/t20250814_309304.html' }]
}

function dedupe(resources) {
  const seen = new Set()
  return resources.filter(item => {
    const key = item.url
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
  return dedupe(selected).slice(0, 8)
}

export function getCategoryResources(categoryId) {
  return dedupe(categoryResources[categoryId] || []).slice(0, 6)
}
