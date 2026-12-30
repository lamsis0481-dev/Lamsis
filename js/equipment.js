window.STEEL_EQUIPMENT = {
  coking: [
    photo("coal-yard", "img/coal-yard.png", "煤场", "Coal Yard", "洗精煤在煤场分堆存放，再送去配煤。", ["prepare"]),
    photo("coal-blending-bins", "img/coal-blending-bins.png", "配煤槽", "Coal Blending Bins", "各煤种分槽存放，再按比例配成装炉煤。", ["prepare"]),
    photo("crusher", "img/crusher.png", "粉碎机", "Crusher", "把配合煤粉碎到装炉要求的细度。", ["prepare"]),
    {
      id: "coal-tower",
      src: "img/coal-tower.jpg",
      name: "煤塔",
      en: "Coal Tower",
      kind: "photo",
      note: "焦化厂煤塔。配合煤存在塔里，给焦炉留出用料缓冲，再由装煤车取用。",
      credit: "照片 Photo：Cezary Miłoś，Wikimedia Commons，CC BY-SA 3.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:Koksownia_Cz%C4%99stochowa_Nowa_-_wie%C5%BCa_w%C4%99glowa_nr_1_w_stanie_sprzed_modernizacji.jpg",
      steps: ["prepare"]
    },
    {
      id: "coke-oven",
      src: "img/coke-oven.jpg",
      name: "焦炉",
      en: "Coke Oven",
      kind: "photo",
      note: "历史焦炉炉组。一排炭化室并排，煤在隔绝空气的炉室里干馏成焦炭。",
      credit: "照片 Photo：Dr.Ing. Heinrich Hoffmann，Wikimedia Commons，CC BY 3.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:Koksofenbatterie_hh.jpg",
      steps: ["carbonize"],
      overview: true
    },
    photo("coking-chamber", "img/coking-chamber.png", "炭化室", "Coking Chamber", "煤在炭化室里隔绝空气加热，变成焦饼和荒煤气。", ["carbonize"]),
    photo("combustion-chamber", "img/combustion-chamber.png", "燃烧室", "Combustion Chamber", "煤气在炭化室两侧的燃烧室里燃烧，热量隔墙传给煤料。", ["carbonize"]),
    photo("regenerator", "img/regenerator.png", "蓄热室", "Regenerator", "格子砖吸收废气热量，换向后再把空气或煤气预热。", ["carbonize"]),
    photo("charging-car", "img/charging-car.png", "装煤车", "Charging Car", "在炉顶轨道上行走，把煤装入炭化室。", ["carbonize"]),
    photo("pusher", "img/pusher.png", "推焦机", "Pusher", "推焦杆从机侧伸进炭化室，把成熟的红焦饼推出。", ["quench"]),
    photo("coke-guide", "img/coke-guide.png", "拦焦机", "Coke Guide", "在焦侧接住推出的红焦，经导焦槽送进熄焦车。", ["quench"]),
    photo("quench-car", "img/quench-car.png", "熄焦车", "Quench Car", "接住红焦，送到湿熄焦塔或干熄焦装置。", ["quench"]),
    {
      id: "wet-quench-tower",
      src: "img/wet-quench-tower.jpg",
      name: "湿熄焦塔",
      en: "Wet Quench Tower",
      kind: "photo",
      note: "湿熄焦。水喷到红焦上，蒸汽从塔顶排出，焦炭迅速降温。",
      credit: "照片 Photo：Alan Murray-Rust，Wikimedia Commons，CC BY-SA 2.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:Quenching_coke_-_geograph.org.uk_-_1505236.jpg",
      steps: ["quench"]
    },
    photo("cdq", "img/cdq.png", "干熄焦", "CDQ", "红焦装入干熄炉，惰性气体循环冷却，并回收蒸汽。", ["quench"]),
    photo("coke-wharf", "img/coke-wharf.png", "晾焦台", "Coke Wharf", "熄焦后的焦炭在晾焦台继续冷却，并给后面筛分留出缓冲。", ["screen"]),
    photo("coke-screen", "img/coke-screen.png", "焦炭筛", "Coke Screen", "把混合焦炭分成冶金焦、焦丁和焦粉。", ["screen"]),
    photo("ascension-pipe", "img/ascension-pipe.png", "上升管", "Ascension Pipe", "荒煤气从炭化室经上升管离开，再进入集气管。", ["gas"]),
    photo("collecting-main", "img/collecting-main.png", "集气管", "Collecting Main", "上升管来的荒煤气在这里被循环氨水急冷。", ["gas"]),
    photo("primary-cooler", "img/primary-cooler.png", "初冷器", "Primary Cooler", "继续冷却煤气，让焦油和水冷凝下来。", ["gas"]),
    photo("tar-precipitator", "img/tar-precipitator.png", "电捕焦油器", "Tar Precipitator", "高压电场使焦油雾荷电并沉降，煤气进一步净化。", ["gas"]),
    photo("byproduct-recovery", "img/byproduct-recovery.png", "化产回收装置", "Byproduct Recovery", "脱硫、脱氨、脱苯，得到净煤气并回收化工产品。", ["gas"])
  ],
  sintering: [
    photo("proportioning-bins", "img/proportioning-bins.png", "配料仓与皮带秤", "Proportioning Bins and Belt Weigher", "矿粉、熔剂、燃料和返矿按比例从配料仓给出。", ["mix"]),
    photo("mixing-drum", "img/mixing-drum.png", "圆筒混合机", "Mixing Drum", "一次圆筒混匀并加水，二次圆筒把粉料造成小球。", ["mix"]),
    photo("hearth-layer", "img/hearth-layer.png", "铺底料与布料", "Hearth Layer and Charging", "先铺一层成品小块保护台车，再把混合料铺到规定厚度。", ["burn"]),
    {
      id: "sinter-machine",
      src: "img/sinter-machine.jpg",
      name: "烧结机",
      en: "Sinter Machine",
      kind: "photo",
      note: "抽风带式烧结机。料层在台车上向前移动，点火后靠抽风把燃烧带向下推进。烧结用的是这台带式机，不是回转窑。",
      credit: "照片 Photo：Vyacheslav Bukharov，Wikimedia Commons，CC BY-SA 4.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:ZSMK_sinter_plant.jpg",
      steps: ["burn"],
      overview: true
    },
    photo("ignition-furnace", "img/ignition-furnace.png", "点火炉", "Ignition Furnace", "点燃料层表面的燃料，随后由抽风让燃烧带向下走。", ["burn"]),
    photo("exhaust-fan", "img/exhaust-fan.png", "主抽风机", "Main Exhaust Fan", "主抽风机把空气抽过料层，燃烧带才能自上而下走完。", ["burn"]),
    photo("spike-crusher", "img/spike-crusher.png", "单辊破碎机", "Spike Crusher", "机尾卸下的热烧结饼先被齿辊破碎。", ["finish"]),
    {
      id: "circular-cooler",
      src: "img/circular-cooler.jpg",
      name: "环冷机",
      en: "Circular Cooler",
      kind: "photo",
      note: "烧结环冷机。热烧结矿铺在环形台车上，鼓风冷却后卸出。",
      credit: "照片 Photo：Vyacheslav Bukharov，Wikimedia Commons，CC BY-SA 4.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:KGOK_cooling_mashine.jpg",
      steps: ["finish"]
    },
    photo("sinter-screen", "img/sinter-screen.png", "烧结矿筛", "Sinter Screen", "冷却后筛分成品烧结矿、铺底料和返矿。", ["finish"])
  ],
  pelletizing: [
    {
      id: "pellet-plant",
      src: "img/pellet-plant.jpg",
      name: "球团厂",
      en: "Pellet Plant",
      kind: "photo",
      note: "球团厂外景。精矿在厂内造球并焙烧，成品球团矿再送往高炉。",
      credit: "照片 Photo：Vyacheslav Bukharov，Wikimedia Commons，CC BY-SA 4.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:Karelsky_okatysh_pelletizing_plant.jpg",
      steps: ["feed"],
      overview: true
    },
    photo("grinding-mill", "img/grinding-mill.png", "磨矿系统", "Grinding Mill", "把铁精矿磨到适合造球的细度。润磨常放在造球之前。", ["feed"]),
    photo("pellet-mixing", "img/pellet-mixing.png", "配料与混合", "Proportioning and Mixing", "精矿配入膨润土或熔剂，再混匀，供后面造球。", ["feed"]),
    {
      id: "disc-pelletizer",
      src: "img/disc-pelletizer.jpg",
      name: "圆盘造球机",
      en: "Disc Pelletizer",
      kind: "photo",
      note: "倾斜圆盘造球机。精矿粉在盘面上滚动，加水后长成生球。",
      credit: "照片 Photo：FEECO International，Wikimedia Commons，CC BY-SA 3.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:PELLETIZER.jpg",
      steps: ["ball"]
    },
    photo("roller-feeder", "img/roller-feeder.png", "辊式布料机", "Roller Feeder", "筛去过大过小的生球，并把合格生球铺到链箅机上。", ["ball"]),
    photo("grate", "img/grate.png", "链箅机", "Grate", "生球铺在箅板上，先干燥、预热，再送入回转窑焙烧。", ["dry"]),
    {
      id: "rotary-kiln",
      src: "img/rotary-kiln.jpg",
      name: "回转窑",
      en: "Rotary Kiln",
      kind: "photo",
      note: "回转窑是倾斜的旋转圆筒。链箅机—回转窑球团用它完成高温焙烧：预热球在窑内滚动前进，受热较匀。这张照片是工业回转窑的外形，球团窑也是这种结构。烧结机不用回转窑。",
      credit: "照片 Photo：FEECO International，Wikimedia Commons，CC BY-SA 3.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:Rotary_Kiln.jpg",
      steps: ["roast"]
    },
    photo("straight-grate", "img/straight-grate.png", "带式焙烧机", "Straight-grate", "干燥、预热、焙烧和冷却在同一条台车线上完成。", ["dry", "roast"]),
    photo("shaft-furnace", "img/shaft-furnace.png", "竖炉", "Shaft Furnace", "生球从上部加入，上部烘干预热，中部焙烧，下部冷却。", ["dry", "roast"]),
    photo("annular-cooler", "img/annular-cooler.png", "环冷机", "Annular Cooler", "球团离开焙烧设备后，在环形冷却机上鼓风冷却。", ["roast"])
  ],
  "blast-furnace": [
    {
      id: "blast-furnace",
      src: "img/blast-furnace.jpg",
      name: "高炉",
      en: "Blast Furnace",
      kind: "photo",
      note: "高炉本体和旁边的热风炉。炉顶上料，炉缸出铁，热风从风口鼓入。",
      credit: "照片 Photo：SteveShootsPics，Wikimedia Commons，CC BY-SA 4.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:Carrie_Blast_Furnace_Pittsburgh.jpg",
      steps: ["charge", "zones"],
      overview: true
    },
    {
      id: "hot-blast-stove",
      src: "img/hot-blast-stove.jpg",
      name: "热风炉",
      en: "Hot Blast Stove",
      kind: "photo",
      note: "热风炉把冷风加热后再送入高炉。通常几座轮流：一座送风，其余燃烧蓄热。",
      credit: "照片 Photo：Dietmar Rabich / Wikimedia Commons / “Duisburg, Landschaftspark Duisburg-Nord, Winderhitzer -- 2025 -- 7368” / CC BY-SA 4.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:Duisburg,_Landschaftspark_Duisburg-Nord,_Winderhitzer_--_2025_--_7368.jpg",
      steps: ["blast"]
    },
    {
      id: "blast-furnace-zones",
      src: "img/blast-furnace-zones.png",
      name: "高炉剖面",
      en: "Blast Furnace Zones",
      kind: "diagram",
      note: "示意图，标出炉料向下、煤气向上，以及块状带、软熔带、滴落带、风口和炉缸。",
      credit: "示意图 Diagram：本课绘制，不是现场照片。",
      source: "",
      steps: ["zones"]
    },
    photo("bell-less-top", "img/bell-less-top.png", "无料钟炉顶", "Bell-less Top", "密封阀和料罐锁住炉顶压力，旋转溜槽把炉料布到炉内。", ["charge"]),
    photo("skip", "img/skip.png", "料车", "Skip", "料车沿斜桥把焦炭和矿石送到炉顶。大型高炉也常用皮带上料。", ["charge"]),
    photo("tuyere", "img/tuyere.png", "风口", "Tuyere", "热风从炉缸上部的风口鼓入，前方形成回旋区。", ["blast"]),
    photo("mud-gun", "img/mud-gun.png", "泥炮", "Mud Gun", "出铁结束后，泥炮把炮泥打进铁口，堵住出铁孔。", ["tap"]),
    photo("bf-skimmer", "img/bf-skimmer.png", "撇渣器", "Skimmer", "出铁时炉渣从渣沟分走，铁水从撇渣器下面通过。", ["tap"]),
    {
      id: "torpedo-car",
      src: "img/torpedo-car.jpg",
      name: "鱼雷罐车",
      en: "Torpedo Car",
      kind: "photo",
      note: "鱼雷罐车运送铁水。罐体横卧在铁路车上，可在高炉和炼钢厂之间保温转运。",
      credit: "照片 Photo：Peter Van den Bossche，Wikimedia Commons，CC BY-SA 2.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:Torpedo_car.jpg",
      steps: ["tap"]
    },
    photo("trt", "img/trt.png", "炉顶余压发电", "TRT", "高压炉顶煤气推动透平发电，再进入煤气管网。", ["tap"])
  ],
  "hot-metal": [
    {
      id: "torpedo-ladle",
      src: "img/torpedo-car.jpg",
      name: "鱼雷罐",
      en: "Torpedo Ladle",
      kind: "photo",
      note: "鱼雷罐承接高炉铁水，并在运往炼钢厂的路上保温。",
      credit: "照片 Photo：Peter Van den Bossche，Wikimedia Commons，CC BY-SA 2.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:Torpedo_car.jpg",
      steps: ["slag-off"],
      overview: true
    },
    {
      id: "hot-metal-ladle",
      src: "img/ladle.jpg",
      name: "铁水罐",
      en: "Hot Metal Ladle",
      kind: "photo",
      note: "开口铁水罐坐在罐车上。铁水预处理常在罐内扒渣和脱硫。这张照片是钢厂里倾转中的钢包，铁水罐外形与它相近。",
      credit: "照片 Photo：European Coal and Steel Community，Wikimedia Commons，CC BY-SA 4.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:ECSC_Financial_report_1988_Ensidesa_Ladle_on_ladle_car.jpg",
      steps: ["slag-off", "charge-bof"]
    },
    photo("ladle-tilter", "img/ladle-tilter.png", "倾翻装置", "Ladle Tilter", "倾翻装置把铁水罐倾到合适角度，方便扒渣。", ["slag-off"]),
    photo("slag-skimmer", "img/slag-skimmer.png", "扒渣机", "Slag Skimmer", "扒板刮走铁水表面的高炉渣或脱硫渣。", ["slag-off", "charge-bof"]),
    photo("kr-impeller", "img/kr-impeller.png", "KR 搅拌桨", "KR Impeller", "搅拌桨插入铁水，把脱硫剂卷入，扩大反应界面。", ["desulf"]),
    photo("injection-lance", "img/injection-lance.png", "喷吹喷枪", "Injection Lance", "喷枪把脱硫粉剂喷入铁水。", ["desulf"]),
    photo("charging-crane", "img/charging-crane.png", "兑铁天车", "Charging Crane", "兑铁天车吊起铁水罐，把铁水兑入转炉。", ["charge-bof"])
  ],
  bof: [
    {
      id: "bof",
      src: "img/bof.jpg",
      name: "转炉",
      en: "BOF",
      kind: "photo",
      note: "一座展出的 LD 转炉，也就是氧气顶吹转炉 BOF。左侧可见托圈和倾动机构，炉体可以倾转装料、出钢。",
      credit: "照片 Photo：Aciarium，Wikimedia Commons，CC BY 4.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:DSC02321_LD_Converter,_voestalpine_Stahl_Donawitz,_2023-08.jpg",
      steps: ["charge", "blow", "tap", "splash"],
      overview: true
    },
    photo("scrap-chute", "img/scrap-chute.png", "废钢槽", "Scrap Chute", "转炉倾炉后，废钢沿槽滑入炉内。", ["charge"]),
    {
      id: "hot-metal-ladle-bof",
      src: "img/ladle.jpg",
      name: "铁水罐",
      en: "Hot Metal Ladle",
      kind: "photo",
      note: "兑铁时用铁水罐把预处理后的铁水倒进转炉。照片是钢厂开口罐，铁水罐外形与它相近。",
      credit: "照片 Photo：European Coal and Steel Community，Wikimedia Commons，CC BY-SA 4.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:ECSC_Financial_report_1988_Ensidesa_Ladle_on_ladle_car.jpg",
      steps: ["charge"]
    },
    photo("trunnion-ring", "img/trunnion-ring.png", "托圈", "Trunnion Ring", "托圈抱住炉体，耳轴支承转炉倾动。", ["charge", "splash"]),
    photo("oxygen-lance", "img/oxygen-lance.png", "氧枪", "Oxygen Lance", "水冷氧枪把高压氧气吹入熔池。溅渣时也可改吹氮气。", ["blow", "splash"]),
    photo("bottom-blowing", "img/bottom-blowing.png", "底吹供气元件", "Bottom Blowing Element", "复吹转炉从炉底吹气，搅拌熔池。", ["blow"]),
    photo("high-bins", "img/high-bins.png", "高位料仓", "High-level Bins", "石灰、白云石等渣料从高位料仓加入转炉。", ["blow"]),
    photo("offgas-duct", "img/offgas-duct.png", "烟道与除尘", "Off-gas Duct and Cleaning", "烟道冷却并净化转炉煤气，合格时回收。", ["blow"]),
    photo("sublance", "img/sublance.png", "副枪", "Sublance", "不倒炉插入钢水，测温、定碳并取样。", ["tap"]),
    photo("slag-stopper", "img/slag-stopper.png", "挡渣装置", "Slag Stopper", "出钢后期挡住炉渣，减少下渣回磷。", ["tap"]),
    ladlePhoto(["tap"])
  ],
  eaf: [
    {
      id: "eaf",
      src: "img/eaf.jpg",
      name: "电弧炉",
      en: "EAF",
      kind: "photo",
      note: "电弧炉正在出钢。炉盖上的石墨电极把电能送进炉内，用电弧热熔化废钢。",
      credit: "照片 Photo：European Coal and Steel Community，Wikimedia Commons，CC BY-SA 4.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:ECSC_Financial_report_1975_Clydesdale_Tube_Works_EAF.jpg",
      steps: ["charge", "melt", "oxidize", "tap"],
      overview: true
    },
    photo("scrap-bucket", "img/scrap-bucket.png", "料篮", "Scrap Bucket", "料篮吊起废钢，开底或开瓣后把炉料装进电炉。", ["charge"]),
    photo("roof-swing", "img/roof-swing.png", "炉盖旋开机构", "Roof Swing", "炉盖旋开后，料篮才能把废钢装进炉膛。", ["charge"]),
    photo("graphite-electrode", "img/graphite-electrode.png", "石墨电极", "Graphite Electrode", "电极把大电流导入炉内，下端与炉料之间起弧。", ["melt"]),
    photo("furnace-transformer", "img/furnace-transformer.png", "电炉变压器", "Furnace Transformer", "变压器把高压电变成低压大电流，再送到电极。", ["melt"]),
    photo("wall-burner", "img/wall-burner.png", "炉壁烧嘴", "Wall Burner", "炉壁烧嘴帮助熔化电极不易照顾到的冷区废钢。", ["melt"]),
    photo("oxygen-lance-eaf", "img/oxygen-lance.png", "氧枪", "Oxygen Lance", "熔化期助熔，氧化期吹氧脱碳，并帮助造泡沫渣。", ["melt", "oxidize"]),
    photo("carbon-lance", "img/carbon-lance.png", "碳枪", "Carbon Lance", "碳枪喷入碳粉，帮助造泡沫渣。", ["oxidize"]),
    photo("bottom-blowing-eaf", "img/bottom-blowing.png", "炉底透气砖", "Porous Plug", "炉底吹气搅拌钢水，均匀温度和成分。", ["oxidize"]),
    photo("water-cooled-panels", "img/water-cooled-panels.png", "水冷炉壁", "Water-cooled Panels", "水冷炉壁和炉盖挡住电弧高温，保护炉壳。", ["oxidize"]),
    photo("ebt", "img/ebt.png", "偏心炉底出钢口", "EBT", "出钢口偏在炉底一侧，倾炉出钢时少带氧化渣。", ["tap"]),
    ladlePhoto(["tap"])
  ],
  refining: [
    Object.assign(ladlePhoto(["arrive", "ready"]), { overview: true }),
    photo("ladle-car", "img/ladle-car.png", "钢包车", "Ladle Car", "钢包车把钢包送到精炼工位。", ["arrive"]),
    photo("argon-stirring", "img/argon-stirring.png", "底吹氩", "Argon Stirring", "氩气从钢包底部吹入，搅拌钢水并促进夹杂上浮。", ["arrive", "lf"]),
    {
      id: "ladle-furnace",
      src: "img/ladle-furnace.png",
      name: "钢包精炼炉",
      en: "Ladle Furnace",
      kind: "diagram",
      note: "没有找到合适的自由授权现场照片，所以用示意图标出钢包、炉盖、电极、炉渣、钢水和底吹氩。",
      credit: "示意图 Diagram：本课绘制，不是现场照片。",
      source: "",
      steps: ["lf"]
    },
    photo("alloy-feeding", "img/alloy-feeding.png", "喂料系统", "Alloy Feeding System", "喂料系统把渣料和合金加入钢包。", ["lf"]),
    {
      id: "rh-degasser",
      src: "img/rh-degasser.png",
      name: "RH 真空脱气",
      en: "RH Degasser",
      kind: "diagram",
      note: "没有找到合适的自由授权现场照片，所以用示意图标出钢包、上升管、下降管、真空室和提升氩气。",
      credit: "示意图 Diagram：本课绘制，不是现场照片。",
      source: "",
      steps: ["vacuum"]
    },
    photo("vd-degasser", "img/vd-degasser.png", "VD 真空脱气", "VD Degasser", "钢包坐进真空罐，抽真空并底吹氩，降低氢和夹杂。", ["vacuum"]),
    photo("wire-feeder", "img/wire-feeder.png", "喂丝机", "Wire Feeder", "把铝线、钙线喂入钢水，微调成分并改善夹杂形态。", ["vacuum"]),
    photo("temp-sampling", "img/temp-sampling.png", "测温取样装置", "Temperature and Sampling", "测温取样确认钢水温度和成分已经合格。", ["ready"]),
    photo("ladle-turret", "img/ladle-turret.png", "钢包回转台", "Ladle Turret", "精炼后的钢包送到连铸回转台，一侧浇注、一侧等待。", ["ready"])
  ],
  casting: [
    {
      id: "continuous-caster",
      src: "img/continuous-caster.jpg",
      name: "连铸机",
      en: "Continuous Caster",
      kind: "photo",
      note: "连铸机拉出的红热铸坯。钢水在上方凝固成形，铸坯连续向下、再向前拉出。",
      credit: "照片 Photo：European Coal and Steel Community，Wikimedia Commons，CC BY-SA 4.0。本课使用缩小图。",
      source: "https://commons.wikimedia.org/wiki/File:ECSC_Financial_report_1988_Ensidesa_Continuous_casting.jpg",
      steps: ["mold", "cool", "cut"],
      overview: true
    },
    ladlePhoto(["tundish"]),
    photo("ladle-turret-cast", "img/ladle-turret.png", "钢包回转台", "Ladle Turret", "一侧浇注、一侧等待，换包时保持连浇。", ["tundish"]),
    photo("tundish", "img/tundish.png", "中间包", "Tundish", "承接钢包钢水，稳流、分流，并把钢水分配到各流结晶器。", ["tundish"]),
    photo("slide-gate", "img/slide-gate.png", "滑动水口", "Slide Gate", "滑板开闭钢流，控制钢包注入中间包的流量。", ["tundish"]),
    photo("mold", "img/mold.png", "结晶器", "Mold", "水冷铜壁使钢水形成初生坯壳，并决定铸坯断面。", ["mold"]),
    photo("dummy-bar", "img/dummy-bar.png", "引锭杆", "Dummy Bar", "开浇时堵住结晶器下口，坯壳形成后再把铸坯引出。", ["mold"]),
    photo("secondary-cooling", "img/secondary-cooling.png", "二次冷却", "Secondary Cooling", "铸坯离开结晶器后喷水或气雾冷却，夹辊防止鼓肚。", ["cool"]),
    photo("straightener", "img/straightener.png", "拉矫机", "Withdrawal and Straightening Unit", "拉辊把铸坯拉出，并把弧形坯矫直。", ["cool"]),
    photo("ems", "img/ems.png", "电磁搅拌", "Electromagnetic Stirring", "电磁搅拌搅动铸坯液芯，减轻中心偏析。", ["cool"]),
    photo("torch-cutter", "img/torch-cutter.png", "火焰切割机", "Torch Cutter", "切割机随铸坯同步移动，把铸坯切成定尺。", ["cut"]),
    photo("roller-table", "img/roller-table.png", "出坯辊道", "Discharge Roller Table", "出坯辊道把定尺铸坯送出连铸区。", ["cut"])
  ]
};

function photo(id, src, name, en, note, steps) {
  return {
    id: id,
    src: src,
    name: name,
    en: en,
    kind: "diagram",
    note: note,
    credit: "示意图 Diagram：本课绘制，不是现场照片。",
    source: "",
    steps: steps || []
  };
}

function ladlePhoto(steps) {
  return {
    id: "ladle",
    src: "img/ladle.jpg",
    name: "钢包",
    en: "Ladle",
    kind: "photo",
    note: "钢包坐在罐车上，正在倾转。出钢后钢水进入钢包，再送去精炼和连铸。",
    credit: "照片 Photo：European Coal and Steel Community，Wikimedia Commons，CC BY-SA 4.0。本课使用缩小图。",
    source: "https://commons.wikimedia.org/wiki/File:ECSC_Financial_report_1988_Ensidesa_Ladle_on_ladle_car.jpg",
    steps: steps || []
  };
}
