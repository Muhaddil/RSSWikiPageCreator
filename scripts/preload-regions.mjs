import fs from 'node:fs';
import path from 'node:path';

const API_PATH = 'https://nomanssky.fandom.com/api.php';
const CIVILIZATION = 'Royal Space Society';
const PUBLIC_DIR = path.resolve('public');
const OUTPUT_PATH = path.join(PUBLIC_DIR, 'regions-cache.json');
const CACHE_VERSION = '1.1';

const ALLOWED_NAMES = [
  'Uekenbe Shallows',
  'Uklots Shallows',
  'Eighba Fringe',
  'Xecroften',
  'Areyas',
  'Sea of Ticrops',
  'Udrupi Shallows',
  'Jiessl Shallows',
  'Becheeth Sector',
  'Juhalbe Cluster',
  'Larinar Boundary',
  'Qudsor Void',
  'Uhcheimri Void',
  'Skitco',
  'Emcalh Nebula',
  'Gumita Nebula',
  'Jajaja Cluster',
  'Satseb Fringe',
  'Ictorew',
  'Imhotepi Expansion',
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const buildQueryUrl = (queryObject) => {
  const params = new URLSearchParams();
  Object.entries(queryObject).forEach(([key, value]) => {
    params.append(key, value.toString());
  });
  return `${API_PATH}?${params.toString()}`;
};

const decodeHtmlEntities = (text) =>
  text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&amp;/g, '&');

const apiCall = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const textData = await response.text();
  const decodedData = decodeHtmlEntities(textData);
  return JSON.parse(decodedData);
};

const fetchAllRegions = async () => {
  const allRegions = [];
  let offset = 0;
  const LIMIT = 500;

  while (true) {
    const queryObject = {
      format: 'json',
      origin: '*',
      action: 'cargoquery',
      tables: 'Regions',
      fields: [
        'Regions.Coordinates',
        'Regions.Galaxy',
        'Regions.Quadrant',
        'Regions.Civilized',
        '_pageName=Region',
      ].join(','),
      where: `Civilized='${CIVILIZATION}'`,
      order_by: 'Region ASC',
      limit: LIMIT,
      offset: offset,
    };

    const url = buildQueryUrl(queryObject);
    const data = await apiCall(url);

    if (!data?.cargoquery || data.cargoquery.length === 0) {
      break;
    }

    const batch = data.cargoquery.map(({ title }) => ({
      Coordinates: title.Coordinates || 'Desconocido',
      Galaxy: title.Galaxy || 'Desconocido',
      Quadrant: title.Quadrant || 'Desconocido',
      Civilized: title.Civilized || 'Desconocido',
      Region: title.Region || 'Desconocido',
    }));

    allRegions.push(...batch);

    if (batch.length < LIMIT) {
      break;
    }

    offset += LIMIT;
    await sleep(500); // pequeña pausa entre páginas
  }

  return allRegions;
};

const getRegionImageName = async (pageName) => {
  const queryObject = {
    format: 'json',
    origin: '*',
    action: 'parse',
    page: pageName,
    prop: 'wikitext',
  };

  const url = buildQueryUrl(queryObject);
  const data = await apiCall(url);
  const wikitext = data?.parse?.wikitext?.['*'] || '';

  const regex = /\|\s*image\s*=(.+)/i;
  const match = wikitext.match(regex);
  if (match) {
    let imageName = match[1].split('\n')[0].split('|')[0].trim();
    return imageName;
  }
  return null;
};

const getImageUrls = async (imageName) => {
  if (!imageName.toLowerCase().startsWith('file:')) {
    imageName = 'File:' + imageName;
  }

  const queryObject = {
    format: 'json',
    origin: '*',
    action: 'query',
    titles: imageName,
    prop: 'imageinfo',
    iiprop: 'url',
  };

  const url = buildQueryUrl(queryObject);
  const data = await apiCall(url);

  const pages = data?.query?.pages;
  if (pages) {
    const pageKey = Object.keys(pages)[0];
    const page = pages[pageKey];
    if (page && page.imageinfo && page.imageinfo[0]) {
      const rawUrl = page.imageinfo[0].url;
      const panelUrl = rawUrl.split('/revision')[0];
      const modalUrl = rawUrl.split('revision')[0];
      return { panel: panelUrl, modal: modalUrl };
    }
  }
  return null;
};

const main = async () => {
  console.log('========================================');
  console.log('  PRE-CARGA DE REGIONES RSS');
  console.log('========================================\n');

  console.log('Obteniendo todas las regiones de la API Cargo...');
  const allRegions = await fetchAllRegions();
  console.log(`Total de regiones encontradas: ${allRegions.length}`);

  const filteredRegions = allRegions.filter((region) =>
    ALLOWED_NAMES.some((name) => region.Region.includes(name))
  );
  console.log(`Regiones permitidas (filtradas): ${filteredRegions.length}\n`);

  const enrichedRegions = [];

  for (let i = 0; i < filteredRegions.length; i++) {
    const region = filteredRegions[i];
    console.log(
      `[${i + 1}/${filteredRegions.length}] Procesando ${region.Region}...`
    );

    let imageUrl = null;
    try {
      const imageName = await getRegionImageName(region.Region);
      if (imageName) {
        imageUrl = await getImageUrls(imageName);
        console.log(`  ✓ Imagen obtenida: ${imageUrl ? imageUrl.modal : '(sin URL)'}`);
      } else {
        console.log('  ⚠ No se encontró nombre de imagen');
      }
    } catch (err) {
      console.error(`  ✗ Error obteniendo imagen: ${err.message}`);
    }

    enrichedRegions.push({
      ...region,
      imageUrl,
      stats: null,
      statsLoaded: false,
      statsLoading: false,
    });

    if (i < filteredRegions.length - 1) {
      await sleep(1000);
    }
  }

  const cacheData = {
    regions: enrichedRegions,
    timestamp: Date.now(),
    version: CACHE_VERSION,
  };

  if (!fs.existsSync(PUBLIC_DIR)) {
    fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  }

  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(cacheData, null, 2), 'utf8');

  console.log('\n========================================');
  console.log('✓ Caché generado exitosamente!');
  console.log(`✓ Ubicación: ${OUTPUT_PATH}`);
  console.log(`✓ Total de regiones: ${enrichedRegions.length}`);
  console.log(`✓ Versión: ${CACHE_VERSION}`);
  console.log('========================================\n');
};

main().catch((err) => {
  console.error('\n❌ Error fatal:', err);
  process.exit(1);
});