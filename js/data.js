window.STEEL_DATA = {
  longRoute: [
    "coking",
    "sintering",
    "pelletizing",
    "blast-furnace",
    "hot-metal",
    "bof",
    "refining",
    "casting"
  ],
  shortRoute: ["eaf", "refining", "casting"],
  stages: [
    {
      id: "coking",
      name: "焦化",
      en: "Coking",
      short: "煤炼成焦炭",
      group: "铁前",
      purpose: "把炼焦煤干馏 Carbonization 成高炉用的冶金焦 Metallurgical Coke，同时回收煤气和化工产品。焦炭在高炉 Blast Furnace 里同时做热源、还原剂和料柱骨架。",
      images: [
        {
          src: "img/coke-oven.jpg",
          name: "焦炉",
          en: "Coke Oven",
          kind: "photo",
          note: "历史焦炉炉组。一排炭化室并排，煤在隔绝空气的炉室里干馏成焦炭。",
          credit: "照片 Photo：Dr.Ing. Heinrich Hoffmann，Wikimedia Commons，CC BY 3.0。本课使用缩小图。",
          source: "https://commons.wikimedia.org/wiki/File:Koksofenbatterie_hh.jpg"
        }
      ],
      choices: [
        "顶装焦炉 Coke Oven 从炉顶装煤，要求煤的黏结性较好；捣固焦炉把煤饼从机侧推入，可多用弱黏结煤，但装煤烟尘更难治。",
        "湿熄焦 Wet Quenching 喷水降温，设备简单，但红焦热量散失、焦炭水分偏高。干熄焦 CDQ 用惰性气体循环换热并回收蒸汽，焦炭质量更好，投资和系统复杂度更高。"
      ],
      steps: [
        {
          id: "prepare",
          name: "备煤",
          en: "Coal Preparation",
          purpose: "把不同牌号的洗精煤配成稳定的装炉煤，并粉碎到合适细度。",
          changes: [
            "物料：多种炼焦煤变成一支配合煤。",
            "状态：块煤被粉碎，水分和细度趋于均匀。",
            "成分：灰分、硫分、挥发分和黏结性被配到目标范围，单种煤的缺点被互相补上。"
          ],
          equipment: [
            "煤场 Coal Yard：分开存放各牌号洗精煤。",
            "配煤槽 Coal Blending Bins：按比例给出各煤种。",
            "粉碎机 Crusher：控制装炉煤细度。",
            "煤塔 Coal Tower：给焦炉 Coke Oven 留出十几小时用料缓冲。"
          ],
          temps: []
        },
        {
          id: "carbonize",
          name: "装煤与干馏",
          en: "Charging and Carbonization",
          purpose: "在隔绝空气的炭化室里把煤加热分解，得到红焦和荒煤气。",
          changes: [
            "物料：装炉煤变成焦饼，挥发分变成荒煤气 Raw Coke Oven Gas、焦油等。",
            "状态：煤先软化熔融，再固化收缩成块状焦炭。",
            "成分：固定碳和灰分留在焦炭里，氢、甲烷等进入煤气。"
          ],
          equipment: [
            "焦炉 Coke Oven 炭化室 Coking Chamber：干馏反应器。",
            "燃烧室 Combustion Chamber 和蓄热室 Regenerator：隔墙供热，并回收废气余热。",
            "装煤车 Charging Car：把煤装入炭化室并配合平煤。"
          ],
          temps: ["燃烧室约 1300–1350℃", "焦饼中心成熟约 950–1050℃"]
        },
        {
          id: "quench",
          name: "推焦与熄焦",
          en: "Pushing and Quenching",
          purpose: "把成熟的红焦推出炭化室，并迅速冷却，避免焦炭在空气中烧掉。",
          changes: [
            "物料：红焦变成冷焦。",
            "状态：焦炭从约 1000℃ 降到可运输、可筛分的温度。",
            "成分：干熄时水分很低；湿熄后焦炭带有一定水分。"
          ],
          equipment: [
            "推焦机 Pusher、拦焦机 Coke Guide、熄焦车 Quench Car：开门、推焦、导焦、接焦。",
            "湿熄焦塔 Wet Quench Tower：喷水冷却。",
            "干熄炉和干熄焦锅炉：惰性气体循环冷却并回收蒸汽。"
          ],
          temps: ["红焦推出时约 1000℃"]
        },
        {
          id: "screen",
          name: "筛分与焦处理",
          en: "Screening and Coke Handling",
          purpose: "按粒度把焦炭分成高炉能用的冶金焦和小块焦、焦粉。",
          changes: [
            "物料：混合焦炭分成不同粒级。",
            "状态：大块冶金焦送高炉，碎焦可供烧结等用户。",
            "成分：化学成分基本不变，变化的是粒度和粉末含量。"
          ],
          equipment: [
            "晾焦台 Coke Wharf：继续冷却并缓冲。",
            "焦炭筛 Coke Screen：分出冶金焦、焦丁和焦粉。"
          ],
          temps: []
        },
        {
          id: "gas",
          name: "煤气净化",
          en: "Gas Cleaning",
          purpose: "把荒煤气变成净煤气，并回收焦油、粗苯、氨和硫。",
          changes: [
            "物料：荒煤气分成净煤气和化工产品。",
            "状态：高温煤气被冷却，焦油雾和水汽被分离。",
            "成分：焦油、苯、氨、硫化氢被逐级脱除。"
          ],
          equipment: [
            "上升管 Ascension Pipe：把荒煤气引出炭化室。",
            "集气管 Collecting Main：用循环氨水急冷荒煤气。",
            "初冷器 Primary Cooler、电捕焦油器 Tar Precipitator：继续降温和捕焦油。",
            "化产回收装置 Byproduct Recovery：脱硫、脱氨、脱苯，并回收化工产品。"
          ],
          temps: ["荒煤气离开炭化室约 700℃", "集气管急冷后约 90℃"]
        }
      ]
    },
    {
      id: "sintering",
      name: "烧结",
      en: "Sintering",
      short: "矿粉烧成块",
      group: "铁前",
      purpose: "把铁矿粉、熔剂、燃料和部分含铁杂料烧结成块，给高炉提供成分稳定、强度和还原性合格的人造富矿烧结矿 Sinter。",
      images: [
        {
          src: "img/sinter-machine.jpg",
          name: "烧结机",
          en: "Sinter Machine",
          kind: "photo",
          note: "抽风带式烧结机。料层在台车上向前移动，点火后靠抽风把燃烧带向下推进。",
          credit: "照片 Photo：Vyacheslav Bukharov，Wikimedia Commons，CC BY-SA 4.0。本课使用缩小图。",
          source: "https://commons.wikimedia.org/wiki/File:ZSMK_sinter_plant.jpg"
        }
      ],
      choices: [
        "大中型钢厂主流是抽风带式烧结机 Dwight-Lloyd Sinter Machine：连续、产量大、原料适应性强。环式烧结机只适合小型装置。",
        "冷却常用环冷机 Circular Cooler 或带冷机。冷却方式不改变烧结原理，但决定成品温度和余热能否回收。"
      ],
      steps: [
        {
          id: "mix",
          name: "配料与混合制粒",
          en: "Proportioning and Granulation",
          purpose: "按比例配好矿粉、熔剂、燃料和返矿，再混匀、加水、造成小球。",
          changes: [
            "物料：多种粉料变成成分均匀的混合料。",
            "状态：细粉黏成小球，料层透气性变好。",
            "成分：碱度 Basicity、燃料配比和含铁品位在这一步定下来。"
          ],
          equipment: [
            "配料仓与皮带秤 Proportioning Bins and Belt Weigher：按比例给料。",
            "一次圆筒混合机 Mixing Drum：混匀并加水。",
            "二次圆筒混合机：制粒 Granulation。"
          ],
          temps: []
        },
        {
          id: "burn",
          name: "布料点火与抽风烧结",
          en: "Charging, Ignition and Downdraft Sintering",
          purpose: "把混合料铺上台车，点燃表层燃料，靠抽风让燃烧带自上而下走完。",
          changes: [
            "物料：混合料变成烧结饼。",
            "状态：部分颗粒表面熔化，冷却后液相把矿粉黏成多孔块。",
            "成分：高碱度烧结矿中容易生成还原性较好的铁酸钙。"
          ],
          equipment: [
            "铺底料装置 Hearth Layer：先铺一层成品小块，保护台车篦条。",
            "布料机：把混合料铺到规定厚度。",
            "点火炉 Ignition Furnace：点燃料层表面。",
            "主抽风机 Main Exhaust Fan：让空气自上而下穿过料层。",
            "带式烧结机 Sinter Strand：台车循环运行，机尾卸矿。"
          ],
          temps: ["点火约 1050–1250℃", "燃烧带约 1300±50℃"]
        },
        {
          id: "finish",
          name: "破碎冷却与整粒",
          en: "Crushing, Cooling and Sizing",
          purpose: "把烧结饼破碎、冷却、筛分，得到高炉可用的成品烧结矿，返矿回到配料。",
          changes: [
            "物料：热烧结饼变成分级后的成品和返矿 Return Fines。",
            "状态：温度降到可以皮带运输。",
            "成分：化学成分基本不变，粉末被筛掉。"
          ],
          equipment: [
            "单辊破碎机 Spike Crusher：破碎机尾卸下的烧结饼。",
            "环冷机 Circular Cooler 或带冷机：鼓风冷却。",
            "筛分系统：分出成品、铺底料和返矿。"
          ],
          temps: ["冷却后宜低于约 150℃"]
        }
      ]
    },
    {
      id: "pelletizing",
      name: "球团",
      en: "Pelletizing",
      short: "精粉滚成球",
      group: "铁前",
      purpose: "把细磨铁精矿滚成均匀小球并焙烧固结，得到品位高、粒度匀、强度好的球团矿 Pellets。",
      images: [
        {
          src: "img/pellet-plant.jpg",
          name: "球团厂",
          en: "Pellet Plant",
          kind: "photo",
          note: "球团厂外景。精矿在厂内造球并焙烧，成品球团矿再送往高炉。",
          credit: "照片 Photo：Vyacheslav Bukharov，Wikimedia Commons，CC BY-SA 4.0。本课使用缩小图。",
          source: "https://commons.wikimedia.org/wiki/File:Karelsky_okatysh_pelletizing_plant.jpg"
        }
      ],
      choices: [
        "竖炉 Shaft Furnace 结构简单，但单机能力小、温度难控，大型高炉上越来越不够用。",
        "链箅机—回转窑 Grate-Kiln 是国内大型球团的主力之一，球在窑内滚动、受热较匀，但操作不当时容易结圈。",
        "带式焙烧机 Straight-grate 单机能力大、原料适应性强，较适合熔剂性球团，但台车要耐高温。"
      ],
      steps: [
        {
          id: "feed",
          name: "精矿准备与配料",
          en: "Concentrate Preparation",
          purpose: "把精矿磨到适合造球的细度，并配入黏结剂或熔剂。",
          changes: [
            "物料：铁精矿变成可造球的混合料。",
            "状态：粒度变细，比表面积增大，加水后才能滚成球。",
            "成分：膨润土 Bentonite 等黏结剂帮助生球成型，熔剂可调整碱度。"
          ],
          equipment: [
            "磨矿系统 Grinding Mill：控制精矿细度。",
            "配料与混合 Proportioning and Mixing：加入黏结剂、熔剂并混匀。"
          ],
          temps: []
        },
        {
          id: "ball",
          name: "造球与筛分",
          en: "Balling and Screening",
          purpose: "加水滚动，做出粒度合格的生球。",
          changes: [
            "物料：粉料变成生球 Green Balls。",
            "状态：生球靠毛细水黏结，强度很低，还不能直接入炉。",
            "成分：化学成分基本已定，后面焙烧主要改变矿物结构和强度。"
          ],
          equipment: [
            "圆盘造球机 Disc Pelletizer：国内常用，生球粒度较匀。",
            "筛分和辊式布料机：去掉过大过小球，并把合格生球铺匀。"
          ],
          temps: []
        },
        {
          id: "dry",
          name: "干燥与预热",
          en: "Drying and Preheating",
          purpose: "先把生球里的水慢慢赶走，再预热，避免突然进入高温区时爆裂。",
          changes: [
            "物料：湿生球变成干燥、预热后的球。",
            "状态：水分蒸发，磁铁矿开始氧化，碳酸盐开始分解。",
            "成分：磁铁矿逐步变成赤铁矿，为后面结晶固结做准备。"
          ],
          equipment: [
            "链箅机 Grate：常见路线里负责干燥和预热。",
            "带式焙烧机的干燥段、预热段：同一台车上完成这两步。",
            "竖炉上部：利用上升热气流烘干和预热。"
          ],
          temps: ["干燥约 200–400℃", "预热约 900–1000℃"]
        },
        {
          id: "roast",
          name: "焙烧与冷却",
          en: "Induration and Cooling",
          purpose: "在高温下让铁氧化物晶粒长大、再结晶，把生球烧成有强度的球团矿，再冷却外运。",
          changes: [
            "物料：预热球变成成品球团矿。",
            "状态：颗粒之间形成晶桥，球变得致密、有强度。",
            "成分：以赤铁矿固结为主；温度过高时赤铁矿可能分解，强度反而下降。"
          ],
          equipment: [
            "回转窑 Rotary Kiln、带式焙烧机或竖炉：完成高温焙烧 Induration。",
            "环冷机或冷却段：把球团冷到可运输温度。"
          ],
          temps: ["焙烧约 1200–1350℃", "冷却后宜低于约 150℃"]
        }
      ]
    },
    {
      id: "blast-furnace",
      name: "高炉炼铁",
      en: "Blast Furnace",
      short: "矿石炼成铁水",
      group: "铁前",
      purpose: "高炉 Blast Furnace 是一座连续的竖炉反应器。炉料从炉顶装入后一直向下走，热风和煤气从下部向上走，铁矿石在下降途中被加热、还原并熔化，最后在炉缸得到铁水 Hot Metal 和炉渣 Slag。",
      images: [
        {
          src: "img/blast-furnace.jpg",
          name: "高炉",
          en: "Blast Furnace",
          kind: "photo",
          note: "高炉本体和旁边的热风炉。炉顶上料，炉缸出铁，热风从风口鼓入。",
          credit: "照片 Photo：SteveShootsPics，Wikimedia Commons，CC BY-SA 4.0。本课使用缩小图。",
          source: "https://commons.wikimedia.org/wiki/File:Carrie_Blast_Furnace_Pittsburgh.jpg"
        },
        {
          src: "img/hot-blast-stove.jpg",
          name: "热风炉",
          en: "Hot Blast Stove",
          kind: "photo",
          note: "热风炉把冷风加热后再送入高炉。通常几座轮流：一座送风，其余燃烧蓄热。",
          credit: "照片 Photo：Dietmar Rabich / Wikimedia Commons / “Duisburg, Landschaftspark Duisburg-Nord, Winderhitzer -- 2025 -- 7368” / CC BY-SA 4.0。本课使用缩小图。",
          source: "https://commons.wikimedia.org/wiki/File:Duisburg,_Landschaftspark_Duisburg-Nord,_Winderhitzer_--_2025_--_7368.jpg"
        },
        {
          src: "img/blast-furnace-zones.png",
          name: "高炉剖面",
          en: "Blast Furnace Zones",
          kind: "diagram",
          note: "示意图，标出炉料向下、煤气向上，以及块状带、软熔带、滴落带、风口和炉缸。",
          credit: "示意图 Diagram：本课绘制，不是现场照片。",
          source: ""
        }
      ],
      process: {
        lead: "装料、鼓风、还原、出铁和煤气回收同时发生，不是五道可以单独停下的工序。下面按一座正在生产的高炉，把整个过程讲清楚。",
        sections: [
          {
            title: "装入什么",
            en: "What Is Charged",
            paragraphs: [
              "炉顶装入的固体炉料主要是焦炭 Coke、烧结矿 Sinter、球团矿 Pellets 或块矿，以及石灰石等熔剂 Flux。焦炭既是燃料和还原剂，又是料柱骨架：矿石软熔以后，煤气还要靠焦炭层里的空隙向上走。",
              "炉料按批送到炉顶，经无料钟 Bell-less Top 或钟式炉顶布到炉内，形成焦炭和矿石交替的层状料柱。入炉品位、碱度 Basicity 和粒度组成，决定后面料柱透气和造渣能不能稳住。"
            ]
          },
          {
            title: "炉料向下，热风和煤气向上",
            en: "Burden Down, Blast and Gas Up",
            paragraphs: [
              "炉料靠自身重量缓慢下降。风口 Tuyere 前的焦炭不断烧掉，下部腾出空间，上面的料柱才能继续往下走。一座高炉可以连续生产多年，炉料在炉内停留大约几个小时。",
              "冷风先在热风炉 Hot Blast Stove 里加热，再经热风围管和风口鼓入炉缸上部。必要时富氧、喷煤。热风使焦炭和煤粉燃烧，先生成二氧化碳，二氧化碳再与高温焦炭反应，变成一氧化碳。这股高温还原性煤气穿过料柱向上走，一边把热量交给下降的炉料，一边把铁矿石中的氧夺走。",
              "所以高炉里同时有两股方向相反的物流：固体和后来熔化的渣铁向下，气体向上。两者相遇，加热和还原才能连续进行。"
            ]
          },
          {
            title: "炉内主要区域",
            en: "Main Zones",
            paragraphs: [
              "炉身上部是块状带 Lumpy Zone。矿石和焦炭仍是固体，煤气把它们加热，铁氧化物开始被一氧化碳间接还原，大体按 Fe₂O₃、Fe₃O₄、FeO 再到金属铁的顺序交出氧。",
              "再往下是软熔带 Cohesive Zone。矿石开始软化、熔融，透气性变差，煤气被迫从焦炭夹层里穿过。软熔带的位置和形状，对炉况影响很大。",
              "软熔带下面是滴落带 Dropping Zone。熔化的渣和铁穿过焦炭层滴下去。这里温度更高，尚未还原完的氧化亚铁会与固体碳发生直接还原。",
              "风口前是回旋区 Raceway。焦炭和喷吹燃料在这里燃烧、回旋，是全炉温度最高的局部区域。",
              "最下部是炉缸 Hearth。铁水密度大，沉在下面；炉渣浮在铁水上面。炉缸还要容纳两次出铁之间积下来的渣铁。"
            ]
          },
          {
            title: "出来什么",
            en: "What Comes Out",
            paragraphs: [
              "炉缸积到一定程度后，打开铁口 Taphole 出铁。铁水和炉渣一起流出，经撇渣器 Skimmer 分开。铁水含碳高，通常还有硅、锰、硫、磷，送去铁水预处理和炼钢。炉渣带走大部分脉石、焦炭灰分和硫，可冲成水渣利用。磷几乎全部进入铁水，高炉里去不掉。",
              "炉顶出来的是高炉煤气 Top Gas，主要含一氧化碳、二氧化碳和氮气，还带着粉尘。除尘后可作燃料；高压炉顶还可以用余压发电 TRT。出铁之后用泥炮 Mud Gun 堵住铁口，高炉继续生产。"
            ]
          }
        ],
        equipment: [
          "高炉 Blast Furnace 本体：炉喉 Throat、炉身 Stack、炉腰 Belly、炉腹 Bosh、炉缸 Hearth。冷却壁保护炉衬。",
          "上料和炉顶：矿焦槽、料车 Skip 或皮带，以及无料钟或钟式炉顶。",
          "热风炉 Hot Blast Stove、鼓风机、热风围管和风口 Tuyere：把热风送进炉内。喷煤系统可替代部分焦炭。",
          "炉前：开口机、泥炮、撇渣器，以及铁水罐或鱼雷罐车 Torpedo Car。",
          "煤气系统：重力除尘、精除尘，高压炉顶还可配 TRT。"
        ],
        temps: [
          "炉顶煤气约 200℃ 量级",
          "热风约 1200–1300℃",
          "炉缸高温区约 1400–1600℃",
          "风口回旋区局部约 2000℃ 量级",
          "放出的铁水约 1450–1550℃"
        ]
      },
      choices: [
        "大型高压高炉多用无料钟炉顶 Bell-less Top，旋转溜槽布料更准。钟式炉顶在中小高炉上仍可见。",
        "并罐无料钟赶料能力强，但容易偏析；串罐布料更匀，赶料能力较弱。",
        "热风炉 Hot Blast Stove 常见内燃式、外燃式和顶燃式。顶燃式结构较紧凑，国内新建高炉使用很多。"
      ],
      steps: [
        {
          id: "charge",
          name: "装入炉料",
          en: "Charging",
          purpose: "把焦炭、烧结矿、球团矿和熔剂送到炉顶，布成层状料柱。",
          detail: [
            "炉顶装入的固体炉料主要是焦炭 Coke、烧结矿 Sinter、球团矿 Pellets 或块矿，以及石灰石等熔剂 Flux。焦炭既是燃料和还原剂，又是料柱骨架。",
            "炉料按批送到炉顶，经无料钟 Bell-less Top 或钟式炉顶布到炉内。这一步和鼓风、还原同时进行，不是可以单独停下的工序。"
          ],
          changes: [
            "物料：焦炭、矿石和熔剂进入高炉，形成交替料层。",
            "状态：固体炉料开始缓慢下降。",
            "成分：入炉品位、碱度和粒度在这里定下来。"
          ],
          equipment: [
            "料车 Skip 或皮带：把炉料送到炉顶。",
            "无料钟炉顶 Bell-less Top：锁住炉顶压力并布料。",
            "高炉 Blast Furnace 本体：承接装入的料柱。"
          ],
          temps: ["炉顶煤气约 200℃ 量级"]
        },
        {
          id: "blast",
          name: "鼓风与相向流动",
          en: "Blast and Counterflow",
          purpose: "热风从风口鼓入，煤气向上走，炉料向下走。",
          detail: [
            "冷风先在热风炉 Hot Blast Stove 里加热，再经热风围管和风口 Tuyere 鼓入炉缸上部。必要时富氧、喷煤。",
            "炉料靠自身重量缓慢下降。风口前的焦炭不断烧掉，下部腾出空间，上面的料柱才能继续往下走。固体向下，气体向上，加热和还原才能连续进行。"
          ],
          changes: [
            "物料：热风进入炉内，生成高温还原性煤气。",
            "状态：风口前焦炭燃烧，料柱继续下降。",
            "成分：二氧化碳再与高温焦炭反应，变成一氧化碳。"
          ],
          equipment: [
            "热风炉 Hot Blast Stove：把冷风加热成热风。",
            "风口 Tuyere：把热风鼓入炉缸上部。"
          ],
          temps: ["热风约 1200–1300℃", "风口回旋区局部约 2000℃ 量级"]
        },
        {
          id: "zones",
          name: "炉内主要区域",
          en: "Main Zones",
          purpose: "炉料下降途中经过块状带、软熔带、滴落带和炉缸。",
          detail: [
            "炉身上部是块状带 Lumpy Zone。矿石和焦炭仍是固体，铁氧化物开始被一氧化碳间接还原。",
            "再往下是软熔带 Cohesive Zone 和滴落带 Dropping Zone。最下部是炉缸 Hearth，铁水沉在下面，炉渣浮在上面。"
          ],
          changes: [
            "物料：固体矿石逐渐变成熔融的渣和铁。",
            "状态：软熔带透气性变差，煤气改从焦炭夹层穿过。",
            "成分：铁氧化物按 Fe₂O₃、Fe₃O₄、FeO 再到金属铁的顺序交出氧。"
          ],
          equipment: [
            "高炉 Blast Furnace 本体：炉喉、炉身、炉腰、炉腹和炉缸。",
            "高炉剖面：对照各区域的位置。"
          ],
          temps: ["炉缸高温区约 1400–1600℃"]
        },
        {
          id: "tap",
          name: "出铁与煤气",
          en: "Tapping and Top Gas",
          purpose: "打开铁口放出渣铁，炉顶煤气除尘后回收，再用泥炮堵住铁口。",
          detail: [
            "炉缸积到一定程度后打开铁口出铁。铁水和炉渣经撇渣器 Skimmer 分开。铁水送去预处理和炼钢。",
            "炉顶出来的是高炉煤气。除尘后可作燃料；高压炉顶还可以用余压发电 TRT。出铁之后用泥炮 Mud Gun 堵住铁口。"
          ],
          changes: [
            "物料：铁水、炉渣和高炉煤气离开高炉。",
            "状态：渣铁分离，铁口随后被堵住。",
            "成分：磷几乎全部进入铁水，高炉里去不掉。"
          ],
          equipment: [
            "撇渣器 Skimmer：把炉渣和铁水分开。",
            "鱼雷罐车 Torpedo Car：保温运送铁水。",
            "泥炮 Mud Gun：出铁后堵住铁口。",
            "炉顶余压发电 TRT：回收高压炉顶煤气的压力能。"
          ],
          temps: ["放出的铁水约 1450–1550℃"]
        }
      ]
    },
    {
      id: "hot-metal",
      name: "铁水预处理",
      en: "Hot Metal Pretreatment",
      short: "先把硫降下来",
      group: "炼钢",
      purpose: "在铁水兑入转炉之前先脱硫 Desulfurization，减轻转炉负担，让转炉更专注于脱碳和升温。低硫钢种尤其依赖这一步。",
      choices: [
        "KR 机械搅拌脱硫效率高、适合大批量铁水，搅拌桨是消耗件。",
        "喷吹法 Injection 设备较轻、布置灵活，但粉剂利用率和喷溅控制要求高。"
      ],
      steps: [
        {
          id: "slag-off",
          name: "受铁与扒渣",
          en: "Receiving and Slag Skimming",
          purpose: "接住高炉铁水，先扒掉带来的高炉渣，避免后面脱硫效果被冲淡。",
          changes: [
            "物料：高炉铁水进入铁水罐或鱼雷罐。",
            "状态：铁水仍是高温液体，表面浮渣被扒走。",
            "成分：铁水本身还没明显变化，先去掉会干扰脱硫的渣。"
          ],
          equipment: [
            "铁水罐 Hot Metal Ladle、鱼雷罐 Torpedo Ladle：承接并转运铁水。",
            "倾翻装置 Ladle Tilter：把铁水罐倾到便于扒渣的角度。",
            "扒渣机 Slag Skimmer：除去表面渣。"
          ],
          temps: ["铁水仍约 1450–1550℃ 量级"]
        },
        {
          id: "desulf",
          name: "脱硫",
          en: "Desulfurization",
          purpose: "加入脱硫剂并搅拌或喷吹，让铁水中的硫转入渣相。",
          changes: [
            "物料：普通铁水变成低硫铁水，并生成脱硫渣。",
            "状态：脱硫剂被卷入铁水，反应界面增大。",
            "成分：铁水硫含量下降，硫进入脱硫渣。"
          ],
          equipment: [
            "KR 搅拌桨 KR Impeller：机械搅拌铁水和脱硫剂。",
            "喷吹罐和喷枪 Injection Lance：把脱硫粉剂喷入铁水。"
          ],
          temps: []
        },
        {
          id: "charge-bof",
          name: "再扒渣并兑入转炉",
          en: "Reskimming and Charging the BOF",
          purpose: "扒净脱硫渣，防止硫回到铁水，再把铁水兑入转炉。",
          changes: [
            "物料：脱硫后的铁水成为转炉金属料。",
            "状态：含硫渣离开铁水表面。",
            "成分：若渣扒不净，兑入转炉后硫可能回升。"
          ],
          equipment: [
            "扒渣机 Slag Skimmer：再次除渣。",
            "铁水罐 Hot Metal Ladle 和兑铁天车 Charging Crane：把铁水兑入转炉 BOF。"
          ],
          temps: []
        }
      ]
    },
    {
      id: "bof",
      name: "转炉炼钢",
      en: "BOF",
      short: "吹氧炼成钢水",
      group: "炼钢",
      purpose: "以铁水和废钢为原料吹氧，氧化脱除碳、硅、锰、磷，得到温度和成分基本到位的钢水 Molten Steel。热量来自铁水物理热和元素氧化放热。",
      images: [
        {
          src: "img/bof.jpg",
          name: "转炉",
          en: "BOF",
          kind: "photo",
          note: "一座展出的 LD 转炉，也就是氧气顶吹转炉 BOF。左侧可见托圈和倾动机构，炉体可以倾转装料、出钢。",
          credit: "照片 Photo：Aciarium，Wikimedia Commons，CC BY 4.0。本课使用缩小图。",
          source: "https://commons.wikimedia.org/wiki/File:DSC02321_LD_Converter,_voestalpine_Stahl_Donawitz,_2023-08.jpg"
        }
      ],
      choices: [
        "现代大型转炉 BOF 主流是顶底复吹 Combined Blowing：顶枪供氧，底吹气体搅拌。纯顶吹设备较简单，但搅拌不足、容易喷溅。",
        "烟气净化常见 OG 湿法和 LT 干法，都是为了降温、除尘，并在合格时回收转炉煤气。"
      ],
      steps: [
        {
          id: "charge",
          name: "装料",
          en: "Charging",
          purpose: "先加废钢，再兑铁水，为吹炼准备金属料。",
          changes: [
            "物料：废钢 Scrap 和铁水进入转炉。",
            "状态：固体废钢和液体铁水同炉。",
            "成分：金属料的碳、硅、锰、磷、硫由铁水和废钢共同决定。"
          ],
          equipment: [
            "废钢槽 Scrap Chute：加入废钢。",
            "铁水罐和兑铁装置：兑入铁水。",
            "炉体、托圈 Trunnion Ring 和倾动机构：倾炉装料后再摇正。"
          ],
          temps: []
        },
        {
          id: "blow",
          name: "吹氧造渣",
          en: "Oxygen Blowing and Slag Making",
          purpose: "降枪吹氧，加入石灰等渣料，先氧化硅锰，再猛烈脱碳，并把磷固定在渣中。",
          changes: [
            "物料：铁水逐步变成低碳钢水，并形成炉渣。",
            "状态：熔池沸腾，炉口火焰由短变亮再变软。",
            "成分：硅、锰先被氧化；随后碳变成一氧化碳；磷进入碱性氧化渣。硫在转炉里只能去掉一部分。"
          ],
          equipment: [
            "氧枪 Oxygen Lance：把高压氧气吹入熔池。",
            "底吹供气元件：复吹时搅拌熔池。",
            "高位料仓 High-level Bins：加入石灰 Lime、白云石等渣料。",
            "烟道与除尘 Off-gas Duct and Cleaning：冷却并净化转炉煤气。"
          ],
          temps: ["吹炼终点钢水常到约 1650–1680℃ 量级"]
        },
        {
          id: "tap",
          name: "终点控制与出钢",
          en: "Endpoint Control and Tapping",
          purpose: "确认碳和温度命中后出钢，挡渣，并在钢包里脱氧合金化。",
          changes: [
            "物料：炉内钢水进入钢包。",
            "状态：钢水仍是高温液体，氧化渣尽量留在炉内。",
            "成分：出钢时钢水含氧高，必须脱氧；合金按钢种加入。下渣过多会回磷。"
          ],
          equipment: [
            "副枪 Sublance：不倒炉测温、定碳、取样。",
            "挡渣装置 Slag Stopper：减少出钢下渣。",
            "钢包 Ladle 和合金料仓：承接钢水并脱氧合金化。"
          ],
          temps: []
        },
        {
          id: "splash",
          name: "溅渣护炉",
          en: "Slag Splashing",
          purpose: "出钢后把终渣溅到炉衬上，延长炉衬寿命，再倒掉余渣。",
          changes: [
            "物料：终渣从熔池状态变成炉壁上的保护层。",
            "状态：炉衬表面被渣层覆盖。",
            "成分：钢水已经离开，这一步保护的是炉衬，不是钢水成分。"
          ],
          equipment: [
            "氧枪或专用喷枪：通入高压氮气溅渣。",
            "倾动机构：倒渣。"
          ],
          temps: []
        }
      ]
    },
    {
      id: "eaf",
      name: "电弧炉炼钢",
      en: "EAF",
      short: "废钢熔化初炼",
      group: "炼钢",
      purpose: "用电弧热熔化废钢，可配直接还原铁 DRI 或铁水，再吹氧脱碳、造渣脱磷，得到初炼钢水。",
      images: [
        {
          src: "img/eaf.jpg",
          name: "电弧炉",
          en: "EAF",
          kind: "photo",
          note: "电弧炉正在出钢。炉盖上的石墨电极把电能送进炉内，用电弧热熔化废钢。",
          credit: "照片 Photo：European Coal and Steel Community，Wikimedia Commons，CC BY-SA 4.0。本课使用缩小图。",
          source: "https://commons.wikimedia.org/wiki/File:ECSC_Financial_report_1975_Clydesdale_Tube_Works_EAF.jpg"
        }
      ],
      choices: [
        "交流电炉 AC EAF 用三根电极，技术成熟，但电弧稳定性较差、有炉壁热点。",
        "直流电炉 DC EAF 用一根顶电极加炉底电极，电弧较稳、电耗较低，炉底电极维护是关键。"
      ],
      steps: [
        {
          id: "charge",
          name: "配料与装料",
          en: "Scrap Charging",
          purpose: "按钢种准备废钢等炉料，开盖装入炉内，或连续加料。",
          changes: [
            "物料：固体废钢进入电炉，有时配直接还原铁或铁水。",
            "状态：炉料仍是固体堆料。",
            "成分：废钢质量决定残余元素水平，配料先把碳和合金基础定下来。"
          ],
          equipment: [
            "料篮 Scrap Bucket：装入炉料。",
            "炉盖旋开机构 Roof Swing：打开炉膛装料。"
          ],
          temps: []
        },
        {
          id: "melt",
          name: "通电熔化",
          en: "Melting",
          purpose: "电极起弧，把固体炉料熔化成液体，并用烧嘴和吹氧帮助化料。",
          changes: [
            "物料：固体炉料变成钢液。",
            "状态：电极先穿井，再随液面抬升，直到熔清。",
            "成分：熔化期以化料为主，硅锰等易氧化元素开始下降。"
          ],
          equipment: [
            "石墨电极 Graphite Electrode：导入大电流并保持弧长。",
            "电炉变压器 Furnace Transformer：把高压电变成低压大电流。",
            "炉壁烧嘴 Wall Burner 和氧枪 Oxygen Lance：助熔，补充化学热。"
          ],
          temps: ["电弧局部温度极高，熔清后钢水进入炼钢温度区"]
        },
        {
          id: "oxidize",
          name: "氧化与泡沫渣",
          en: "Oxidation and Foamy Slag",
          purpose: "熔清后吹氧脱碳脱磷，并造泡沫渣，把电弧埋起来。",
          changes: [
            "物料：熔清钢水变成初炼钢水。",
            "状态：泡沫渣覆盖熔池，电弧被包住。",
            "成分：碳、磷下降；现代电炉通常不再在炉内做完整还原期。"
          ],
          equipment: [
            "氧枪 Oxygen Lance 和碳枪 Carbon Lance：脱碳并帮助造泡沫渣 Foamy Slag。",
            "炉底透气砖 Porous Plug：底吹搅拌，均匀温度和成分。",
            "水冷炉壁 Water-cooled Panels：承受电弧高温。"
          ],
          temps: ["氧化精炼后期钢水约 1600℃ 以上"]
        },
        {
          id: "tap",
          name: "出钢",
          en: "Tapping",
          purpose: "温度和成分基本到位后出钢，尽量少带氧化渣，再送去炉外精炼。",
          changes: [
            "物料：初炼钢水进入钢包。",
            "状态：常采用留钢留渣，缩短下一炉准备时间。",
            "成分：精确脱硫、脱氧和合金微调交给精炼炉。"
          ],
          equipment: [
            "偏心炉底出钢口 EBT：少渣出钢。",
            "钢包：承接钢水并送往精炼。"
          ],
          temps: []
        }
      ]
    },
    {
      id: "refining",
      name: "炉外精炼",
      en: "Secondary Refining",
      short: "调成分和洁净度",
      group: "炼钢",
      purpose: "把初炼钢水的成分、温度、氧硫、气体和夹杂调到浇注要求。转炉或电炉负责快炼，精炼装置负责炼好。",
      images: [
        {
          src: "img/ladle-furnace.png",
          name: "钢包精炼炉",
          en: "Ladle Furnace",
          kind: "diagram",
          note: "没有找到合适的自由授权现场照片，所以用示意图标出钢包、炉盖、电极、炉渣、钢水和底吹氩。",
          credit: "示意图 Diagram：本课绘制，不是现场照片。",
          source: ""
        },
        {
          src: "img/rh-degasser.png",
          name: "RH 真空脱气",
          en: "RH Degasser",
          kind: "diagram",
          note: "没有找到合适的自由授权现场照片，所以用示意图标出钢包、上升管、下降管、真空室和提升氩气。",
          credit: "示意图 Diagram：本课绘制，不是现场照片。",
          source: ""
        }
      ],
      choices: [
        "只上 LF Ladle Furnace：能升温、脱硫、调成分，满足多数普通钢种，但没有真空。",
        "LF + RH：适合大型转炉和快节奏连铸，脱气和深脱碳能力强。",
        "LF + VD：投资低于 RH，适合产量较小、对氢和夹杂要求高的钢种，处理周期更长。"
      ],
      steps: [
        {
          id: "arrive",
          name: "钢包到位与吹氩",
          en: "Ladle Arrival and Argon Stirring",
          purpose: "初炼钢水进入钢包后，先吹氩搅拌，均匀温度和成分，并让夹杂上浮。",
          changes: [
            "物料：初炼钢水进入精炼钢包。",
            "状态：钢水被氩气泡搅动。",
            "成分：整体成分尚未精调，但上下温差和成分差开始缩小。"
          ],
          equipment: [
            "钢包 Ladle 和钢包车 Ladle Car：承接并运送钢水。",
            "底吹氩 Argon Stirring：搅拌钢水。"
          ],
          temps: []
        },
        {
          id: "lf",
          name: "LF 加热精炼",
          en: "LF Refining",
          purpose: "用电弧补热，造碱性渣脱硫脱氧，并微调合金。",
          images: [
            {
              src: "img/ladle-furnace.png",
              name: "钢包精炼炉",
              en: "Ladle Furnace",
              kind: "diagram",
              note: "示意图：电极插入钢包，电弧补热，底部吹氩搅拌。",
              credit: "示意图 Diagram：本课绘制，不是现场照片。",
              source: ""
            }
          ],
          changes: [
            "物料：钢水温度和成分被重新调整。",
            "状态：钢水在还原性或弱氧化气氛下精炼。",
            "成分：硫和氧下降，合金进入目标范围。LF 没有真空，脱氢能力弱。"
          ],
          equipment: [
            "钢包精炼炉 Ladle Furnace：电弧加热。",
            "喂料系统 Alloy Feeding System：加入渣料和合金。",
            "底吹氩 Argon Stirring：搅拌并促进夹杂上浮。"
          ],
          temps: ["LF 处理时钢水常在约 1600–1650℃ 量级"]
        },
        {
          id: "vacuum",
          name: "真空脱气",
          en: "Vacuum Degassing",
          purpose: "需要低氢、低碳或高洁净度时，用 RH 或 VD 在真空下继续处理。",
          images: [
            {
              src: "img/rh-degasser.png",
              name: "RH 真空脱气",
              en: "RH Degasser",
              kind: "diagram",
              note: "示意图：氩气把钢水从上升管提升到真空室，再从下降管回到钢包。",
              credit: "示意图 Diagram：本课绘制，不是现场照片。",
              source: ""
            }
          ],
          changes: [
            "物料：精炼钢水变成气体和夹杂更低的钢水。",
            "状态：RH 把钢水提升到真空室循环；VD 让整包钢水在真空罐里被氩气搅拌。",
            "成分：氢显著下降，碳可进一步降低，夹杂继续上浮。氮的脱除通常比氢难。"
          ],
          equipment: [
            "RH Ruhrstahl-Heraeus：真空室、上升管和下降管。",
            "VD Vacuum Degassing：真空罐、真空泵和钢包底吹。",
            "喂丝机 Wire Feeder：喂铝线、钙线等，微调成分并改善夹杂形态。"
          ],
          temps: ["真空处理会降温，所以前面常用 LF 把温度做够"]
        },
        {
          id: "ready",
          name: "调温后送连铸",
          en: "Temperature Adjust and Transfer",
          purpose: "把温度、成分和洁净度确认合格，钢包送到连铸回转台。",
          changes: [
            "物料：合格钢水离开精炼，进入浇注准备。",
            "状态：钢水仍为液体，等待开浇。",
            "成分：达到该钢种的浇注要求。"
          ],
          equipment: [
            "测温取样装置 Temperature and Sampling：确认温度和成分。",
            "钢包 Ladle：把合格钢水送往连铸。",
            "钢包回转台 Ladle Turret：接收钢包，准备浇注。"
          ],
          temps: ["温度要落到连铸需要的范围，波动不能太大"]
        }
      ]
    },
    {
      id: "casting",
      name: "连续铸钢",
      en: "Continuous Casting",
      short: "钢水浇成铸坯",
      group: "炼钢",
      purpose: "把合格钢水连续浇成铸坯，直接供给轧钢。轧钢从加热炉开始，本课只点到这里。",
      images: [
        {
          src: "img/continuous-caster.jpg",
          name: "连铸机",
          en: "Continuous Caster",
          kind: "photo",
          note: "连铸机拉出的红热铸坯。钢水在上方凝固成形，铸坯连续向下、再向前拉出。",
          credit: "照片 Photo：European Coal and Steel Community，Wikimedia Commons，CC BY-SA 4.0。本课使用缩小图。",
          source: "https://commons.wikimedia.org/wiki/File:ECSC_Financial_report_1988_Ensidesa_Continuous_casting.jpg"
        }
      ],
      choices: [
        "板坯常用直弧形连铸机：上部有垂直段，夹杂较易上浮，又能水平出坯。",
        "方坯、圆坯常用全弧形连铸机：机身低、投资省，但要关心内弧夹杂和弯曲矫直裂纹。",
        "立式连铸冷却较匀、裂纹较少，但机身高、投资大。"
      ],
      steps: [
        {
          id: "tundish",
          name: "钢包与中间包",
          en: "Ladle and Tundish",
          purpose: "钢包落到回转台后，把钢水注入中间包，再平稳分配到各流结晶器。",
          changes: [
            "物料：钢包钢水转入中间包。",
            "状态：钢流被缓冲，液面更稳，夹杂有机会上浮。",
            "成分：中间包不负责大幅改成分，重点是防止二次氧化和卷渣。"
          ],
          equipment: [
            "钢包回转台 Ladle Turret：一侧浇注、一侧等待，实现多炉连浇。",
            "中间包 Tundish：储存、稳流、分流。",
            "滑动水口 Slide Gate：控制钢流。"
          ],
          temps: ["中间包钢水温度要高于液相线一定幅度，这个差值叫过热度"]
        },
        {
          id: "mold",
          name: "结晶器凝固",
          en: "Mold Solidification",
          purpose: "钢水在水冷结晶器里形成初生坯壳，决定铸坯外形。",
          changes: [
            "物料：液体钢水变成带液芯的铸坯。",
            "状态：外表凝固成坯壳，内部仍是钢水。",
            "成分：开始凝固时溶质元素会向未凝固钢水富集。"
          ],
          equipment: [
            "结晶器 Mold 及振动装置：强制冷却并防止坯壳粘住铜壁。",
            "保护渣 Mold Flux：保温、防氧化、润滑、吸收夹杂。",
            "引锭杆 Dummy Bar：开浇时托住并引出铸坯。"
          ],
          temps: ["结晶器出口坯壳必须厚到能包住内部钢水，否则会漏钢"]
        },
        {
          id: "cool",
          name: "二冷与拉矫",
          en: "Secondary Cooling and Straightening",
          purpose: "铸坯离开结晶器后继续喷水冷却，直到完全凝固，再拉出并矫直。",
          changes: [
            "物料：带液芯铸坯变成完全凝固的铸坯。",
            "状态：液芯逐渐消失，弧形坯被矫直。",
            "成分：冷却和搅拌影响中心偏析、疏松和裂纹。"
          ],
          equipment: [
            "二次冷却 Secondary Cooling：喷水或气雾冷却，夹辊防止鼓肚。",
            "拉矫机 Withdrawal and Straightening Unit：拉坯并矫直。",
            "电磁搅拌 Electromagnetic Stirring：按钢种改善内部质量。"
          ],
          temps: []
        },
        {
          id: "cut",
          name: "切割与出坯",
          en: "Cutting and Discharge",
          purpose: "把铸坯切成定尺，送去热送或下线，随后进入轧钢加热炉。",
          changes: [
            "物料：连续铸坯变成定尺板坯、方坯、圆坯或异形坯。",
            "状态：铸坯仍热，可热送，也可冷却后精整。",
            "成分：成分已经定型，后面轧钢主要改变形状和组织。"
          ],
          equipment: [
            "火焰切割机 Torch Cutter：切成定尺。",
            "出坯辊道 Discharge Roller Table：把铸坯送出连铸区。"
          ],
          temps: ["热轧前加热常见约 1150–1250℃，本课不展开轧制"]
        }
      ]
    }
  ],
  glossary: [
    { term: "铁前", en: "Ironmaking Front End", meaning: "高炉炼铁及其原料准备，通常包括焦化、烧结、球团和高炉。" },
    { term: "长流程", en: "Integrated Route", meaning: "高炉炼铁加转炉炼钢的联合流程。" },
    { term: "短流程", en: "Scrap-EAF Route", meaning: "以废钢电炉炼钢为主的流程。" },
    { term: "铁水", en: "Hot Metal", meaning: "高炉产出的高碳铁液，是炼钢的初级原料。" },
    { term: "钢水", en: "Molten Steel", meaning: "经炼钢后碳和杂质降低、可浇注的钢液。" },
    { term: "焦炉", en: "Coke Oven", meaning: "隔绝空气加热炼焦煤、完成干馏的炉窑。" },
    { term: "干馏", en: "Carbonization", meaning: "煤在隔绝空气条件下加热分解，得到焦炭和煤气。" },
    { term: "冶金焦", en: "Metallurgical Coke", meaning: "高炉用焦炭，要求强度、块度和热性能合格。" },
    { term: "CSR", en: "Coke Strength after Reaction", meaning: "焦炭反应后强度。它反映焦炭在高炉里还能不能撑住料柱。" },
    { term: "烧结矿", en: "Sinter", meaning: "粉矿经抽风烧结得到的人造块矿。" },
    { term: "球团矿", en: "Pellets", meaning: "细精矿造球焙烧得到的球状人造富矿。" },
    { term: "生球", en: "Green Balls", meaning: "尚未焙烧、强度很低的湿球。" },
    { term: "碱度", en: "Basicity", meaning: "碱性氧化物与酸性氧化物之比，常用 CaO/SiO₂。" },
    { term: "高炉", en: "Blast Furnace", meaning: "把铁矿石还原熔化成铁水的竖炉。" },
    { term: "间接还原", en: "Indirect Reduction", meaning: "铁氧化物被一氧化碳或氢还原，生成二氧化碳或水汽。" },
    { term: "直接还原", en: "Direct Reduction", meaning: "高温下有固体碳参与的还原。" },
    { term: "软熔带", en: "Cohesive Zone", meaning: "高炉内矿石软化熔融的区域，对煤气流影响很大。" },
    { term: "回旋区", en: "Raceway", meaning: "风口前焦炭和喷吹燃料燃烧、焦块回旋运动的区域。" },
    { term: "无料钟炉顶", en: "Bell-less Top", meaning: "用密封阀和旋转溜槽布料的高炉炉顶设备。" },
    { term: "热风炉", en: "Hot Blast Stove", meaning: "燃烧煤气蓄热，再把冷风加热成热风的装置。" },
    { term: "KR 法", en: "KR Desulfurization", meaning: "用搅拌桨搅拌铁水与脱硫剂的铁水脱硫方法。" },
    { term: "转炉", en: "BOF", meaning: "以铁水和废钢为原料、顶吹或复吹氧气炼钢的转炉。" },
    { term: "复吹", en: "Combined Blowing", meaning: "转炉顶枪吹氧、炉底吹气搅拌的工艺。" },
    { term: "溅渣护炉", en: "Slag Splashing", meaning: "出钢后用氮气把终渣溅到炉衬上，延长炉龄。" },
    { term: "电弧炉", en: "EAF", meaning: "用电弧热熔化废钢并完成初炼的炼钢炉。" },
    { term: "泡沫渣", en: "Foamy Slag", meaning: "电炉中包裹电弧、提高热效率并保护炉衬的泡沫状炉渣。" },
    { term: "LF", en: "Ladle Furnace", meaning: "钢包精炼炉，用电弧加热、吹氩和造渣。" },
    { term: "RH", en: "RH Degasser", meaning: "真空循环脱气装置，擅长脱氢和深脱碳。" },
    { term: "VD", en: "VD Degasser", meaning: "钢包真空脱气装置，常与 LF 配合使用。" },
    { term: "中间包", en: "Tundish", meaning: "钢包与结晶器之间的过渡容器，稳流、分流并促进夹杂上浮。" },
    { term: "结晶器", en: "Mold", meaning: "水冷铜模，使钢水形成初生坯壳并决定铸坯断面。" },
    { term: "保护渣", en: "Mold Flux", meaning: "覆盖在结晶器钢液面上的渣料，起保温、防氧化、润滑等作用。" },
    { term: "过热度", en: "Superheat", meaning: "浇注温度高出液相线温度的数值。" },
    { term: "二冷", en: "Secondary Cooling", meaning: "结晶器以下的喷水或气雾冷却。" }
  ]
};
