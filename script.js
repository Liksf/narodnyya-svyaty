const PARK_LOCATIONS = [
  { id: 'kupalle',          name: 'Статуя Купалле',               x: 76.02, y: 80.28, desc: 'скульптура, обряд, вода' },
  { id: 'maslenitsa',       name: 'Статуя Масленіца',             x: 64.69, y: 23.47, desc: 'скульптура женщины в костюме' },
  { id: 'skatepark',        name: 'Скейт-парк',                   x: 75.16, y: 19.58, desc: 'скейт, самокат, велосипед, ролики, движ' },
  { id: 'bagach',           name: 'Статуя Багач',                 x: 21.41, y: 69.72, desc: 'рог изобилия' },
  { id: 'kolyadovshchiki',  name: 'Статуя Колядовщиков',          x: 21.95, y: 26.25, desc: 'ряженые' },
  { id: 'sand-playground',  name: 'Детская площадка',             x: 28.52, y: 19.58, desc: 'детская площадка' },
  { id: 'foodcourt',        name: 'Фудкорт',                      x: 32.58, y: 70.42, desc: 'еда, завтрак, обед, ужин' },
  { id: 'stage',            name: 'Центральная сцена',            x: 50.39, y: 49.44, desc: 'концерты, праздники, движ' },
  { id: 'volleyball',       name: 'Волейбольная площадка',        x: 92.5, y: 78.0, desc: 'спорт, волейбол, движ, зона Купалле' },
  { id: 'workshop-1',       name: 'Мастерская 1',            x: 9.45, y: 75.42, desc: 'спокойствие, мастеркласс в домике 1, зона Багач, глина, соломка' },
  { id: 'workshop-2',       name: 'Мастерская 2',            x: 9.38, y: 64.31, desc: 'спокойствие, мастеркласс в домике 2, зона Багач, ткачество, вышивка' },
  { id: 'workshop-3',       name: 'Мастерская 3',            x: 11.17, y: 16.11, desc: 'спокойствие, мастеркласс в домике 3, зона Коляды, рождественские украшения' },
  { id: 'workshop-4',       name: 'Мастерская 4',            x: 16.72, y: 9.72, desc: 'спокойствие, мастеркласс в домике 4, зона Коляды, маски, дерево' },
  { id: 'workshop-5',       name: 'Мастерская 5',            x: 64.61, y: 8.06, desc: 'спокойствие, мастеркласс в домике 5, зона Масленица, дерево, куклы-масленицы' },
  { id: 'workshop-6',       name: 'Мастерская 6',            x: 63.13, y: 79.58, desc: 'спокойствие, мастеркласс в домике 6, зона Купалле, венки из сухоцветов' },
  { id: 'workshop-7',       name: 'Мастерская 7',            x: 65.55, y: 91.11, desc: 'спокойствие, мастеркласс в домике 7, зона Купалле, свечи, бисер' },
];

const STATUE_POINTS = 10;
const STATUE_IDS = ['kupalle', 'maslenitsa', 'bagach', 'kolyadovshchiki',];

function statueName(id) {
  const place = PARK_LOCATIONS.find(item => item.id === id);
  if (!place) return id;
  return (typeof window.t === 'function') ? window.t('loc.' + id, { fallback: place.name }) : place.name;
}

function parseStatueLink(text) {
  if (!text) return null;
  let value = String(text).trim();
  try { value = decodeURIComponent(value); } catch (e) { }
  const match = value.match(/[?&#]statue=([a-z0-9-]+)/i) || value.match(/^narodnyya:statue:([a-z0-9-]+)/i);
  if (!match) return null;
  const id = match[1].toLowerCase();
  return STATUE_IDS.includes(id) ? id : null;
}

// Сеть дорожек парка, снятая с красных линий на карте:
// узлы стоят в местах поворотов и развилок, все координаты — в процентах от карты.
const PARK_PATHS = {
  nodes: {
    n1: { x: 52.89, y: 0.42 }, n2: { x: 45.39, y: 2.36 }, n3: { x: 8.64, y: 4.24 }, n4: { x: 7.34, y: 6.81 }, n5: { x: 64.2, y: 10.25 },
    n6: { x: 16.64, y: 13.19 }, n7: { x: 46.48, y: 15.19 }, n8: { x: 53.31, y: 15.32 }, n9: { x: 26.64, y: 15.75 }, n11: { x: 12.11, y: 17.64 },
    n12: { x: 67.58, y: 18.61 }, n13: { x: 64.22, y: 20.14 }, n14: { x: 13.8, y: 22.18 }, n15: { x: 7.15, y: 22.36 }, n16: { x: 64.34, y: 22.64 },
    n17: { x: 17.27, y: 24.72 }, n18: { x: 18.48, y: 24.58 }, n19: { x: 63.52, y: 24.72 }, n20: { x: 53.13, y: 25.69 }, n21: { x: 20.08, y: 26.31 },
    n22: { x: 62.09, y: 26.53 }, n23: { x: 7.66, y: 27.5 }, n24: { x: 73.05, y: 27.5 }, n26: { x: 37.81, y: 30.14 }, n27: { x: 46.09, y: 31.25 },
    n28: { x: 58.67, y: 32.27 }, n29: { x: 20.47, y: 32.08 }, n30: { x: 78.16, y: 32.44 }, n31: { x: 47.81, y: 32.92 }, n32: { x: 46.37, y: 33.75 },
    n33: { x: 54.8, y: 37.42 }, n34: { x: 44.84, y: 36.39 }, n35: { x: 43.16, y: 39.24 }, n36: { x: 41.6, y: 42.26 }, n37: { x: 80.92, y: 44.58 },
    n38: { x: 82.73, y: 44.58 }, n39: { x: 58.67, y: 45.28 }, n40: { x: 73.83, y: 45.28 }, n41: { x: 56.99, y: 45.69 }, n42: { x: 41.82, y: 46.94 },
    n43: { x: 19.14, y: 48.06 }, n44: { x: 94.45, y: 47.92 }, n45: { x: 6.48, y: 48.89 }, n46: { x: 83.52, y: 51.58 }, n47: { x: 1.48, y: 51.25 },
    n48: { x: 54.84, y: 53.35 }, n49: { x: 44.92, y: 53.08 }, n50: { x: 46.33, y: 53.89 }, n51: { x: 53.03, y: 56.19 }, n52: { x: 56.88, y: 57.36 },
    n53: { x: 19.69, y: 60.14 }, n54: { x: 44.22, y: 61.25 }, n55: { x: 58.98, y: 61.11 }, n56: { x: 60.23, y: 63.06 }, n57: { x: 43.93, y: 64.49 },
    n59: { x: 33.44, y: 67.08 }, n60: { x: 20.94, y: 68.98 }, n61: { x: 74.61, y: 68.33 }, n62: { x: 76.48, y: 68.33 }, n63: { x: 45.47, y: 69.03 },
    n64: { x: 28.52, y: 69.64 }, n65: { x: 30.62, y: 69.7 }, n66: { x: 11.64, y: 69.93 }, n67: { x: 78.65, y: 70.81 }, n68: { x: 26.8, y: 70.56 },
    n69: { x: 53.28, y: 71.25 }, n70: { x: 67.93, y: 72.16 }, n71: { x: 28.18, y: 73.06 }, n72: { x: 23.83, y: 72.81 }, n73: { x: 18.83, y: 72.78 },
    n74: { x: 10.39, y: 73.19 }, n75: { x: 19.96, y: 75.69 }, n76: { x: 81.02, y: 77.78 }, n77: { x: 15.23, y: 80.83 }, n78: { x: 66.6, y: 80.97 },
    n79: { x: 64.14, y: 80.97 }, n80: { x: 31.95, y: 81.73 }, n81: { x: 32.76, y: 84.26 }, n82: { x: 80.94, y: 84.31 }, n83: { x: 34.84, y: 87.73 },
    n84: { x: 68.46, y: 87.82 }, n85: { x: 79.91, y: 89.01 }, n86: { x: 12.11, y: 89.31 }, n87: { x: 23.05, y: 89.58 }, n88: { x: 65.95, y: 90.69 },
    n89: { x: 46.17, y: 96.53 }, n91: { x: 52.89, y: 10.14 }, n92: { x: 45.39, y: 4.31 }, n93: { x: 45.55, y: 6.53 }, n94: { x: 45.55, y: 8.47 },
    n95: { x: 45.86, y: 11.53 }, n96: { x: 46.48, y: 14.31 }, n97: { x: 9.45, y: 3.47 }, n98: { x: 11.02, y: 3.47 }, n99: { x: 16.02, y: 3.19 },
    n100: { x: 16.64, y: 3.47 }, n101: { x: 17.42, y: 4.03 }, n102: { x: 18.2, y: 4.03 }, n103: { x: 19.3, y: 4.31 }, n104: { x: 20.39, y: 4.58 },
    n105: { x: 21.8, y: 4.86 }, n106: { x: 22.27, y: 5.42 }, n107: { x: 23.05, y: 5.69 }, n108: { x: 24.45, y: 6.81 }, n109: { x: 25.08, y: 7.92 },
    n110: { x: 25.7, y: 10.42 }, n111: { x: 26.02, y: 10.97 }, n112: { x: 7.11, y: 7.36 }, n113: { x: 6.95, y: 10.42 }, n114: { x: 6.33, y: 12.92 },
    n115: { x: 6.48, y: 18.19 }, n116: { x: 64.61, y: 12.08 }, n117: { x: 64.61, y: 16.81 }, n118: { x: 16.64, y: 16.81 }, n119: { x: 18.52, y: 22.36 },
    n120: { x: 47.89, y: 15.14 }, n121: { x: 48.83, y: 14.58 }, n122: { x: 51.02, y: 14.58 }, n123: { x: 52.42, y: 14.86 }, n124: { x: 53.05, y: 15.42 },
    n125: { x: 45.86, y: 15.42 }, n126: { x: 45.39, y: 17.08 }, n127: { x: 45.39, y: 23.47 }, n128: { x: 45.55, y: 26.25 }, n129: { x: 45.7, y: 27.92 },
    n130: { x: 53.98, y: 16.25 }, n131: { x: 54.3, y: 17.36 }, n132: { x: 54.3, y: 18.75 }, n133: { x: 53.52, y: 22.08 }, n134: { x: 25.7, y: 15.69 },
    n135: { x: 23.67, y: 17.36 }, n136: { x: 21.64, y: 21.53 }, n137: { x: 20.08, y: 25.69 }, n138: { x: 27.89, y: 16.53 }, n139: { x: 28.83, y: 18.47 },
    n140: { x: 30.55, y: 19.86 }, n141: { x: 30.86, y: 19.86 }, n142: { x: 31.17, y: 20.42 }, n143: { x: 31.95, y: 20.97 }, n144: { x: 33.52, y: 23.47 },
    n145: { x: 33.83, y: 23.47 }, n146: { x: 35.86, y: 25.42 }, n147: { x: 36.33, y: 26.25 }, n148: { x: 36.95, y: 28.47 }, n149: { x: 73.98, y: 16.25 },
    n150: { x: 70.7, y: 16.25 }, n151: { x: 68.36, y: 17.64 }, n152: { x: 13.2, y: 19.31 }, n153: { x: 13.2, y: 19.86 }, n154: { x: 13.52, y: 20.69 },
    n155: { x: 13.52, y: 21.53 }, n156: { x: 65.86, y: 20.14 }, n157: { x: 64.45, y: 21.81 }, n158: { x: 64.14, y: 21.81 }, n159: { x: 12.58, y: 22.92 },
    n160: { x: 10.39, y: 22.92 }, n161: { x: 9.3, y: 22.36 }, n162: { x: 14.45, y: 23.19 }, n163: { x: 15.39, y: 23.75 }, n164: { x: 16.33, y: 24.86 },
    n165: { x: 16.95, y: 25.14 }, n166: { x: 6.95, y: 22.92 }, n167: { x: 6.8, y: 25.69 }, n168: { x: 63.98, y: 23.47 }, n169: { x: 63.98, y: 24.31 },
    n170: { x: 64.92, y: 22.92 }, n171: { x: 67.11, y: 22.36 }, n172: { x: 68.2, y: 22.36 }, n173: { x: 70.86, y: 24.58 }, n174: { x: 17.58, y: 24.31 },
    n175: { x: 18.67, y: 25.14 }, n176: { x: 53.05, y: 27.64 }, n177: { x: 53.36, y: 28.75 }, n178: { x: 53.36, y: 30.14 }, n179: { x: 53.52, y: 33.75 },
    n180: { x: 53.36, y: 34.31 }, n181: { x: 21.33, y: 27.92 }, n182: { x: 21.33, y: 28.75 }, n183: { x: 20.7, y: 30.69 }, n184: { x: 7.89, y: 27.92 },
    n185: { x: 9.14, y: 28.19 }, n186: { x: 17.11, y: 28.47 }, n187: { x: 17.73, y: 27.92 }, n188: { x: 18.52, y: 27.92 }, n189: { x: 20.08, y: 27.64 },
    n190: { x: 73.83, y: 28.47 }, n191: { x: 74.61, y: 28.75 }, n192: { x: 76.95, y: 30.69 }, n193: { x: 38.36, y: 31.81 }, n194: { x: 38.36, y: 32.64 },
    n195: { x: 38.98, y: 34.86 }, n196: { x: 38.98, y: 35.42 }, n197: { x: 39.77, y: 37.36 }, n198: { x: 41.02, y: 42.36 }, n199: { x: 57.73, y: 34.03 },
    n200: { x: 57.11, y: 36.25 }, n201: { x: 56.48, y: 37.64 }, n202: { x: 20.23, y: 32.64 }, n203: { x: 20.23, y: 33.47 }, n204: { x: 19.77, y: 35.42 },
    n205: { x: 19.77, y: 36.81 }, n206: { x: 19.45, y: 38.47 }, n207: { x: 19.45, y: 41.53 }, n208: { x: 19.3, y: 44.31 }, n209: { x: 78.83, y: 34.03 },
    n210: { x: 79.3, y: 36.53 }, n211: { x: 79.45, y: 38.47 }, n212: { x: 80.39, y: 41.81 }, n213: { x: 48.36, y: 32.64 }, n214: { x: 50.08, y: 32.64 },
    n215: { x: 51.64, y: 33.19 }, n216: { x: 52.27, y: 33.75 }, n217: { x: 56.64, y: 41.81 }, n218: { x: 56.95, y: 43.75 }, n219: { x: 41.33, y: 43.19 },
    n220: { x: 41.33, y: 44.86 }, n221: { x: 80.23, y: 44.58 }, n222: { x: 78.05, y: 44.86 }, n223: { x: 75.55, y: 45.14 }, n224: { x: 81.95, y: 46.81 },
    n225: { x: 83.67, y: 47.92 }, n226: { x: 88.2, y: 47.92 }, n227: { x: 92.89, y: 47.64 }, n228: { x: 60.55, y: 44.86 }, n229: { x: 62.11, y: 44.58 },
    n230: { x: 66.33, y: 44.31 }, n231: { x: 69.61, y: 44.58 }, n232: { x: 72.11, y: 44.86 }, n233: { x: 58.05, y: 45.69 }, n234: { x: 41.33, y: 46.25 },
    n235: { x: 38.67, y: 46.53 }, n236: { x: 36.64, y: 47.64 }, n237: { x: 35.55, y: 47.64 }, n238: { x: 34.77, y: 47.92 }, n239: { x: 33.2, y: 48.75 },
    n240: { x: 30.08, y: 48.75 }, n241: { x: 29.14, y: 48.19 }, n242: { x: 26.95, y: 48.19 }, n243: { x: 25.7, y: 47.92 }, n244: { x: 21.48, y: 47.64 },
    n245: { x: 20.7, y: 47.36 }, n246: { x: 42.11, y: 48.19 }, n247: { x: 43.05, y: 50.14 }, n248: { x: 17.27, y: 48.19 }, n249: { x: 14.77, y: 48.47 },
    n250: { x: 8.36, y: 48.47 }, n251: { x: 19.14, y: 52.64 }, n252: { x: 19.3, y: 55.14 }, n253: { x: 19.45, y: 57.92 }, n254: { x: 81.95, y: 55.69 },
    n255: { x: 81.64, y: 57.08 }, n256: { x: 81.02, y: 58.47 }, n257: { x: 79.77, y: 62.36 }, n258: { x: 78.52, y: 69.03 }, n259: { x: 55.55, y: 53.75 },
    n260: { x: 53.83, y: 55.42 }, n261: { x: 45.55, y: 53.19 }, n262: { x: 44.92, y: 55.69 }, n263: { x: 44.77, y: 57.36 }, n264: { x: 48.36, y: 55.97 },
    n265: { x: 49.92, y: 56.81 }, n266: { x: 51.64, y: 56.81 }, n267: { x: 52.58, y: 56.53 }, n268: { x: 52.89, y: 57.08 }, n269: { x: 52.89, y: 67.92 },
    n270: { x: 20.23, y: 65.42 }, n271: { x: 44.14, y: 63.47 }, n272: { x: 61.8, y: 65.42 }, n273: { x: 62.73, y: 66.25 }, n274: { x: 64.3, y: 67.08 },
    n275: { x: 67.11, y: 69.86 }, n276: { x: 67.73, y: 70.69 }, n277: { x: 43.36, y: 64.31 }, n278: { x: 42.42, y: 62.92 }, n279: { x: 41.33, y: 62.08 },
    n280: { x: 38.2, y: 61.81 }, n281: { x: 37.42, y: 62.08 }, n282: { x: 36.48, y: 62.64 }, n283: { x: 36.17, y: 63.19 }, n284: { x: 35.39, y: 63.75 },
    n285: { x: 45.23, y: 67.08 }, n286: { x: 10.39, y: 67.36 }, n287: { x: 10.7, y: 68.75 }, n288: { x: 11.33, y: 69.86 }, n289: { x: 32.89, y: 68.19 },
    n290: { x: 21.48, y: 70.42 }, n291: { x: 22.11, y: 70.69 }, n292: { x: 22.42, y: 71.25 }, n293: { x: 22.73, y: 71.25 }, n294: { x: 23.52, y: 72.08 },
    n295: { x: 72.89, y: 69.03 }, n296: { x: 72.42, y: 69.58 }, n297: { x: 72.11, y: 69.58 }, n298: { x: 71.64, y: 70.14 }, n299: { x: 70.86, y: 70.42 },
    n300: { x: 70.08, y: 71.25 }, n301: { x: 68.67, y: 72.08 }, n302: { x: 77.42, y: 69.03 }, n303: { x: 45.55, y: 71.25 }, n304: { x: 45.7, y: 73.75 },
    n305: { x: 46.02, y: 75.14 }, n306: { x: 45.86, y: 80.69 }, n307: { x: 45.7, y: 86.25 }, n308: { x: 45.86, y: 91.25 }, n309: { x: 28.83, y: 69.86 },
    n310: { x: 31.17, y: 69.86 }, n311: { x: 30.7, y: 71.53 }, n312: { x: 30.7, y: 72.92 }, n313: { x: 30.7, y: 73.75 }, n314: { x: 30.86, y: 79.86 },
    n315: { x: 31.33, y: 81.25 }, n316: { x: 29.14, y: 71.25 }, n317: { x: 12.73, y: 69.03 }, n318: { x: 14.61, y: 69.03 }, n319: { x: 16.17, y: 69.86 },
    n320: { x: 17.73, y: 71.25 }, n321: { x: 11.64, y: 70.69 }, n322: { x: 80.23, y: 74.58 }, n323: { x: 24.3, y: 72.92 }, n324: { x: 53.36, y: 80.14 },
    n325: { x: 53.2, y: 85.42 }, n326: { x: 53.05, y: 99.31 }, n327: { x: 67.89, y: 73.75 }, n328: { x: 67.58, y: 74.86 }, n329: { x: 67.42, y: 76.53 },
    n330: { x: 66.8, y: 78.75 }, n331: { x: 27.11, y: 75.14 }, n332: { x: 25.86, y: 79.58 }, n333: { x: 24.92, y: 81.53 }, n334: { x: 23.67, y: 73.47 },
    n335: { x: 23.05, y: 74.03 }, n336: { x: 21.33, y: 74.86 }, n337: { x: 20.55, y: 75.69 }, n338: { x: 19.77, y: 74.58 }, n339: { x: 19.61, y: 76.53 },
    n340: { x: 17.89, y: 77.64 }, n341: { x: 17.58, y: 78.19 }, n342: { x: 16.48, y: 79.03 }, n343: { x: 81.33, y: 79.58 }, n344: { x: 81.17, y: 80.42 },
    n345: { x: 81.33, y: 81.81 }, n346: { x: 14.3, y: 81.81 }, n347: { x: 13.36, y: 83.47 }, n348: { x: 13.05, y: 85.69 }, n349: { x: 66.8, y: 81.81 },
    n350: { x: 67.42, y: 82.92 }, n351: { x: 68.05, y: 85.14 }, n352: { x: 32.11, y: 82.92 }, n353: { x: 67.89, y: 88.19 }, n354: { x: 69.45, y: 91.53 },
    n355: { x: 71.48, y: 94.58 }, n356: { x: 72.73, y: 95.69 }, n357: { x: 73.2, y: 95.69 }, n358: { x: 74.45, y: 96.53 }, n359: { x: 74.92, y: 96.53 },
    n360: { x: 75.39, y: 97.08 }, n361: { x: 75.86, y: 97.08 }, n362: { x: 76.64, y: 97.92 }, n363: { x: 77.27, y: 99.03 }, n364: { x: 77.73, y: 99.03 },
    n365: { x: 78.52, y: 96.81 }, n366: { x: 78.98, y: 94.31 }, n367: { x: 79.14, y: 92.36 }, n368: { x: 79.45, y: 91.53 }
  },
  edges: [
    ['n1', 'n91'], ['n91', 'n8'], ['n2', 'n92'], ['n92', 'n93'], ['n93', 'n94'],
    ['n94', 'n95'], ['n95', 'n96'], ['n96', 'n7'], ['n3', 'n97'], ['n97', 'n98'],
    ['n98', 'n99'], ['n99', 'n100'], ['n100', 'n101'], ['n101', 'n102'], ['n102', 'n103'],
    ['n103', 'n104'], ['n104', 'n105'], ['n105', 'n106'], ['n106', 'n107'], ['n107', 'n108'],
    ['n108', 'n109'], ['n109', 'n110'], ['n110', 'n111'], ['n111', 'n9'], ['n3', 'n4'],
    ['n4', 'n112'], ['n112', 'n113'], ['n113', 'n114'], ['n114', 'n115'], ['n115', 'n15'],
    ['n5', 'n116'], ['n116', 'n117'], ['n117', 'n13'], ['n6', 'n118'], ['n118', 'n119'],
    ['n119', 'n18'], ['n7', 'n120'], ['n120', 'n121'], ['n121', 'n122'], ['n122', 'n123'],
    ['n123', 'n124'], ['n124', 'n8'], ['n7', 'n125'], ['n125', 'n126'], ['n126', 'n127'],
    ['n127', 'n128'], ['n128', 'n129'], ['n129', 'n27'], ['n8', 'n130'], ['n130', 'n131'],
    ['n131', 'n132'], ['n132', 'n133'], ['n133', 'n20'], ['n9', 'n134'], ['n134', 'n135'],
    ['n135', 'n136'], ['n136', 'n137'], ['n137', 'n21'], ['n9', 'n138'], ['n138', 'n139'],
    ['n139', 'n140'], ['n140', 'n141'], ['n141', 'n142'], ['n142', 'n143'], ['n143', 'n144'],
    ['n144', 'n145'], ['n145', 'n146'], ['n146', 'n147'], ['n147', 'n148'], ['n148', 'n26'],
    ['n149', 'n150'], ['n150', 'n151'], ['n151', 'n12'], ['n11', 'n152'], ['n152', 'n153'],
    ['n153', 'n154'], ['n154', 'n155'], ['n155', 'n14'], ['n12', 'n156'], ['n156', 'n157'],
    ['n157', 'n16'], ['n13', 'n158'], ['n158', 'n16'], ['n14', 'n159'], ['n159', 'n160'],
    ['n160', 'n161'], ['n161', 'n15'], ['n14', 'n162'], ['n162', 'n163'], ['n163', 'n164'],
    ['n164', 'n165'], ['n165', 'n17'], ['n15', 'n166'], ['n166', 'n167'], ['n167', 'n23'],
    ['n16', 'n168'], ['n168', 'n169'], ['n169', 'n19'], ['n16', 'n170'], ['n170', 'n171'],
    ['n171', 'n172'], ['n172', 'n173'], ['n173', 'n24'], ['n17', 'n174'], ['n174', 'n18'],
    ['n18', 'n175'], ['n175', 'n21'], ['n19', 'n22'], ['n20', 'n176'], ['n176', 'n177'],
    ['n177', 'n178'], ['n178', 'n179'], ['n179', 'n180'], ['n180', 'n33'], ['n21', 'n181'],
    ['n181', 'n182'], ['n182', 'n183'], ['n183', 'n29'], ['n22', 'n28'], ['n23', 'n184'],
    ['n184', 'n185'], ['n185', 'n186'], ['n186', 'n187'], ['n187', 'n188'], ['n188', 'n189'],
    ['n24', 'n190'], ['n190', 'n191'], ['n191', 'n192'], ['n192', 'n30'], ['n26', 'n193'],
    ['n193', 'n194'], ['n194', 'n195'], ['n195', 'n196'], ['n196', 'n197'], ['n197', 'n198'],
    ['n198', 'n36'], ['n27', 'n32'], ['n28', 'n199'], ['n199', 'n200'], ['n200', 'n201'],
    ['n201', 'n33'], ['n29', 'n202'], ['n202', 'n203'], ['n203', 'n204'], ['n204', 'n205'],
    ['n205', 'n206'], ['n206', 'n207'], ['n207', 'n208'], ['n208', 'n43'], ['n30', 'n209'],
    ['n209', 'n210'], ['n210', 'n211'], ['n211', 'n212'], ['n212', 'n37'], ['n31', 'n213'],
    ['n213', 'n214'], ['n214', 'n215'], ['n215', 'n216'], ['n216', 'n33'], ['n31', 'n32'],
    ['n32', 'n34'], ['n33', 'n217'], ['n217', 'n218'], ['n218', 'n41'], ['n34', 'n35'],
    ['n35', 'n36'], ['n36', 'n219'], ['n219', 'n220'], ['n220', 'n42'], ['n37', 'n221'],
    ['n221', 'n222'], ['n222', 'n223'], ['n223', 'n40'], ['n37', 'n38'], ['n37', 'n224'],
    ['n224', 'n225'], ['n225', 'n226'], ['n226', 'n227'], ['n227', 'n44'], ['n39', 'n228'],
    ['n228', 'n229'], ['n229', 'n230'], ['n230', 'n231'], ['n231', 'n232'], ['n232', 'n40'],
    ['n39', 'n233'], ['n233', 'n41'], ['n41', 'n48'], ['n42', 'n234'], ['n234', 'n235'],
    ['n235', 'n236'], ['n236', 'n237'], ['n237', 'n238'], ['n238', 'n239'], ['n239', 'n240'],
    ['n240', 'n241'], ['n241', 'n242'], ['n242', 'n243'], ['n243', 'n244'], ['n244', 'n245'],
    ['n245', 'n43'], ['n42', 'n246'], ['n246', 'n247'], ['n247', 'n49'], ['n43', 'n248'],
    ['n248', 'n249'], ['n249', 'n250'], ['n250', 'n45'], ['n43', 'n251'], ['n251', 'n252'],
    ['n252', 'n253'], ['n253', 'n53'], ['n45', 'n47'], ['n46', 'n254'], ['n254', 'n255'],
    ['n255', 'n256'], ['n256', 'n257'], ['n257', 'n258'], ['n258', 'n67'], ['n48', 'n259'],
    ['n259', 'n52'], ['n48', 'n260'], ['n260', 'n51'], ['n49', 'n261'], ['n261', 'n50'],
    ['n49', 'n262'], ['n262', 'n263'], ['n263', 'n54'], ['n50', 'n264'], ['n264', 'n265'],
    ['n265', 'n266'], ['n266', 'n267'], ['n267', 'n51'], ['n51', 'n268'], ['n268', 'n269'],
    ['n269', 'n69'], ['n52', 'n55'], ['n53', 'n270'], ['n270', 'n60'], ['n54', 'n271'],
    ['n271', 'n57'], ['n55', 'n56'], ['n56', 'n272'], ['n272', 'n273'], ['n273', 'n274'],
    ['n274', 'n275'], ['n275', 'n276'], ['n276', 'n70'], ['n57', 'n277'], ['n277', 'n278'],
    ['n278', 'n279'], ['n279', 'n280'], ['n280', 'n281'], ['n281', 'n282'], ['n282', 'n283'],
    ['n283', 'n284'], ['n284', 'n59'], ['n57', 'n285'], ['n285', 'n63'], ['n286', 'n287'],
    ['n287', 'n288'], ['n288', 'n66'], ['n59', 'n289'], ['n289', 'n65'], ['n60', 'n290'],
    ['n290', 'n291'], ['n291', 'n292'], ['n292', 'n293'], ['n293', 'n294'], ['n294', 'n72'],
    ['n61', 'n62'], ['n61', 'n295'], ['n295', 'n296'], ['n296', 'n297'], ['n297', 'n298'],
    ['n298', 'n299'], ['n299', 'n300'], ['n300', 'n301'], ['n301', 'n70'], ['n62', 'n302'],
    ['n302', 'n67'], ['n63', 'n303'], ['n303', 'n304'], ['n304', 'n305'], ['n305', 'n306'],
    ['n306', 'n307'], ['n307', 'n308'], ['n308', 'n89'], ['n64', 'n68'], ['n64', 'n309'],
    ['n309', 'n65'], ['n65', 'n310'], ['n310', 'n311'], ['n311', 'n312'], ['n312', 'n313'],
    ['n313', 'n314'], ['n314', 'n315'], ['n315', 'n80'], ['n65', 'n316'], ['n316', 'n71'],
    ['n66', 'n317'], ['n317', 'n318'], ['n318', 'n319'], ['n319', 'n320'], ['n320', 'n73'],
    ['n66', 'n321'], ['n321', 'n74'], ['n67', 'n322'], ['n322', 'n76'], ['n68', 'n323'],
    ['n323', 'n72'], ['n69', 'n324'], ['n324', 'n325'], ['n325', 'n326'], ['n70', 'n327'],
    ['n327', 'n328'], ['n328', 'n329'], ['n329', 'n330'], ['n330', 'n78'], ['n71', 'n331'],
    ['n331', 'n332'], ['n332', 'n333'], ['n333', 'n87'], ['n72', 'n334'], ['n334', 'n335'],
    ['n335', 'n336'], ['n336', 'n337'], ['n337', 'n75'], ['n73', 'n338'], ['n338', 'n75'],
    ['n75', 'n339'], ['n339', 'n340'], ['n340', 'n341'], ['n341', 'n342'], ['n342', 'n77'],
    ['n76', 'n343'], ['n343', 'n344'], ['n344', 'n345'], ['n345', 'n82'], ['n77', 'n346'],
    ['n346', 'n347'], ['n347', 'n348'], ['n348', 'n86'], ['n78', 'n79'], ['n78', 'n349'],
    ['n349', 'n350'], ['n350', 'n351'], ['n351', 'n84'], ['n80', 'n352'], ['n352', 'n81'],
    ['n81', 'n83'], ['n82', 'n85'], ['n84', 'n353'], ['n353', 'n88'], ['n84', 'n354'],
    ['n354', 'n355'], ['n355', 'n356'], ['n356', 'n357'], ['n357', 'n358'], ['n358', 'n359'],
    ['n359', 'n360'], ['n360', 'n361'], ['n361', 'n362'], ['n362', 'n363'], ['n363', 'n364'],
    ['n364', 'n365'], ['n365', 'n366'], ['n366', 'n367'], ['n367', 'n368'], ['n368', 'n85']
  ]
};

// Старые id из сохранённых маршрутов
const LOCATION_ALIASES = { 'Workshops': 'workshop-1', 'Volleyball court': 'volleyball' };

// Номер домика (мастерской 1-7), если он указан в запросе пользователя.
function findRequestedWorkshop(text) {
  if (!text) return null;
  const s = String(text).toLowerCase();
  // Слова про домик или мастерскую. Дом "домашний" и т.п. не подходят.
  const re = /(?<![а-яёa-z])(?:дом(?:ик|ік)?(?:е|и|у|а|ом|ике|ика|ику|ік|іка)?|мастерск[а-яё]*|мастер[\s-]?класс[а-яё]*|майстэрн[а-яё]*|хатк[а-яё]*|хат[аыуеой]{0,2}|workshop)(?![а-яёa-z])/g;
  let m;
  while ((m = re.exec(s))) {
    // Число сразу после слова: «домик 5», «домике № 5», «мастерская номер 3».
    const after = s.slice(m.index + m[0].length).match(/^\s*(?:№\s*|номер\s*|под\s+номером\s*)?(\d+)/);
    if (after) {
      const value = parseInt(after[1], 10);
      if (value >= 1 && value <= 7) return value;
    }
    // Число сразу перед словом: «в 5 домике», «5-м домике», «3 мастерская».
    const before = s.slice(0, m.index).match(/(\d+)\s*(?:[- ]?(?:й|ий|ый|ой|ом|ем|м|му|го|і|ы))?\s*$/);
    if (before) {
      const value = parseInt(before[1], 10);
      if (value >= 1 && value <= 7) return value;
    }
  }
  return null;
}

// Главные точки маршрута — только локации из PARK_LOCATIONS.
function getLocationById(id) {
  if (typeof id !== 'string') return null;
  const key = LOCATION_ALIASES[id] || id;
  return PARK_LOCATIONS.find(l => l.id === key) || null;
}

// Ближайшая точка дорожки к координатам локации.
function nearestNodeId(x, y) {
  let best = null, bestD = Infinity;
  Object.keys(PARK_PATHS.nodes).forEach(key => {
    const n = PARK_PATHS.nodes[key];
    const d = Math.hypot(n.x - x, n.y - y);
    if (d < bestD) { bestD = d; best = key; }
  });
  return best;
}

function getLocationNode(id) {
  const loc = getLocationById(id);
  return loc ? nearestNodeId(loc.x, loc.y) : null;
}

function findPathOnGraph(startId, endId) {
  const nodes = PARK_PATHS.nodes;
  const edges = PARK_PATHS.edges;
  const adj = {};
  Object.keys(nodes).forEach(k => adj[k] = []);
  edges.forEach(([a, b]) => {
    const da = Math.hypot(nodes[a].x - nodes[b].x, nodes[a].y - nodes[b].y);
    adj[a].push({ to: b, w: da });
    adj[b].push({ to: a, w: da });
  });

  const dist = {}, prev = {};
  Object.keys(nodes).forEach(k => { dist[k] = Infinity; prev[k] = null; });
  dist[startId] = 0;
  const visited = new Set();

  while (visited.size < Object.keys(nodes).length) {
    let u = null, best = Infinity;
    for (const k in dist) {
      if (!visited.has(k) && dist[k] < best) { best = dist[k]; u = k; }
    }
    if (u === null || dist[u] === Infinity) break;
    visited.add(u);
    if (u === endId) break;
    adj[u].forEach(({ to, w }) => {
      const nd = dist[u] + w;
      if (nd < dist[to]) { dist[to] = nd; prev[to] = u; }
    });
  }

  if (dist[endId] === Infinity) return null;
  const path = [];
  let cur = endId;
  while (cur) { path.unshift(cur); cur = prev[cur]; }
  return path;
}

// Длина пути между двумя точками по дорожкам парка, а не по прямой
function pathDistanceBetweenNodes(nodeA, nodeB) {
  if (!nodeA || !nodeB) return Infinity;
  if (nodeA === nodeB) return 0;
  const path = findPathOnGraph(nodeA, nodeB);
  if (!path) return Infinity;
  let len = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const a = PARK_PATHS.nodes[path[i]];
    const b = PARK_PATHS.nodes[path[i + 1]];
    len += Math.hypot(a.x - b.x, a.y - b.y);
  }
  return len;
}

function edgeKey(a, b) {
  return a < b ? a + '|' + b : b + '|' + a;
}

// Путь между узлами дорожки с кэшем: рёбра и длина.
function nodePathInfo(nodeA, nodeB, cache) {
  const key = edgeKey(nodeA, nodeB);
  if (cache[key]) return cache[key];
  const nodes = PARK_PATHS.nodes;
  const path = findPathOnGraph(nodeA, nodeB);
  const edges = [];
  let length = 0;
  if (path) {
    for (let j = 0; j < path.length - 1; j++) {
      const p = nodes[path[j]], q = nodes[path[j + 1]];
      edges.push([path[j], path[j + 1]]);
      length += Math.hypot(p.x - q.x, p.y - q.y);
    }
  }
  cache[key] = { edges, length };
  return cache[key];
}

// Длина пути по дорожкам и длина повторных проходов.
// Повторный проход — когда по одному и тому же ребру дорожки идут дважды.
function routeWalkStats(order, cache) {
  cache = cache || {};
  const nodes = PARK_PATHS.nodes;
  const usage = {};
  const edgeLength = {};
  let length = 0;

  for (let i = 0; i < order.length - 1; i++) {
    const a = getLocationById(order[i]);
    const b = getLocationById(order[i + 1]);
    if (!a || !b) continue;
    const na = nearestNodeId(a.x, a.y);
    const nb = nearestNodeId(b.x, b.y);
    const naPos = nodes[na], nbPos = nodes[nb];
    // Подход от локации к дорожке и обратно.
    length += Math.hypot(a.x - naPos.x, a.y - naPos.y);
    length += Math.hypot(b.x - nbPos.x, b.y - nbPos.y);

    const info = nodePathInfo(na, nb, cache);
    length += info.length;
    info.edges.forEach(([u, v]) => {
      const key = edgeKey(u, v);
      usage[key] = (usage[key] || 0) + 1;
      if (edgeLength[key] === undefined) {
        const p = nodes[u], q = nodes[v];
        edgeLength[key] = Math.hypot(p.x - q.x, p.y - q.y);
      }
    });
  }

  let repeatLength = 0;
  Object.keys(usage).forEach(key => {
    if (usage[key] > 1) repeatLength += (usage[key] - 1) * edgeLength[key];
  });

  return { length, repeatLength };
}

function optimizeRouteOrder(routeIds) {
  // Берём только главные точки из PARK_LOCATIONS и убираем повторы.
  const unique = [];
  (routeIds || []).forEach(id => {
    const loc = getLocationById(id);
    if (loc && !unique.includes(loc.id)) unique.push(loc.id);
  });
  if (unique.length < 3) return unique;

  const cache = {};
  // Главное — не ходить дважды по одной дорожке, потом — короче путь.
  const scoreOf = order => {
    const stats = routeWalkStats(order, cache);
    return stats.length + stats.repeatLength * 1000;
  };

  let best = null;
  if (unique.length <= 6) {
    let bestScore = Infinity;
    const used = new Array(unique.length).fill(false);
    const current = [];
    const backtrack = () => {
      if (current.length === unique.length) {
        const score = scoreOf(current);
        if (score < bestScore) { bestScore = score; best = current.slice(); }
        return;
      }
      for (let i = 0; i < unique.length; i++) {
        if (used[i]) continue;
        used[i] = true; current.push(unique[i]);
        backtrack();
        current.pop(); used[i] = false;
      }
    };
    backtrack();
  } else {
    // Для длинных маршрутов: жадный старт с каждого конца и улучшение перестановками.
    let bestScore = Infinity;
    unique.forEach(startId => {
      const order = [startId];
      const rest = unique.filter(id => id !== startId);
      while (rest.length) {
        let pick = 0, pickScore = Infinity;
        rest.forEach((id, idx) => {
          const s = scoreOf([...order, id]);
          if (s < pickScore) { pickScore = s; pick = idx; }
        });
        order.push(rest.splice(pick, 1)[0]);
      }
      let score = scoreOf(order);
      let improved = true;
      while (improved) {
        improved = false;
        for (let i = 0; i < order.length - 1; i++) {
          for (let j = i + 1; j < order.length; j++) {
            const candidate = order.slice(0, i).concat(order.slice(i, j + 1).reverse(), order.slice(j + 1));
            const cScore = scoreOf(candidate);
            if (cScore < score - 1e-9) { order.splice(0, order.length, ...candidate); score = cScore; improved = true; }
          }
        }
      }
      if (score < bestScore) { bestScore = score; best = order.slice(); }
    });
  }
  return best || unique;
}

async function getRouteFromAI(answers) {
  // Если человек назвал конкретный домик, ведём только в него.
  const requestedHouse = findRequestedWorkshop(answers);
  if (requestedHouse) return ['workshop-' + requestedHouse];

  const locationList = PARK_LOCATIONS.map(l => `- ${l.id}: ${l.name} (${l.desc})`).join('\n');
  const allowedIds = PARK_LOCATIONS.map(l => l.id);

  const prompt = `Ты — помощник по парку.
Пользователь ответил: ${answers}

Вот доступные локации:
${locationList}

Если в запросе указан номер домика (мастерской), выбери только эту мастерскую (workshop-N).
Иначе выбери 4-6 локаций в логичном порядке.
Ответь ТОЛЬКО JSON-массивом id. Пример: ["bagach","kupalle"].`;

  const AI_WORKER_URL = 'https://delicate-tree-699e.l7ksf19.workers.dev';

try {
    const response = await fetch(AI_WORKER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'openrouter/free',
        messages: [{ role: 'user', content: prompt }]
      })
    });

    const raw = await response.text();
    let data = null;
    try { data = JSON.parse(raw); } catch (e) { data = null; }

    if (!response.ok) {
      throw new Error(data?.error?.message || 'Ошибка ' + response.status);
    }
    if (!data) {
      throw new Error('Ответ не JSON');
    }

    const text = data.choices[0].message.content.trim();
    const jsonMatch = text.match(/\[.*\]/s);
    
    if (!jsonMatch) throw new Error('ИИ вернул не JSON');
    
    let routeIds = JSON.parse(jsonMatch[0]);
    routeIds = [...new Set(routeIds.filter(id => allowedIds.includes(id)))].slice(0, 6);
    
    if (routeIds.length < 2) throw new Error('Недостаточно локаций');
    return routeIds;

  } catch (err) {
    console.warn('ИИ недоступен, используется локальный выбор:', err);
    const text = answers.toLowerCase();
    if (text.includes('скейт') || text.includes('движ') || text.includes('ролик') || text.includes('вело')) {
      return ['maslenitsa', 'skatepark', 'stage'];
    } else if (text.includes('дет') || text.includes('ребен') || text.includes('площадк')) {
      return ['sand-playground', 'kolyadovshchiki', 'bagach'];
    } else if (text.includes('спокой') || text.includes('тих') || text.includes('уедин')) {
      return ['workshop-2', 'workshop-3', 'bagach'];
    } else {
      return ['kupalle', 'bagach', 'maslenitsa', 'kolyadovshchiki'];
    }
  }
}

// Домики, куда пользователь записан на мастер-класс в день запроса маршрута.
async function getTodayWorkshopHouses() {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return [];

    const { data: signups } = await supabase
      .from('event_signups')
      .select('event_id')
      .eq('user_id', session.user.id);
    const ids = [...new Set((signups || []).map(s => s.event_id))];
    if (!ids.length) return [];

    const { data: events } = await supabase
      .from('events')
      .select('id, starts_at, house_number')
      .in('id', ids);

    const now = new Date();
    const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const dayEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime();
    const houses = [];
    (events || []).forEach(ev => {
      const time = new Date(ev.starts_at).getTime();
      const number = Number(ev.house_number);
      if (time >= dayStart && time < dayEnd && number >= 1 && number <= 7 && !houses.includes(number)) {
        houses.push(number);
      }
    });
    return houses;
  } catch (err) {
    console.warn('Не удалось проверить записи на мастер-класс:', err);
    return [];
  }
}

let currentRouteIds = null;

function drawSmoothRoute(routeIds, canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const mapImg = document.querySelector('.plan');
  if (!mapImg) return;

  if (!Array.isArray(routeIds)) return;
  // Берём только главные точки из PARK_LOCATIONS, без повторов подряд.
  const points = [];
  routeIds.forEach(id => {
    const loc = getLocationById(id);
    if (!loc) return;
    const last = points[points.length - 1];
    if (last && last.id === loc.id) return;
    points.push(loc);
  });
  if (!points.length) return;
  currentRouteIds = points.map(p => p.id);

  canvas.width = mapImg.clientWidth;
  canvas.height = mapImg.clientHeight;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (canvas.width === 0 || canvas.height === 0) return;

  // Линия: локация → ближайшая точка дорожки → дорожки → ближайшая точка → локация.
  const raw = [];
  const addPoint = (x, y) => {
    const last = raw[raw.length - 1];
    if (last && Math.abs(last.x - x) < 0.01 && Math.abs(last.y - y) < 0.01) return;
    raw.push({ x, y });
  };

  addPoint(points[0].x, points[0].y);
  for (let i = 0; i < points.length - 1; i++) {
    const a = nearestNodeId(points[i].x, points[i].y);
    const b = nearestNodeId(points[i + 1].x, points[i + 1].y);
    const path = findPathOnGraph(a, b);
    if (path) {
      path.forEach(nodeId => {
        const n = PARK_PATHS.nodes[nodeId];
        addPoint(n.x, n.y);
      });
    }
    addPoint(points[i + 1].x, points[i + 1].y);
  }

  // Если точка одна (например, только указанный домик), линию не рисуем — остаётся метка.
  if (raw.length >= 2) {
    const pts = raw.map(p => ({ x: (p.x / 100) * canvas.width, y: (p.y / 100) * canvas.height }));

    // Плавная линия по точкам дорожек: острые углы скругляются.
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    const corner = 18;
    for (let i = 1; i < pts.length - 1; i++) {
      const prev = pts[i - 1], cur = pts[i], next = pts[i + 1];
      const d1 = Math.hypot(cur.x - prev.x, cur.y - prev.y);
      const d2 = Math.hypot(next.x - cur.x, next.y - cur.y);
      if (d1 < 0.01 || d2 < 0.01) continue;
      const r1 = Math.min(corner, d1 / 2);
      const r2 = Math.min(corner, d2 / 2);
      const from = { x: cur.x + (prev.x - cur.x) * r1 / d1, y: cur.y + (prev.y - cur.y) * r1 / d1 };
      const to = { x: cur.x + (next.x - cur.x) * r2 / d2, y: cur.y + (next.y - cur.y) * r2 / d2 };
      ctx.lineTo(from.x, from.y);
      ctx.quadraticCurveTo(cur.x, cur.y, to.x, to.y);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last.x, last.y);

    ctx.strokeStyle = '#1769e0';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash([12, 8]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Номера ставим только на главные точки из PARK_LOCATIONS.
  points.forEach((loc, i) => {
    const x = (loc.x / 100) * canvas.width;
    const y = (loc.y / 100) * canvas.height;

    ctx.beginPath();
    ctx.arc(x, y, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#1769e0';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(i + 1, x, y);
  });
}

function redrawCurrentRoute() {
  const home = document.getElementById('section-home');
  if (!currentRouteIds || (home && home.hidden)) return;
  drawSmoothRoute(currentRouteIds, 'route-canvas');
}

window.addEventListener('resize', redrawCurrentRoute);

document.addEventListener('DOMContentLoaded', function () {
  const plan = document.querySelector('.plan');
  if (plan) plan.addEventListener('load', redrawCurrentRoute);
});

document.addEventListener('DOMContentLoaded', function () {
  const popups = document.querySelectorAll('.popup');
  function closeAll() { popups.forEach(p => p.classList.remove('is-open')); }

  window.openNewsPopup = function (title, content, imageUrl) {
    const popup = document.getElementById('news-popup');
    if (!popup) return;
    closeAll();

    const titleEl = popup.querySelector('#news-popup-title');
    const textEl = popup.querySelector('#news-popup-text');
    const img = popup.querySelector('#news-popup-img');

    if (titleEl) setTranslated(titleEl, title || '');
    if (textEl) setTranslated(textEl, content || '');

    if (imageUrl) {
      img.src = imageUrl;
      img.alt = title || '';
      img.style.display = 'block';
    } else {
      img.removeAttribute('src');
      img.alt = '';
      img.style.display = 'none';
    }

    popup.classList.add('is-open');
    popup.setAttribute('aria-hidden', 'false');
  };

  document.querySelectorAll('.pin').forEach(function (pin) {
    pin.addEventListener('click', function (event) {
      event.stopPropagation();
      const popup = document.getElementById('popup-' + pin.dataset.id);
      if (!popup) return;
      const isOpen = popup.classList.contains('is-open');
      closeAll();
      if (!isOpen) popup.classList.add('is-open');
    });
  });

  document.querySelectorAll('.popup__close').forEach(function (btn) {
    btn.addEventListener('click', function (event) { event.stopPropagation(); closeAll(); });
  });

  popups.forEach(function (popup) {
    popup.addEventListener('click', function (event) { if (event.target === popup) closeAll(); else event.stopPropagation(); });
  });

  document.addEventListener('click', closeAll);
  document.addEventListener('keydown', function (event) { if (event.key === 'Escape') closeAll(); });
});

document.addEventListener('DOMContentLoaded', function () {
  const helperBtn = document.querySelector('.helper');
  const modal = document.getElementById('ai-modal');
  const form = document.getElementById('ai-form');
  const input = document.getElementById('ai-input');
  if (!helperBtn || !modal) return;

  function closeModal() { if (modal.contains(document.activeElement)) helperBtn.focus(); modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); }

  helperBtn.addEventListener('click', function (event) { event.preventDefault(); modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); setTimeout(() => input && input.focus(), 50); });
  modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal(); });

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) { input.focus(); return; }

    try {
      const routeIdsRaw = await getRouteFromAI(value);
      let routeIds = optimizeRouteOrder(routeIdsRaw);

      // Если сегодня есть запись на мастер-класс, в маршруте только этот домик
      // из мастерских (остальные домики убираем) плюс другие локации.
      const todayHouses = await getTodayWorkshopHouses();
      if (todayHouses.length) {
        routeIds = routeIds.filter(id => !id.startsWith('workshop-'));
        todayHouses.forEach(number => {
          const id = 'workshop-' + number;
          if (!routeIds.includes(id)) routeIds.push(id);
        });
      }
      routeIds = optimizeRouteOrder(routeIds);
      const routeName = t('route.tag') + ' ' + new Date().toLocaleDateString(langLocale());

      const toggle = document.getElementById('route-toggle');
      if (toggle) toggle.hidden = false;
      const canvas = document.getElementById('route-canvas');
      if (canvas) canvas.style.display = 'block';
      if (toggle) toggle.textContent = t('route.hide');

      document.querySelector('.nav-link[data-target="home"]').click();

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          drawSmoothRoute(routeIds, 'route-canvas');
        });
      });

      if (window.saveRoute) {
        window.saveRoute({ name: routeName, points: routeIds, date: new Date().toLocaleString(langLocale()) });
      }
      closeModal();
      input.value = '';
    } catch (err) {
      alert(t('route.error', { msg: err.message }));
    }
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const links = document.querySelectorAll('.nav-link');
  const sections = {
    home: document.getElementById('section-home'), news: document.getElementById('section-news'),
    menu: document.getElementById('section-menu'), 'Sign-upForEveningGatherings': document.getElementById('section-Sign-upForEveningGatherings'),
    account: document.getElementById('section-account'), qr: document.getElementById('section-qr'),
    photos: document.getElementById('section-photos')
  };

  function showSection(name) {
    Object.keys(sections).forEach(key => { if (sections[key]) sections[key].hidden = key !== name; });
    links.forEach(link => link.classList.toggle('is-active', link.dataset.target === name));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  links.forEach(link => link.addEventListener('click', e => { e.preventDefault(); showSection(link.dataset.target); }));
  showSection('home');
});

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation(); document.querySelectorAll('.popup').forEach(p => p.classList.remove('is-open'));
      const link = document.querySelector('.nav-link[data-target="' + btn.dataset.goto + '"]');
      if (link) link.click();
    });
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const burger = document.getElementById('burger-btn');
  const navLinks = document.getElementById('nav-links');
  if (!burger || !navLinks) return;

  const backdrop = document.createElement('div');
  backdrop.className = 'nav-backdrop';
  document.body.appendChild(backdrop);

  function closeMenu() { navLinks.classList.remove('is-open'); backdrop.classList.remove('is-open'); burger.classList.remove('is-open'); }
  burger.addEventListener('click', e => { e.stopPropagation(); if (navLinks.classList.contains('is-open')) closeMenu(); else { navLinks.classList.add('is-open'); backdrop.classList.add('is-open'); burger.classList.add('is-open'); } });
  backdrop.addEventListener('click', closeMenu);
  navLinks.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 768) closeMenu(); });
});

document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('route-toggle');
  const canvas = document.getElementById('route-canvas');
  if (!toggle || !canvas) return;
  toggle.addEventListener('click', () => {
    const hidden = canvas.style.display === 'none';
    canvas.style.display = hidden ? 'block' : 'none';
    toggle.textContent = hidden ? t('route.hide') : t('route.show');
  });
});

document.addEventListener('DOMContentLoaded', function () {
  window.addEventListener('route:open', function (event) {
    const route = event.detail;
    if (!route.points || !route.points.length) return;

    document.querySelector('.nav-link[data-target="home"]').click();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        drawSmoothRoute(route.points, 'route-canvas');
        const toggle = document.getElementById('route-toggle');
        const canvas = document.getElementById('route-canvas');
        if (toggle) { toggle.hidden = false; toggle.textContent = t('route.hide'); }
        if (canvas) canvas.style.display = 'block';
      });
    });
  });
});

window.addEventListener('load', function () {
  const supabase = window.supabaseClient;
  if (!supabase) return console.error('Supabase не подключен');

  const emailInput = document.getElementById('auth-email');
  const passInput = document.getElementById('auth-password');
  const btnLogin = document.getElementById('btn-login');
  const btnRegister = document.getElementById('btn-register');
  const statusEl = document.getElementById('auth-status');
  const headerLogoutBtn = document.getElementById('header-logout-btn');

  const uploadBtn = document.getElementById('upload-photo-btn');
  const photoInput = document.getElementById('photo-input');
  const gallery = document.getElementById('photo-gallery');
  const accountGallery = document.getElementById('account-photo-gallery');
  const accountEmptyText = document.getElementById('account-empty-text');
  const viewer = document.getElementById('photo-viewer');
  const viewerImg = document.getElementById('photo-viewer-img');
  const deleteBtn = document.getElementById('photo-delete-btn');
  const viewerAuthor = document.getElementById('photo-viewer-author');
  let viewerPhotoId = null;
  let allPhotos = [];

  const routesListEl = document.getElementById('saved-routes-list');
  const routesEmptyEl = document.getElementById('saved-routes-empty');

  const pointsTotalEl = document.getElementById('points-total');
  const pointsListEl = document.getElementById('points-list');
  const pointsEmptyEl = document.getElementById('points-empty');
  
  const newsContainer = document.getElementById('section-news');
  const menuContainer = document.getElementById('section-menu');
  const eventsContainer = document.getElementById('section-Sign-upForEveningGatherings');
  const homeNewsContainer = document.querySelector('.news-block');

  function getBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  }
     async function checkUserRole(session) {
    if (!session) return null;
    
    const { data, error } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', session.user.id)
      .maybeSingle();

    if (error) {
      console.error('Ошибка чтения роли:', error);
      return null;
    }

    if (!data) {
      const { data: newRole, error: insertError } = await supabase
        .from('user_roles')
        .insert({ user_id: session.user.id, role: 'user' })
        .select()
        .single();
      
      if (insertError) {
        console.error('Ошибка создания роли:', insertError);
        return null;
      }
      return newRole.role;
    }

    return data.role;
  }
  let newsCache = [];

  function renderHomeFeatured(items) {
    const homeBlock = document.querySelector('.news-block');
    if (!homeBlock) return;

    homeBlock.querySelectorAll('.dynamic-home-news').forEach(el => el.remove());

    const emptyEl = homeBlock.querySelector('.dynamic-home-empty');
    if (emptyEl) emptyEl.remove();

    // На Главной странице только главные новости. Остальные — во вкладке «Навіны».
    const featured = (items || []).filter(n => n && n.is_featured);

    if (!featured.length) {
      const empty = document.createElement('p');
      empty.className = 'section__empty-text dynamic-home-empty';
      empty.textContent = t('news.homeEmpty');
      homeBlock.appendChild(empty);
      return;
    }

    featured.forEach(n => {
      const card = document.createElement('article');
      card.className = 'news-card news-card--clickable dynamic-home-news';

      const title = document.createElement('h3');
      title.className = 'news-card__title';
      setTranslated(title, n.title || '');

      const text = document.createElement('p');
      text.className = 'news-card__text';
      setTranslated(text, n.content || '');

      card.appendChild(title);
      card.appendChild(text);
      card.addEventListener('click', (event) => {
        event.stopPropagation();
        if (window.openNewsPopup) window.openNewsPopup(n.title, n.content, n.image_url);
      });

      const heading = homeBlock.querySelector('.news-block__title');
      if (heading && heading.nextSibling) homeBlock.insertBefore(card, heading.nextSibling);
      else homeBlock.appendChild(card);
    });
  }

  async function loadNews() {
    if (!newsContainer) return;
    
    let addBtn = document.getElementById('btn-add-news');
    if (!addBtn) {
      addBtn = document.createElement('button');
      addBtn.id = 'btn-add-news';
      addBtn.className = 'btn-add moderator-only';
      addBtn.textContent = t('news.add');
      newsContainer.insertBefore(addBtn, newsContainer.children[1]);
    }
    const featuredBtn = document.getElementById('btn-featured-news');

    const { data: { session } } = await supabase.auth.getSession();
    let isModerator = false;
    if (session) {
      const { data: roleData } = await supabase.from('user_roles').select('role').eq('user_id', session.user.id).maybeSingle();
      isModerator = (roleData && roleData.role === 'moderator') || window.currentUserRole === 'moderator';
    }
    addBtn.style.display = isModerator ? 'block' : 'none';
    if (featuredBtn) featuredBtn.style.display = isModerator ? 'block' : 'none';

    const { data, error: newsError } = await supabase.from('news').select('*').order('created_at', { ascending: false });
    if (newsError) console.error('Ошибка загрузки новостей:', newsError);
    newsCache = data || [];
    newsContainer.querySelectorAll('.dynamic-news').forEach(el => el.remove());

    renderHomeFeatured(newsCache);

    if (data && data.length > 0) {
      data.forEach(n => {
        const card = document.createElement('article');
        card.className = 'news-card news-card--clickable dynamic-news';

        const title = document.createElement('h3');
        title.className = 'news-card__title';
        setTranslated(title, n.title || '');
        card.appendChild(title);

        const text = document.createElement('p');
        text.className = 'news-card__text';
        setTranslated(text, n.content || '');
        card.appendChild(text);
        card.addEventListener('click', (event) => {
          event.stopPropagation();
          if (window.openNewsPopup) window.openNewsPopup(n.title, n.content, n.image_url);
        });

        if (isModerator) {
          const deleteBtn = document.createElement('button');
          deleteBtn.type = 'button';
          deleteBtn.className = 'card-delete';
          deleteBtn.textContent = t('common.delete');
          deleteBtn.addEventListener('click', async (event) => {
            event.stopPropagation();
            if (!confirm(t('news.confirmDelete', { title: n.title || '' }))) return;

            const { error } = await supabase.from('news').delete().eq('id', n.id);
            if (error) {
              console.error('Ошибка удаления новости:', error);
              alert(t('news.deleteError', { msg: error.message }));
              return;
            }
            loadNews();
          });
          card.appendChild(deleteBtn);
        }

        newsContainer.appendChild(card);
      });
    }
  }

  let editingEventId = null;

  function seatsWord(n) {
    const lang = (typeof window.getLang === 'function') ? window.getLang() : 'ru';
    if (lang === 'en') return n === 1 ? 'seat' : 'seats';
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (lang === 'be') {
      if (mod10 === 1 && mod100 !== 11) return 'месца';
      if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'месцы';
      return 'месцаў';
    }
    if (mod10 === 1 && mod100 !== 11) return 'место';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'места';
    return 'мест';
  }

  function pointsWord(n) {
    const lang = (typeof window.getLang === 'function') ? window.getLang() : 'ru';
    if (lang === 'en') return n === 1 ? 'point' : 'points';
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (lang === 'be') {
      if (mod10 === 1 && mod100 !== 11) return 'бал';
      if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'балы';
      return 'балаў';
    }
    if (mod10 === 1 && mod100 !== 11) return 'балл';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'балла';
    return 'баллов';
  }

  function toLocalInputValue(value) {
    const date = new Date(value);
    if (isNaN(date.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) +
      'T' + pad(date.getHours()) + ':' + pad(date.getMinutes());
  }

  function openEventModal(ev) {
    editingEventId = ev ? ev.id : null;

    const heading = document.getElementById('modal-add-event-title');
    if (heading) heading.textContent = ev ? t('events.editTitle') : t('events.add');

    document.getElementById('event-title').value = ev ? (ev.title || '') : '';
    document.getElementById('event-desc').value = ev ? (ev.description || '') : '';
    document.getElementById('event-start').value = ev ? toLocalInputValue(ev.starts_at) : '';
    document.getElementById('event-end').value = ev ? toLocalInputValue(ev.ends_at) : '';
    document.getElementById('event-seats').value = ev ? String(ev.seats || '') : '';
    const houseInput = document.getElementById('event-house');
    if (houseInput) houseInput.value = (ev && ev.house_number) ? String(ev.house_number) : '';

    document.getElementById('modal-add-event').classList.add('is-open');
  }

  function formatEventDate(value) {
    if (!value) return '';
    const date = new Date(value);
    if (isNaN(date.getTime())) return '';
    return date.toLocaleString(langLocale(), {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }

  async function loadEvents() {
    if (!eventsContainer) return;

    const list = document.getElementById('events-list');
    const emptyEl = document.getElementById('events-empty');
    const addBtn = document.getElementById('btn-add-event');
    if (!list) return;

    const { data: { session } } = await supabase.auth.getSession();
    let isModerator = false;
    if (session) {
      const { data: roleData } = await supabase.from('user_roles').select('role').eq('user_id', session.user.id).maybeSingle();
      isModerator = (roleData && roleData.role === 'moderator') || window.currentUserRole === 'moderator';
    }
    if (addBtn) addBtn.style.display = isModerator ? 'block' : 'none';

    const { data: events, error: eventsError } = await supabase
      .from('events')
      .select('*')
      .order('starts_at', { ascending: true });
    if (eventsError) console.error('Ошибка загрузки мероприятий:', eventsError);

    const { data: signups, error: signupsError } = await supabase
      .from('event_signups')
      .select('id, event_id, user_id');
    if (signupsError) console.error('Ошибка загрузки записей:', signupsError);

    list.innerHTML = '';
    const rows = events || [];
    if (emptyEl) emptyEl.hidden = rows.length > 0;
    if (!rows.length) return;

    rows.forEach(ev => {
      const mySignups = (signups || []).filter(s => String(s.event_id) === String(ev.id));
      const seats = Number(ev.seats) || 0;
      const left = Math.max(seats - mySignups.length, 0);
      const mine = !!session && mySignups.some(s => s.user_id === session.user.id);

      const card = document.createElement('article');
      card.className = 'event-card';

      const title = document.createElement('h3');
      title.className = 'event-card__title';
      setTranslated(title, ev.title || '');
      card.appendChild(title);

      if (ev.description) {
        const text = document.createElement('p');
        text.className = 'event-card__text';
        setTranslated(text, ev.description);
        card.appendChild(text);
      }

      const time = document.createElement('p');
      time.className = 'event-card__time';
      const from = formatEventDate(ev.starts_at);
      const to = formatEventDate(ev.ends_at);
      time.textContent = to ? from + ' – ' + to : from;
      card.appendChild(time);

      if (ev.house_number) {
        const house = document.createElement('p');
        house.className = 'event-card__house';
        house.textContent = t('events.house', { n: ev.house_number });
        card.appendChild(house);
      }

      const seatsEl = document.createElement('p');
      seatsEl.className = 'event-card__seats';
      seatsEl.textContent = t('events.seatsLeft', { left: left, total: seats });
      card.appendChild(seatsEl);

      if (mine) {
        const done = document.createElement('span');
        done.className = 'event-card__done';
        done.textContent = t('events.signedUp');
        card.appendChild(done);

        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.className = 'event-card__cancel';
        cancelBtn.textContent = t('events.cancel');
        cancelBtn.addEventListener('click', async () => {
          if (!session) return;
          const { data: removed, error } = await supabase
            .from('event_signups')
            .delete()
            .eq('event_id', ev.id)
            .eq('user_id', session.user.id)
            .select();
          if (error) {
            console.error('Ошибка отмены записи:', error);
            alert(t('events.cancelError', { msg: error.message }));
            return;
          }
          if (!removed || !removed.length) {
            console.error('Отмена записи не сработала: база не удалила строку.');
            alert(t('events.cancelDenied'));
            return;
          }
          loadEvents();
        });
        card.appendChild(cancelBtn);
      } else if (left <= 0) {
        const full = document.createElement('span');
        full.className = 'event-card__full';
        full.textContent = t('events.full');
        card.appendChild(full);
      } else {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'event-card__btn';
        btn.textContent = t('events.signup');
        btn.addEventListener('click', async () => {
          if (!session) {
            alert(t('events.signupNeedAuth'));
            return;
          }
          btn.disabled = true;

          // Запись делает функция в базе: она проверяет места и не даёт занять лишние.
          const { data: result, error } = await supabase.rpc('signup_for_event', { p_event_id: ev.id });
          if (error) {
            console.error('Ошибка записи на мероприятие:', error);
            alert(t('events.signupError', { msg: error.message }));
            btn.disabled = false;
            return;
          }

          if (result === 'full') {
            alert(t('events.fullAlert'));
          } else if (result === 'no_auth') {
            alert(t('events.signupNeedAuth'));
          } else if (result === 'no_event') {
            alert(t('events.notFound'));
          } else if (result !== 'ok' && result !== 'already') {
            alert(t('events.signupBadAnswer'));
          }

          loadEvents();
        });
        card.appendChild(btn);
      }

      if (isModerator) {
        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'card-edit';
        editBtn.textContent = t('common.edit');
        editBtn.addEventListener('click', () => openEventModal(ev));
        card.appendChild(editBtn);

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'card-delete';
        deleteBtn.textContent = t('common.delete');
        deleteBtn.addEventListener('click', async () => {
          if (!confirm(t('events.confirmDelete', { title: ev.title || '' }))) return;

          const { data: removed, error } = await supabase.from('events').delete().eq('id', ev.id).select();
          if (error) {
            console.error('Ошибка удаления мероприятия:', error);
            alert(t('events.deleteError', { msg: error.message }));
            return;
          }
          if (!removed || !removed.length) {
            console.error('Удаление мероприятия не сработало: база не удалила строку.');
            alert(t('events.deleteDenied'));
            return;
          }
          loadEvents();
        });
        card.appendChild(deleteBtn);

        const people = document.createElement('div');
        people.className = 'event-card__people';
        people.textContent = t('events.peopleLoading');
        card.appendChild(people);

        supabase.rpc('event_participants', { p_event_id: ev.id }).then(({ data, error }) => {
          people.textContent = '';
          if (error) {
            console.error('Ошибка загрузки списка записавшихся:', error);
            people.textContent = t('events.peopleError');
            return;
          }
          if (!data || !data.length) {
            people.textContent = t('events.peopleEmpty');
            return;
          }

          const label = document.createElement('p');
          label.className = 'event-card__people-title';
          label.textContent = t('events.peopleTitle', { n: data.length });
          people.appendChild(label);

          data.forEach(person => {
            const line = document.createElement('p');
            line.className = 'event-card__people-item';
            line.textContent = person.email;
            people.appendChild(line);
          });
        });
      }

      list.appendChild(card);
    });
  }

  async function loadMenu() {
    if (!menuContainer) return;
    
    let addBtn = document.getElementById('btn-add-menu');
    if (!addBtn) {
      addBtn = document.createElement('button');
      addBtn.id = 'btn-add-menu';
      addBtn.className = 'btn-add moderator-only';
      addBtn.textContent = t('menu.add');
      menuContainer.insertBefore(addBtn, menuContainer.children[1]);
    }

    const { data: { session } } = await supabase.auth.getSession();
    let isModerator = false;
    if (session) {
      const { data: roleData } = await supabase.from('user_roles').select('role').eq('user_id', session.user.id).maybeSingle();
      isModerator = (roleData && roleData.role === 'moderator') || window.currentUserRole === 'moderator';
    }
    addBtn.style.display = isModerator ? 'block' : 'none';

    const { data } = await supabase.from('menu').select('*').order('created_at', { ascending: false });
    menuContainer.querySelectorAll('.dynamic-menu').forEach(el => el.remove());

    if (data && data.length > 0) {
      const list = document.createElement('div');
      list.className = 'menu-list dynamic-menu';
      data.forEach(m => {
        const card = document.createElement('article');
        card.className = 'menu-card';

        const img = document.createElement('img');
        img.className = 'menu-img';
        img.style.objectFit = 'cover';
        img.src = m.image_url || '#';
        img.alt = m.title || '';
        card.appendChild(img);

        const body = document.createElement('div');
        body.className = 'menu-card__body';

        const heading = document.createElement('h3');
        heading.className = 'menu-title';
        setTranslated(heading, m.title || '');
        body.appendChild(heading);

        const desc = document.createElement('p');
        desc.className = 'menu-text';
        setTranslated(desc, m.description || '');
        body.appendChild(desc);

        card.appendChild(body);

        if (isModerator) {
          const deleteBtn = document.createElement('button');
          deleteBtn.type = 'button';
          deleteBtn.className = 'card-delete';
          deleteBtn.textContent = t('common.delete');
          deleteBtn.addEventListener('click', async () => {
            if (!confirm(t('menu.confirmDelete', { title: m.title || '' }))) return;

            const { error } = await supabase.from('menu').delete().eq('id', m.id);
            if (error) {
              console.error('Ошибка удаления блюда:', error);
              alert(t('menu.deleteError', { msg: error.message }));
              return;
            }
            loadMenu();
          });
          card.appendChild(deleteBtn);
        }

        list.appendChild(card);
      });
      menuContainer.appendChild(list);
    }
  }

  document.addEventListener('click', async (e) => {
    if (e.target && e.target.id === 'btn-add-news') {
      document.getElementById('modal-add-news').classList.add('is-open');
    }
    if (e.target && e.target.id === 'btn-add-menu') {
      document.getElementById('modal-add-menu').classList.add('is-open');
    }
    if (e.target && e.target.id === 'btn-add-event') {
      openEventModal(null);
    }
    if (e.target && e.target.id === 'save-event-btn') {
      const titleInput = document.getElementById('event-title');
      const descInput = document.getElementById('event-desc');
      const startInput = document.getElementById('event-start');
      const endInput = document.getElementById('event-end');
      const seatsInput = document.getElementById('event-seats');
      const houseInput = document.getElementById('event-house');

      const title = (titleInput.value || '').trim();
      const seats = parseInt(seatsInput.value, 10);
      const houseText = houseInput ? String(houseInput.value || '').trim() : '';
      let houseNumber = null;
      if (!houseText) {
        alert(t('events.needHouse'));
        return;
      }
      houseNumber = parseInt(houseText, 10);
      if (!houseNumber || houseNumber < 1 || houseNumber > 7) {
        alert(t('events.badHouse'));
        return;
      }

      if (!title) {
        alert(t('events.needTitle'));
        return;
      }
      if (!startInput.value) {
        alert(t('events.needStart'));
        return;
      }
      if (!endInput.value) {
        alert(t('events.needEnd'));
        return;
      }
      if (new Date(endInput.value) <= new Date(startInput.value)) {
        alert(t('events.badTime'));
        return;
      }
      if (!seats || seats < 1) {
        alert(t('events.needSeats'));
        return;
      }

      const payload = {
        title: title,
        description: (descInput.value || '').trim(),
        starts_at: new Date(startInput.value).toISOString(),
        ends_at: new Date(endInput.value).toISOString(),
        seats: seats,
        house_number: houseNumber
      };

      if (editingEventId != null) {
        // Проверка мест и сохранение — в базе: иначе одновременная запись может
        // занять место после проверки, и мест станет меньше, чем людей.
        const { data: result, error } = await supabase.rpc('update_event', {
          p_id: editingEventId,
          p_title: payload.title,
          p_description: payload.description,
          p_starts_at: payload.starts_at,
          p_ends_at: payload.ends_at,
          p_seats: payload.seats
        });

        if (error) {
          console.error('Ошибка изменения мероприятия:', error);
          alert(t('events.saveError', { msg: error.message }));
          return;
        }
        if (result === 'no_rights') {
          alert(t('events.onlyModerator'));
          return;
        }
        if (result === 'no_auth') {
          alert(t('common.needAuth'));
          return;
        }
        if (result === 'no_event') {
          alert(t('events.notFound'));
          return;
        }
        if (result === 'bad_seats') {
          alert(t('events.badSeats'));
          return;
        }
        if (result === 'bad_time') {
          alert(t('events.badTime'));
          return;
        }
        if (typeof result === 'string' && result.indexOf('too_many:') === 0) {
          const taken = result.split(':')[1];
          alert(t('events.tooMany', { seats: seats, word: seatsWord(seats), taken: taken }));
          return;
        }
        if (result !== 'ok') {
          alert(t('events.saveBadAnswer'));
          return;
        }
        // Номер домика храним отдельно: функция update_event меняет только время и места.
        const { error: houseError } = await supabase
          .from('events')
          .update({ house_number: houseNumber })
          .eq('id', editingEventId);
        if (houseError) {
          console.error('Ошибка сохранения номера домика:', houseError);
          alert(t('events.houseSaveError', { msg: houseError.message }));
          return;
        }
      } else {
        const { error } = await supabase.from('events').insert(payload);
        if (error) {
          console.error('Ошибка создания мероприятия:', error);
          alert(t('events.createError', { msg: error.message }));
          return;
        }
      }

      titleInput.value = '';
      descInput.value = '';
      startInput.value = '';
      endInput.value = '';
      seatsInput.value = '';
      if (houseInput) houseInput.value = '';
      editingEventId = null;
      const heading = document.getElementById('modal-add-event-title');
      if (heading) heading.textContent = t('events.add');
      document.getElementById('modal-add-event').classList.remove('is-open');
      loadEvents();
    }
    if (e.target && e.target.id === 'btn-featured-news') {
      const list = document.getElementById('featured-news-list');
      const rows = newsCache || [];
      list.innerHTML = '';

      if (!rows.length) {
        const empty = document.createElement('p');
        empty.className = 'featured-news-empty';
        empty.textContent = t('news.featuredEmpty');
        list.appendChild(empty);
      }

      rows.forEach(n => {
        const label = document.createElement('label');
        label.className = 'featured-news-item';

        const box = document.createElement('input');
        box.type = 'checkbox';
        box.className = 'featured-news-check';
        box.value = n.id;
        box.checked = !!n.is_featured;

        const text = document.createElement('span');
        text.textContent = n.title || t('news.noTitle');

        label.appendChild(box);
        label.appendChild(text);
        list.appendChild(label);
      });

      document.getElementById('modal-featured-news').classList.add('is-open');
    }
    if (e.target && e.target.id === 'save-featured-btn') {
      const list = document.getElementById('featured-news-list');
      const chosenIds = [...list.querySelectorAll('.featured-news-check:checked')].map(box => box.value);

      const clear = await supabase.from('news').update({ is_featured: false }).eq('is_featured', true);
      if (clear.error) {
        console.error('Ошибка выбора главных новостей:', clear.error);
        alert(t('news.featuredError', { msg: clear.error.message }));
        return;
      }

      if (chosenIds.length) {
        const set = await supabase.from('news').update({ is_featured: true }).in('id', chosenIds);
        if (set.error) {
          console.error('Ошибка выбора главных новостей:', set.error);
          alert(t('news.featuredError', { msg: set.error.message }));
          return;
        }
      }

      document.getElementById('modal-featured-news').classList.remove('is-open');
      loadNews();
    }
    if (e.target && e.target.id === 'save-news-btn') {
      const titleInput = document.getElementById('news-title');
      const descInput = document.getElementById('news-desc');
      const fileInput = document.getElementById('news-image');
      const title = titleInput.value.trim();
      const desc = descInput.value.trim();
      const file = fileInput.files[0];

      if (!title) {
        alert(t('news.needTitle'));
        titleInput.focus();
        return;
      }

      let imgUrl = '';
      if (file) imgUrl = await getBase64(file);

      const payload = { title, content: desc };
      if (imgUrl) payload.image_url = imgUrl;

      let { error } = await supabase.from('news').insert(payload);

      // Если в таблице news нет столбца image_url — сохраняем новость без картинки.
      if (error && /image_url/i.test(error.message) && payload.image_url) {
        delete payload.image_url;
        const retry = await supabase.from('news').insert(payload);
        error = retry.error;
        if (!error) {
          alert(t('news.savedNoImage'));
        }
      }

      if (error) {
        console.error('Ошибка сохранения новости:', error);
        alert(t('news.saveError', { msg: error.message }));
        return;
      }

      document.getElementById('modal-add-news').classList.remove('is-open');
      titleInput.value = '';
      descInput.value = '';
      fileInput.value = '';
      loadNews();
    }
    if (e.target && e.target.id === 'save-menu-btn') {
      const titleInput = document.getElementById('menu-title');
      const descInput = document.getElementById('menu-desc');
      const fileInput = document.getElementById('menu-image');
      const title = titleInput.value.trim();
      const desc = descInput.value.trim();
      const file = fileInput.files[0];

      if (!title) {
        alert(t('menu.needTitle'));
        titleInput.focus();
        return;
      }

      let imgUrl = '';
      if (file) imgUrl = await getBase64(file);

      const payload = { title, description: desc, image_url: imgUrl };
      let { error } = await supabase.from('menu').insert(payload);

      // Если в таблице menu нет столбца image_url — сохраняем блюдо без картинки.
      if (error && /image_url/i.test(error.message) && imgUrl) {
        delete payload.image_url;
        const retry = await supabase.from('menu').insert(payload);
        error = retry.error;
        if (!error) {
          alert(t('menu.savedNoImage'));
        }
      }

      if (error) {
        console.error('Ошибка сохранения блюда:', error);
        alert(t('menu.saveError', { msg: error.message }));
        return;
      }

      document.getElementById('modal-add-menu').classList.remove('is-open');
      titleInput.value = '';
      descInput.value = '';
      fileInput.value = '';
      loadMenu();
    }
  });

  btnRegister?.addEventListener('click', async () => {
    const { error } = await supabase.auth.signUp({ email: emailInput.value, password: passInput.value });
    if (error) statusEl.textContent = t('auth.error', { msg: error.message });
    else statusEl.textContent = t('auth.registered');
  });

  btnLogin?.addEventListener('click', async () => {
    const { error } = await supabase.auth.signInWithPassword({ email: emailInput.value, password: passInput.value });
    if (error) statusEl.textContent = t('auth.error', { msg: error.message });
    else { statusEl.textContent = ''; updateUI(); }
  });

  headerLogoutBtn?.addEventListener('click', async () => await supabase.auth.signOut());

  async function updateUI() {
    const { data: { session } } = await supabase.auth.getSession();
    
    const authForm = document.getElementById('auth-form');
    const userProfile = document.getElementById('user-profile');
    const userNickname = document.getElementById('user-nickname');
    const userEmail = document.getElementById('user-email');

    if (session) {
      if (authForm) authForm.style.display = 'none';
      if (userProfile) userProfile.style.display = 'block';
      if (headerLogoutBtn) headerLogoutBtn.style.display = 'block'; 
      if (userNickname) {
        const email = session.user.email;
        const nick = email.split('@')[0];
        userNickname.textContent = t('auth.hello', { nick: nick });
        if (userEmail) userEmail.textContent = email;
      }
      
      window.currentUserRole = await checkUserRole(session);
      
      loadRoutes();
      loadPoints();
      
    } else {
      if (authForm) authForm.style.display = 'flex';
      if (userProfile) userProfile.style.display = 'none';
      if (headerLogoutBtn) headerLogoutBtn.style.display = 'none';
      
      if (routesListEl) routesListEl.innerHTML = '';
      if (pointsListEl) pointsListEl.innerHTML = '';
      if (pointsTotalEl) pointsTotalEl.textContent = '0';
      if (pointsEmptyEl) {
        pointsEmptyEl.hidden = false;
        pointsEmptyEl.textContent = t('account.pointsEmpty');
      }
      window.currentUserRole = null;
    }
    
    loadPhotos();
    loadNews();
    loadMenu();
    loadEvents();
  }
  function closeViewer() { 
    if (viewer) {
      viewer.classList.remove('is-open'); 
      viewer.setAttribute('aria-hidden', 'true'); 
    }
  }

  async function loadPhotos() {
    if (!gallery) return;

    // Функция в Supabase отдаёт фото всех пользователей и ник автора.
    const { data, error } = await supabase.rpc('gallery_photos');
    if (error) { console.error('Ошибка загрузки фото:', error); return; }

    allPhotos = data || [];
    renderPhotos();
  }

  function photoAuthorText(photo) {
    const author = photo.author || t('photos.guest');
    return photo.is_mine ? t('photos.authorMe', { author: author }) : t('photos.author', { author: author });
  }

  function createPhotoItem(photo) {
    const item = document.createElement('div');
    item.className = 'account-photo__item';

    const img = document.createElement('img');
    img.src = photo.image_url;
    img.className = 'account-photo__img';
    img.alt = t('photos.alt');

    const caption = document.createElement('p');
    caption.className = 'account-photo__caption';
    caption.textContent = photoAuthorText(photo);

    item.appendChild(img);
    item.appendChild(caption);

    item.addEventListener('click', () => {
      viewerPhotoId = photo.id;
      viewerImg.src = photo.image_url;
      if (viewerAuthor) viewerAuthor.textContent = photoAuthorText(photo);
      if (deleteBtn) deleteBtn.hidden = !photo.is_mine;
      viewer.classList.add('is-open');
      viewer.setAttribute('aria-hidden', 'false');
    });
    return item;
  }

  function renderPhotoList(container, photos, emptyText) {
    if (!container) return;
    container.innerHTML = '';

    if (!photos.length) {
      if (!emptyText) return;
      const empty = document.createElement('p');
      empty.className = 'account-photo__empty';
      empty.textContent = emptyText;
      container.appendChild(empty);
      return;
    }

    photos.forEach(photo => container.appendChild(createPhotoItem(photo)));
  }

  function renderPhotos() {
    // Во вкладке «Ваши фото» — все фото, в личном кабинете — только свои.
    const myPhotos = allPhotos.filter(p => p.is_mine);
    renderPhotoList(gallery, allPhotos, t('photos.empty'));
    renderPhotoList(accountGallery, myPhotos, '');
    // Плашка «Тут пакуль пуста.» не нужна, когда в кабинете уже есть фото.
    if (accountEmptyText) accountEmptyText.hidden = myPhotos.length > 0;
  }

  uploadBtn?.addEventListener('click', () => photoInput.click());

  photoInput?.addEventListener('change', async () => {
    if (!photoInput.files || !photoInput.files.length) return;
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { alert(t('photos.needAuth')); return; }

    Array.from(photoInput.files).forEach(file => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64Image = e.target.result;
        const { error } = await supabase.from('user_reviews').insert({ user_id: session.user.id, image_url: base64Image });
        if (!error) loadPhotos();
      };
      reader.readAsDataURL(file);
    });
    photoInput.value = '';
  });

  deleteBtn?.addEventListener('click', async () => {
    if (!viewerPhotoId) return;
    const { data, error } = await supabase.rpc('delete_my_photo', { p_id: String(viewerPhotoId) });
    if (!error && data) { viewerPhotoId = null; closeViewer(); loadPhotos(); }
  });

  viewer?.querySelectorAll('[data-close-photo]').forEach(el => el.addEventListener('click', closeViewer));

  async function loadRoutes() {
    if (!routesListEl) return;
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    const { data, error } = await supabase.from('user_routes').select('*').order('created_at', { ascending: false });
    if (error) return;

    routesListEl.querySelectorAll('.route-item').forEach(el => el.remove());
    if (!data.length) { if (routesEmptyEl) routesEmptyEl.hidden = false; return; }
    if (routesEmptyEl) routesEmptyEl.hidden = true;

    data.forEach(route => {
      const item = document.createElement('div'); item.className = 'route-item';
      const info = document.createElement('div'); info.className = 'route-item__info';
      const title = document.createElement('p'); title.className = 'route-item__title'; title.textContent = route.name || t('account.routeDefault');
      const date = document.createElement('p'); date.className = 'route-item__date'; date.textContent = new Date(route.created_at).toLocaleString(langLocale());
      info.appendChild(title); info.appendChild(date);

      const actions = document.createElement('div'); actions.className = 'route-item__actions';
      const openBtn = document.createElement('button'); openBtn.className = 'route-item__btn'; openBtn.textContent = t('common.open');
      openBtn.addEventListener('click', () => window.dispatchEvent(new CustomEvent('route:open', { detail: { points: route.points } })));

      const delBtn = document.createElement('button'); delBtn.className = 'route-item__btn route-item__btn--delete'; delBtn.textContent = t('common.delete');
      delBtn.addEventListener('click', async () => { 
        await supabase.from('user_routes').delete().eq('id', route.id);
        loadRoutes(); 
      });

      actions.appendChild(openBtn); actions.appendChild(delBtn);
      item.appendChild(info); item.appendChild(actions);
      routesListEl.appendChild(item);
    });
  }

  async function loadPoints() {
    if (!pointsTotalEl) return;
    const { data: { session } } = await supabase.auth.getSession();
    if (pointsListEl) pointsListEl.innerHTML = '';

    if (!session) {
      pointsTotalEl.textContent = '0';
      if (pointsEmptyEl) {
        pointsEmptyEl.hidden = false;
        pointsEmptyEl.textContent = t('account.pointsEmpty');
      }
      return;
    }

    // Балы ляжаць у табліцы user_points: адна статуя — адзін запіс на карыстальніка.
    const { data, error } = await supabase
      .from('user_points')
      .select('statue_id, points')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Ошибка загрузки баллов:', error);
      pointsTotalEl.textContent = '0';
      if (pointsEmptyEl) {
        pointsEmptyEl.hidden = false;
        pointsEmptyEl.textContent = t('account.pointsError');
      }
      return;
    }

    const rows = data || [];
    const total = rows.reduce((sum, row) => sum + (Number(row.points) || 0), 0);
    pointsTotalEl.textContent = String(total);
    if (pointsEmptyEl) pointsEmptyEl.hidden = rows.length > 0;

    rows.forEach(row => {
      const line = document.createElement('p');
      line.className = 'account-points__item';
      line.textContent = t('account.pointsLine', { name: statueName(row.statue_id), points: row.points, word: pointsWord(row.points) });
      if (pointsListEl) pointsListEl.appendChild(line);
    });
  }

  // Сканер QR-кода абнаўляе балы адразу пасля скана
  window.refreshPoints = loadPoints;

  window.saveRoute = async function (route) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;
    await supabase.from('user_routes').insert({ user_id: session.user.id, name: route.name, points: route.points });
    loadRoutes();
  };

  window.addEventListener('park:lang', () => updateUI());
  supabase.auth.onAuthStateChange(() => updateUI());
  updateUI();
});

document.addEventListener('DOMContentLoaded', function () {
  const section = document.getElementById('section-qr');
  if (!section) return;

  const video = document.getElementById('qr-video');
  const stage = document.getElementById('qr-stage');
  const result = document.getElementById('qr-result');
  const openLink = document.getElementById('qr-open-link');
  const cameraBtn = document.getElementById('qr-camera-btn');
  const galleryBtn = document.getElementById('qr-gallery-btn');
  const stopBtn = document.getElementById('qr-stop-btn');
  const fileInput = document.getElementById('qr-file-input');
  const pointsEl = document.getElementById('qr-points');
  const videoBlocks = [
    { block: document.getElementById('qr-video-block'), player: document.getElementById('qr-video-player'), name: 'Масленица аним' },
    { block: document.getElementById('qr-video-block-2'), player: document.getElementById('qr-video-player-2'), name: 'Дажынкі аним' }
  ].filter((item) => item.block && item.player);

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  let stream = null;
  let timer = null;

  let detector = null;
  if ('BarcodeDetector' in window) {
    try { detector = new BarcodeDetector({ formats: ['qr_code'] }); } catch (e) { detector = null; }
  }

  function prettyLink(text) {
    try { return decodeURIComponent(text); } catch (e) { return text; }
  }

  function showResult(text) {
    result.hidden = false;
    result.textContent = t('qr.result', { text: prettyLink(text) });
    const isLink = /^https?:\/\//i.test(text);
    openLink.hidden = !isLink;
    if (isLink) openLink.href = text;
    if (pointsEl) { pointsEl.hidden = true; pointsEl.textContent = ''; }
    const statueId = parseStatueLink(text);
    if (statueId) giveStatuePoints(statueId);

    const link = prettyLink(text);
    videoBlocks.forEach(({ block, player, name }) => {
      const match = link.includes(name);
      block.hidden = !match;
      if (!match) {
        try { player.pause(); } catch (e) { }
        return;
      }
      if (!player.getAttribute('src') && player.dataset.src) player.src = player.dataset.src;
      try { player.currentTime = 0; player.play().catch(() => { }); } catch (e) { }
    });
  }

  async function giveStatuePoints(id) {
    if (!pointsEl) return;
    const sb = window.supabaseClient;
    if (!sb) return;

    const { data: { session } } = await sb.auth.getSession();
    if (!session) {
      pointsEl.hidden = false;
      pointsEl.textContent = t('qr.needAuthStatue', { name: statueName(id) });
      return;
    }

    const { data, error } = await sb.rpc('claim_statue_points', {
      p_statue_id: id,
      p_points: STATUE_POINTS
    });

    if (error) {
      console.error('Ошибка начисления баллов:', error);
      pointsEl.hidden = false;
      pointsEl.textContent = t('qr.pointsError', { msg: error.message });
      return;
    }

    pointsEl.hidden = false;
    if (data === 'ok') {
      pointsEl.textContent = t('qr.gotPoints', { name: statueName(id), points: STATUE_POINTS });
    } else if (data === 'already') {
      pointsEl.textContent = t('qr.already', { name: statueName(id) });
    } else if (data === 'limit') {
      pointsEl.textContent = t('qr.limit');
    } else if (data === 'no_auth') {
      pointsEl.textContent = t('qr.needAuth');
    } else {
      pointsEl.textContent = t('qr.badAnswer');
    }

    if (typeof window.refreshPoints === 'function') window.refreshPoints();
  }

  function showError(text) {
    result.hidden = false;
    result.textContent = text;
    openLink.hidden = true;
    if (pointsEl) { pointsEl.hidden = true; pointsEl.textContent = ''; }
  }

  async function decodeCanvas(source) {
    if (detector) {
      try {
        const codes = await detector.detect(source);
        if (codes && codes.length && codes[0].rawValue) return codes[0].rawValue;
      } catch (e) { }
    }
    if (typeof window.jsQR === 'function') {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = window.jsQR(data.data, canvas.width, canvas.height, { inversionAttempts: 'attemptBoth' });
      if (code && code.data) return code.data;
    }
    return null;
  }

  async function scanFrame() {
    if (!video.videoWidth) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const text = await decodeCanvas(canvas);
    if (text) {
      showResult(text);
      stopCamera();
    }
  }

  async function startCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showError(t('qr.noCamera'));
      return;
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
    } catch (err) {
      showError(t('qr.cameraError'));
      return;
    }
    video.srcObject = stream;
    stage.hidden = false;
    stopBtn.hidden = false;
    result.hidden = true;
    openLink.hidden = true;
    await video.play();
    timer = setInterval(scanFrame, 300);
  }

  function stopCamera() {
    if (timer) { clearInterval(timer); timer = null; }
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    video.srcObject = null;
    stage.hidden = true;
    stopBtn.hidden = true;
  }

  async function scanImage(file) {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(img.src);
        resolve(decodeCanvas(canvas));
      };
      img.onerror = () => resolve(null);
      img.src = URL.createObjectURL(file);
    });
  }

  cameraBtn.addEventListener('click', startCamera);
  stopBtn.addEventListener('click', stopCamera);

  galleryBtn.addEventListener('click', () => { fileInput.value = ''; fileInput.click(); });

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    stopCamera();
    const text = await scanImage(file);
    if (text) showResult(text);
    else showError(t('qr.noQr'));
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => { if (stream) stopCamera(); });
  });

  window.addEventListener('pagehide', stopCamera);

  // Калі QR-код адкрыў гэтую старонку са спасылкай ?statue=..., балы налічваюцца адразу
  const statueFromUrl = parseStatueLink(location.href);
  if (statueFromUrl) {
    const qrLink = document.querySelector('.nav-link[data-target="qr"]');
    if (qrLink) qrLink.click();
    showResult(location.href);
    if (window.history && history.replaceState) {
      history.replaceState(null, '', location.pathname + location.hash);
    }
  }
});