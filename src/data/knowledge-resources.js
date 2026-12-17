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
  influenza: [
    { type: 'image', title: '流行性感冒识别图解', description: '用简图了解流感常见表现、传播特点和日常防护。', publisher: '广州市健康科普信息平台', referenceTitle: '流感还是感冒？全面解析与科学防治指南', image: '/media/diseases/influenza.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jktt/content/post_4240.html' },
    { type: 'video', title: '这么热的天气，流感病是怎么存活的', description: '广州市健康科普信息平台视频，介绍流感病毒与季节环境的关系。', publisher: '广州市健康科普信息平台', image: '/media/diseases/influenza.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_6238.html' }
  ],
  asthma: [
    { type: 'image', title: '支气管哮喘识别图解', description: '归纳喘息、胸闷、常见诱因和规范管理重点。', publisher: '中华医学会', referenceTitle: '哮喘如何防控？让我们一起学起来！', image: '/media/diseases/asthma.svg', url: 'https://www.cma.org.cn/art/2024/2/29/art_4584_55562.html' },
    { type: 'video', title: '有“哮”管理，顺畅呼吸', description: '广东省第二人民医院专家讲解哮喘管理与日常防护。', publisher: '广州市健康科普信息平台', image: '/media/diseases/asthma.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5956.html' }
  ],
  pneumonia: [
    { type: 'image', title: '肺炎与呼吸道感染图解', description: '帮助读者认识发热、咳嗽、气促等表现及需要关注的信号。', publisher: '新华网·中国疾病预防控制中心', referenceTitle: '近期，引起急性呼吸道感染的病毒容易趁虚而入，预防办法', image: '/media/diseases/pneumonia.svg', url: 'https://www2.xinhuanet.com/health/20261207/0e6972fcbdba45368837b2b24a9487c6/c.html' }
  ],
  hypertension: [
    { type: 'image', title: '高血压日常管理图解', description: '突出规范测量、持续记录、饮食和复诊管理。', publisher: '中国疾病预防控制中心', referenceTitle: '高血压患者饮食指南', image: '/media/diseases/hypertension.svg', url: 'https://www.chinacdc.cn/jkkp/mxfcrb/xxg/202612/t20261203_1843356.html' },
    { type: 'video', title: '健康之路：解码高血压', description: '央视《健康之路》中文视频，介绍高血压及生活方式风险。', publisher: '央视网', image: '/media/diseases/hypertension.svg', url: 'https://tv.cctv.com/2026/06/16/VIDEy697fX5LHMgu2jGl6jnT260616.shtml' }
  ],
  'diabetes-2': [
    { type: 'image', title: '2型糖尿病管理图解', description: '用简明图示了解血糖监测、生活管理和并发症关注点。', publisher: '广州市健康科普信息平台', referenceTitle: '控糖不迷路！糖尿病患者必备生活指南', image: '/media/diseases/diabetes-2.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jktt/content/post_4775.html' },
    { type: 'video', title: '食物红黑榜：糖尿病朋友应该怎么吃？', description: '广州市健康科普信息平台视频，介绍糖尿病饮食选择。', publisher: '广州市健康科普信息平台', image: '/media/diseases/diabetes-2.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5484.html' }
  ],
  gastroenteritis: [
    { type: 'image', title: '急性胃肠炎识别图解', description: '概览腹泻、呕吐、腹痛、补液和就医警示。', publisher: '中国疾病预防控制中心', referenceTitle: '为什么诺如病毒肠炎也称作“冬季呕吐疾病”', image: '/media/diseases/gastroenteritis.svg', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/202607/t20260731_1838524.html' },
    { type: 'video', title: '诺如病毒来袭，如何正确防治', description: '广州市健康科普信息平台视频，讲解常见胃肠道感染防护。', publisher: '广州市健康科普信息平台', image: '/media/diseases/gastroenteritis.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5380.html' }
  ],
  migraine: [
    { type: 'image', title: '偏头痛识别与管理图解', description: '概括反复头痛、伴随表现、诱因记录和就医评估。', publisher: '北京市卫生健康委员会', referenceTitle: '偏头痛：认知、应对与管理', image: '/media/diseases/migraine.svg', url: 'https://wjw.beijing.gov.cn/bmfw_20143/jkzs/jbzs/202505/t20250529_4101222.html' }
  ],
  stroke: [
    { type: 'image', title: '脑卒中快速识别图解', description: '突出面部、手臂和语言的突然变化，以及及时拨打120。', publisher: '广州市健康科普信息平台', referenceTitle: '手脚发麻、嘴歪说不出话？中风高发！有关知识要了解', image: '/media/diseases/stroke.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jktt/content/post_6284.html' },
    { type: 'video', title: '脑出血别慌，预警信号正确急救关键时用得上', description: '广州市健康科普信息平台视频，帮助认识脑血管急症警示信号。', publisher: '广州市健康科普信息平台', image: '/media/diseases/stroke.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_6403.html' }
  ],
  'common-cold': [
    { type: 'image', title: '普通感冒识别图解', description: '用简图概括鼻塞、流涕、咽痛等常见表现及日常护理。', publisher: '新华网·中国疾病预防控制中心', referenceTitle: '近期，引起急性呼吸道感染的病毒容易趁虚而入，预防办法', image: '/media/diseases/common-cold.svg', url: 'https://www2.xinhuanet.com/health/20261207/0e6972fcbdba45368837b2b24a9487c6/c.html' }
  ],
  norovirus: [
    { type: 'image', title: '诺如病毒感染图解', description: '突出呕吐腹泻、常见传播场景、手卫生和补液提醒。', publisher: '中国疾病预防控制中心', referenceTitle: '为什么诺如病毒肠炎也称作“冬季呕吐疾病”', image: '/media/diseases/norovirus.svg', url: 'https://www.chinacdc.cn/jkkp/crb/bcr/202607/t20260731_1838524.html' },
    { type: 'video', title: '诺如病毒来袭，如何正确防治', description: '广州市健康科普信息平台视频，介绍诺如病毒的传播与预防。', publisher: '广州市健康科普信息平台', image: '/media/diseases/norovirus.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jxsp/content/post_5380.html' }
  ],
  constipation: [
    { type: 'image', title: '便秘常见原因与管理图解', description: '概览排便困难、饮食纤维、饮水和活动等日常管理方向。', publisher: '中国医师协会肛肠分会', referenceTitle: '中国慢性便秘防治科普指南（2026，医务人员版）', image: '/media/diseases/constipation.svg', url: 'https://www.medsci.cn/guideline/show_article.do?id=a84b71c005529881' }
  ],
  gerd: [
    { type: 'image', title: '胃食管反流病图解', description: '用简图认识反酸、烧心、常见诱因和生活管理。', publisher: '中华中医药学会', referenceTitle: '胃食管反流病', image: '/media/diseases/gerd.svg', url: 'https://www.cacm.org.cn/spskl/item/?item_id=10012' }
  ],
  'coronary-disease': [
    { type: 'image', title: '冠心病风险与预防图解', description: '概览胸部不适、危险因素和长期管理方向。', publisher: '广州市健康科普信息平台', referenceTitle: '冠心病的预防宝典', image: '/media/diseases/coronary-disease.svg', url: 'https://kepu.wjw.gz.gov.cn/zs/content/post_1053.html' }
  ],
  'heart-failure': [
    { type: 'image', title: '心力衰竭识别与管理图解', description: '概览气促、水肿、体重观察和长期随访重点。', publisher: '中华医学会', referenceTitle: '慢性心衰的自我管理', image: '/media/diseases/heart-failure.svg', url: 'https://www.cma.org.cn/art/2025/2/24/art_4584_59826.html' }
  ],
  'heart-attack': [
    { type: 'image', title: '心肌梗死警示信号图解', description: '突出持续胸部不适、气短、冷汗和尽快求助。', publisher: '广州市健康科普信息平台', referenceTitle: '心脏健康必看：心梗不是“突然降临”，守住防线才是预防之道！', image: '/media/diseases/heart-attack.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jktt/content/mpost_6285.html' }
  ],
  epilepsy: [
    { type: 'image', title: '癫痫认识与发作求助图解', description: '概览发作表现、规范随访和需要及时求助的情形。', publisher: '广州市健康科普信息平台', referenceTitle: '国际癫痫关爱日，四肢抽搐、口吐白沫，癫痫发作还在掐人中？正确做法', image: '/media/diseases/epilepsy.svg', url: 'https://kepu.wjw.gz.gov.cn/zs/content/post_2481.html' }
  ],
  parkinsons: [
    { type: 'image', title: '帕金森病常见表现图解', description: '概览动作迟缓、震颤、肌强直及专科管理要点。', publisher: '中华医学会', referenceTitle: '你所知道或不知道的帕金森病', image: '/media/diseases/parkinsons.svg', url: 'https://www.cma.org.cn/art/2023/2/15/art_4584_49617.html' }
  ],
  measles: [
    { type: 'image', title: '麻疹识别与预防图解', description: '概览发热、出疹、传播和疫苗预防重点。', publisher: '中国疾病预防控制中心', referenceTitle: '关于麻疹，这些知识您要掌握', image: '/media/diseases/measles.svg', url: 'https://www.chinacdc.cn/jkkp/mygh/ymyf/202408/t20240824_295550.html' }
  ],
  chickenpox: [
    { type: 'image', title: '水痘识别与防护图解', description: '概览瘙痒性皮疹、传播特点和隔离防护意识。', publisher: '广州市健康科普信息平台', referenceTitle: '一文读懂水痘：从传播机制到科学应对，为孩子健康筑起防线', image: '/media/diseases/chickenpox.svg', url: 'https://kepu.wjw.gz.gov.cn/home/jktt/content/mpost_4139.html' }
  ],
  anaphylaxis: [
    { type: 'image', title: '严重过敏反应警示图解', description: '概览皮肤、呼吸和循环系统可能出现的急性警示表现。', publisher: '人民网·科普中国', referenceTitle: '过敏反应：一场免疫与神经系统之间的对话', image: '/media/diseases/anaphylaxis.svg', url: 'https://kpzg.people.com.cn/n1/2026/1015/c404214-40815267.html' }
  ]
}


Object.assign(itemResources, {
  'hand-hygiene': [{ type: 'article', title: '行动守护生命：手卫生是最简单、最有效的健康防线', description: '中国疾控中心介绍洗手与手消毒的基本知识及日常防护意义。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/hjjk/xdgr/202609/t20260904_1839829.html' }],
  'balanced-diet': [
    { type: 'article', title: '中国居民膳食指南2022：食物多样，合理搭配', description: '中国营养学会介绍平衡膳食的基本原则与日常实践。', publisher: '中国营养学会', url: 'https://dg.cnsoc.org/article/04/K7tlcs-UQh67DBC5XY1Jqw.html' },
    { type: 'article', title: '中国居民平衡膳食餐盘图示', description: '通过官方膳食餐盘图示了解不同食物类别的合理搭配。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkyj/mxfcrxjb2/jswj13947/202410/P020241010505258647825.pdf' }
  ],
  'rehab-basics': [
    { type: 'article', title: '科普：带你了解脑出血及康复', description: '中国康复医学会介绍康复介入时机、功能训练和日常生活能力恢复。', publisher: '中国康复医学会', url: 'https://www.carm.org.cn/kpgy/kpxc/art/2025/art_09ee13b3a4e14b70a4650fffb093f72f.html' },
    { type: 'article', title: '中国脑卒中康复指导规范', description: '国家卫生健康委员会发布的康复指导资料，涵盖运动、语言及日常生活能力康复。', publisher: '国家卫生健康委员会', url: 'https://www.nhc.gov.cn/wjw/c100175/202108/df1789a9ba174678b1979bc14117b58f/files/1645425839055_46009.pdf' }
  ],
  cpr: [
    { type: 'video', title: '新华网科普：心肺复苏与AED急救知识', description: '通过急救科普视频了解心脏骤停识别、心肺复苏和AED相关知识。', publisher: '新华网', url: 'https://www.xinhuanet.com/20260616/3e512b438035461e8758ce7b5164cd4d/c.html' },
    { type: 'article', title: '对患者实施有效的心肺复苏术并正确操作AED', description: '中国红十字基金会介绍心肺复苏与AED的科普知识。', publisher: '中国红十字基金会', url: 'https://www.crcf.org.cn/web/article.thtml?cid=18164' }
  ],
  aed: [
    { type: 'video', title: '新华网科普：敢用会用，AED才是真“神器”', description: '包含AED相关短视频，介绍设备使用认知与急救知识。', publisher: '新华网', url: 'https://www.xinhuanet.com/20260616/3e512b438035461e8758ce7b5164cd4d/c.html' },
    { type: 'article', title: '对患者实施有效的心肺复苏术并正确操作AED', description: '中国红十字基金会介绍AED的基本作用及相关科普知识。', publisher: '中国红十字基金会', url: 'https://www.crcf.org.cn/web/article.thtml?cid=18164' }
  ],
  'emergency-recognition': [
    { type: 'article', title: '防灾减灾救灾知识宣讲（急救）', description: '中国红十字志愿者平台介绍急救意识、常见急症识别和应急救护知识。', publisher: '中国红十字会', url: 'https://volunteer.redcross.org.cn/app/opp/view.php?id=ELI6BehoBs45J' },
    { type: 'article', title: '急救去哪学？专业途径教您掌握', description: '人民网介绍公众学习应急救护知识的正规途径。', publisher: '人民网', url: 'https://society.people.com.cn/n1/2025/0508/c1008-40475842.html' }
  ],
  'physical-activity': [
    { type: 'article', title: '中国公民健康素养：科学健身，贵在坚持', description: '政府发布的健康素养资料，介绍身体活动与科学健身的基本知识。', publisher: '中国政府网', url: 'https://www.gov.cn/lianbo/bumen/202405/P020240530783730074981.pdf' },
    { type: 'article', title: '中国居民膳食指南：身体活动与健康', description: '中国营养学会提供膳食、运动与健康相关科普资料。', publisher: '中国营养学会', url: 'https://dg.cnsoc.org/' }
  ],
  vaccination: [
    { type: 'article', title: '孩子的疫苗，可以晚几天打吗？权威解答', description: '中国疾控中心介绍免疫程序和预防接种相关常见问题。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkkp/mygh/ymyf/202612/t20261210_1843527.html' },
    { type: 'article', title: '2026年全国儿童预防接种日宣传活动通知', description: '国家疾控局介绍预防接种科普宣传重点和疫苗知识。', publisher: '国家疾病预防控制局', url: 'https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2042496566495186944.html' }
  ],
  'salt-reduction': [
    { type: 'article', title: '减盐核心信息', description: '中国疾控中心营养与健康所提供减盐科普资料。', publisher: '中国疾病预防控制中心营养与健康所', url: 'https://www.chinanutri.cn/xxzy/xxzycbcl/202209/P020220915485745849476.pdf' },
    { type: 'article', title: '家庭减盐行为指南', description: '介绍家庭采购、烹饪和就餐中的减盐原则。', publisher: '中国疾病预防控制中心', url: 'https://www.chinacdc.cn/jkyj/mxfcrxjb2/jswj13947/202410/P020241010502020673225.pdf' }
  ],
  'free-sugar': [
    { type: 'article', title: '中国居民膳食指南（2022）', description: '中国营养学会提供平衡膳食、食物选择和糖摄入管理相关科普资料。', publisher: '中国营养学会', url: 'https://dg.cnsoc.org/' },
    { type: 'article', title: '中国公民健康素养基本知识与技能', description: '国家卫生健康相关部门发布的健康素养资料，涵盖合理膳食与健康生活方式。', publisher: '中国政府网', url: 'https://www.gov.cn/lianbo/bumen/202405/P020240530783730074981.pdf' }
  ],
  'dietary-fibre': [
    { type: 'article', title: '如何摄入膳食纤维', description: '中华医学会介绍膳食纤维的食物来源、作用及合理摄入注意事项。', publisher: '中华医学会', url: 'https://www.cma.org.cn/art/2023/7/14/art_4584_51829.html' },
    { type: 'article', title: '膳食纤维——“特立独行”的营养素', description: '中华医学会科普介绍膳食纤维的基本知识。', publisher: '中华医学会', url: 'https://www.cma.org.cn/art/2023/7/14/art_4584_51828.html' }
  ],
  'stroke-rehab': [
    { type: 'article', title: '识别早一秒，康复效果好：脑卒中系列科普', description: '中国康复医学会介绍脑卒中识别及后续康复的重要性。', publisher: '中国康复医学会', url: 'https://www.thepaper.cn/newsDetail_forward_23546854' },
    { type: 'article', title: '中国脑卒中康复指导规范', description: '国家卫生健康委员会发布的脑卒中康复指导资料。', publisher: '国家卫生健康委员会', url: 'https://www.nhc.gov.cn/wjw/c100175/202108/df1789a9ba174678b1979bc14117b58f/files/1645425839055_46009.pdf' }
  ],
  'movement-rehab': [
    { type: 'article', title: '脑卒中患者居家康复训练', description: '中国康复医学会科普介绍居家运动功能康复的基本知识。', publisher: '中国康复医学会', url: 'https://m.thepaper.cn/newsDetail_forward_16439180' },
    { type: 'article', title: '中国脑卒中康复指导规范：运动功能康复', description: '国家卫生健康委员会提供运动功能康复相关指导资料。', publisher: '国家卫生健康委员会', url: 'https://www.nhc.gov.cn/wjw/c100175/202108/df1789a9ba174678b1979bc14117b58f/files/1645425839055_46009.pdf' }
  ],
  'communication-rehab': [
    { type: 'article', title: '中国脑卒中康复指导规范：失语症与构音障碍康复', description: '国家卫生健康委员会资料涵盖语言、沟通及吞咽等功能康复内容。', publisher: '国家卫生健康委员会', url: 'https://www.nhc.gov.cn/wjw/c100175/202108/df1789a9ba174678b1979bc14117b58f/files/1645425839055_46009.pdf' },
    { type: 'article', title: '科普：带你了解脑出血及康复', description: '中国康复医学会介绍脑血管疾病后的康复管理。', publisher: '中国康复医学会', url: 'https://www.carm.org.cn/kpgy/kpxc/art/2025/art_09ee13b3a4e14b70a4650fffb093f72f.html' }
  ],
  'bleeding-first-aid': [
    { type: 'video', title: '提升公众急救能力：超实用止血方法', description: '重庆市红十字会发布止血科普视频，介绍常见止血知识。', publisher: '重庆市红十字会', url: 'https://www.cqnews.net/app/content_1450874523990695936.html' },
    { type: 'article', title: '急救科普：如何正确止血？', description: '中国红十字会总会训练中心介绍创伤出血的基本科普知识。', publisher: '中国红十字会', url: 'https://m.thepaper.cn/newsDetail_forward_28192686' }
  ]
});

function dedupe(resources) {
  const seen = new Set()
  return resources.filter(item => {
    const key = item.url
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function getKnowledgeMedia(knowledgeId) {
  return (itemResources[knowledgeId] || []).filter(item => item.url).slice(0, 4)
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
