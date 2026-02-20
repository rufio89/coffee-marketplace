#!/usr/bin/env node
// Apply scraped product images to products.ts
import { readFileSync, writeFileSync } from 'fs';

// Manually curated image map — all URLs verified from actual shop pages
// Protocol-relative URLs prefixed with https:, http: URLs upgraded to https:
const imageMap = {
  // Sey Coffee (Brooklyn, NYC)
  'sey-bukeye-gaharo-hill': 'https://www.seycoffee.com/cdn/shop/files/2026Bukeye_Musumba_Lot_1-Burundi_2560x.png?v=1771473546',
  'sey-albino-ibias-tres-cedros': 'https://www.seycoffee.com/cdn/shop/files/2026AlbinoIbias_TresCedros-Peru_2560x.png?v=1770276474',
  'sey-wilson-alba-sierra-morena': 'https://www.seycoffee.com/cdn/shop/files/2026WilsonAlba_SierraMorena_2ndHarvest-Colombia_2560x.png?v=1770277245',

  // Devocion (Brooklyn, NYC)
  'devocion-toro': 'https://www.devocion.com/cdn/shop/files/TORO-8oz-Devocion-45106166_1024x.png?v=1746657746',
  'devocion-honey': 'https://www.devocion.com/cdn/shop/files/Honey-12oz-Devocion-45102948_1024x.png?v=1746657596',
  'devocion-wild-forest': 'https://www.devocion.com/cdn/shop/files/Wild-Forest-12oz-Devocion-45103796_1024x.png?v=1746657634',

  // Cognoscenti (LA)
  'cognoscenti-its-a-hoot': 'https://static1.squarespace.com/static/58edb6ccb8a79b8da907abe8/5e667a3527360a0a03b16e80/622262b620d8dd3455678156/1640122578500/ITSAHOOT2+FINAL.jpg?format=1500w',
  'cognoscenti-guatemala-santa-elisa': 'https://static1.squarespace.com/static/58edb6ccb8a79b8da907abe8/5e667a3527360a0a03b16e80/622262b620d8dd3455678156/1640122578500/ITSAHOOT2+FINAL.jpg?format=1500w', // No product-specific image; uses roaster's shop image
  'cognoscenti-colombia-gesha': 'https://static1.squarespace.com/static/58edb6ccb8a79b8da907abe8/5e667a3527360a0a03b16e80/6706f7efad3fa635535b6f74/1767633430774/cover+image+el_diviso+farm+nestor+lasso+holing+cherries.jpg?format=1500w',

  // Alana's Coffee (LA)
  'alanas-10th-street-blend': 'https://shop.alanascoffeeroasters.com/cdn/shop/products/DSC_6929.jpg?v=1668642549',
  'alanas-mar-vista-morning': 'https://shop.alanascoffeeroasters.com/cdn/shop/collections/Copy_of_DSC_3070.jpg?v=1640852515',
  'alanas-seasonal-single-origin': 'https://shop.alanascoffeeroasters.com/cdn/shop/products/DSC_6929.jpg?v=1668642549', // Uses 10th Street image (best product shot available)

  // Unincorporated Coffee (LA — Altadena)
  'unincorporated-quiet-prophet': 'https://unincorporated.coffee/cdn/shop/files/QuietProphetBag.png?v=1692304612&width=2048',
  'unincorporated-three-idiots': 'https://unincorporated.coffee/cdn/shop/files/ThreeIdiotsBag.png?v=1692304716&width=2048',
  'unincorporated-sewda-fire': 'https://unincorporated.coffee/cdn/shop/files/QuietProphetBag.png?v=1692304612&width=2048', // No product-specific image; uses Quiet Prophet

  // Sputnik Coffee (Chicago)
  'sputnik-medium-roast-8oz': 'https://www.sputnikcoffeecompany.com/cdn/shop/products/8oz_1024x.jpg?v=1606177271',
  'sputnik-ground-vacuum-tin': 'https://www.sputnikcoffeecompany.com/cdn/shop/files/CanShopify_1024x.png?v=1739195056',
  'sputnik-5lb-bag': 'https://www.sputnikcoffeecompany.com/cdn/shop/products/5lb_1024x.jpg?v=1606177250',

  // Big Shoulders Coffee (Chicago)
  'big-shoulders-bold-slugger': 'https://cdn.shopify.com/s/files/1/0605/2469/1549/files/BSCWebGraphics_ETHIOPIASIDAMOGUJI_720x720.png',
  'big-shoulders-1848-espresso': 'https://bigshoulderscoffee.com/cdn/shop/files/BSCWebGraphics_1848ESPRESSO.png?v=1759856645',
  'big-shoulders-colombia-laboyano': 'https://bigshoulderscoffee.com/cdn/shop/files/BSCWebTile-ColombiaLaboyano_c9828a85-02a3-4af9-a80b-cd23bfca3d1a.png?v=1769190519',

  // Tweed Coffee (Chicago)
  'tweed-sierra-mazateca': 'https://tweedcoffee.com/cdn/shop/files/Foxtrot_cover.jpg?v=1697131761', // No product-specific image; uses Foxtrot image
  'tweed-foxtrot': 'https://tweedcoffee.com/cdn/shop/files/Foxtrot_cover.jpg?v=1697131761',
  'tweed-vixen': 'https://tweedcoffee.com/cdn/shop/files/Vixen_cover.jpg?v=1697131962',

  // Avoca Coffee (DFW)
  'avoca-solo-chapin': 'https://www.avocacoffee.com/wp-content/uploads/2024/08/Avoca-solor-chapin-1.jpg',
  'avoca-puro-tico': 'https://www.avocacoffee.com/wp-content/uploads/2024/08/Avoca-puro-tico-1.jpg',
  'avoca-mogwai': 'https://www.avocacoffee.com/wp-content/uploads/2024/08/Avoca-mogwai.jpg',

  // District Roasters (Houston)
  'district-totally-righteous': 'https://districtroasters.com/cdn/shop/files/2026-02-house-blend_1200x1200.jpg?v=1770328807',
  'district-whiskey-whisper': 'https://districtroasters.com/cdn/shop/products/IMG_0971_1200x1200.jpg?v=1638546336',
  'district-ethiopia-single-origin': 'https://districtroasters.com/cdn/shop/files/2026-02-house-blend_1200x1200.jpg?v=1770328807', // Uses house blend image (collection page)

  // Blackwater Coffee (Houston)
  'blackwater-kirinyaga-aa': 'https://bwcroasters.com/cdn/shop/files/ChatGPT_Image_Jul_31_2025_10_37_29_AM.png?v=1753976264&width=1024',
  'blackwater-catatumbo': 'https://bwcroasters.com/cdn/shop/files/Catatumbo_99c84f61-04d6-43d7-84cf-452010c2fe94.png?v=1756321458&width=1024',
  'blackwater-iyula': 'https://bwcroasters.com/cdn/shop/files/Iyula.png?v=1756321119&width=1024',

  // Swings Coffee (DC)
  'swings-sumatra-blue-tiger': 'https://www.swingscoffee.com/cdn/shop/files/SumatraBlueTiger_4f6bda34-e0bd-4d7d-a1b7-b184be73c50d.png?v=1762985191',
  'swings-mesco-blend': 'https://www.swingscoffee.com/cdn/shop/files/Mesco_Web.png?v=1758730097',
  'swings-diplomat-blend': 'https://www.swingscoffee.com/cdn/shop/files/Hero_image_2_56b68c44-0929-4712-a728-60d9f4e282e1.png?v=1769435390',

  // Qualia Coffee (DC)
  'qualia-ethiopia-uraga-natural': 'https://d2j6dbq0eux0bg.cloudfront.net/images/117528006/4928064176.webp',
  'qualia-brazil-fazenda-do-salto': 'https://d2j6dbq0eux0bg.cloudfront.net/images/117528006/5038657283.jpg',
  'qualia-ethiopia-worka-sakaro': 'https://d2j6dbq0eux0bg.cloudfront.net/images/117528006/5160224640.jpg',

  // Elixr Coffee (Philadelphia)
  'elixr-weekender-blend': 'https://elixrcoffee.com/cdn/shop/products/weekenderNEW_1200x1200.png?v=1556206173',
  'elixr-treehouse-blend': 'https://elixrcoffee.com/cdn/shop/products/treehouseNEW_1200x1200.png?v=1556205902',
  'elixr-lunar-lander': 'https://elixrcoffee.com/cdn/shop/products/lunarNEW_1200x1200.png?v=1556205846',

  // Persimmon Coffee (Philadelphia)
  'persimmon-colombia-gaeul': 'https://persimmoncoffee.com/cdn/shop/files/PRODUCT_1.jpg?v=1734459521',
  'persimmon-friday-coffee-club': 'https://persimmoncoffee.com/cdn/shop/files/january-2025-02_98ea7022-f538-4b79-a011-db38f10f8d9e.png?v=1734952167',

  // Brash Coffee (Atlanta)
  'brash-miguel-menendez': 'https://brashcoffee.com/cdn/shop/files/brash_product-Miguel_Menedez_Las_delicias_2.png?v=1770506122',
  'brash-dos-ninas-san-isidro': 'https://brashcoffee.com/cdn/shop/files/brash_product-Dos_Ninas.png?v=1770506247',
  'brash-ethiopia-bensa': 'https://brashcoffee.com/cdn/shop/files/brash_product-Dos_Ninas.png?v=1770506247', // No product-specific image; uses Dos Ninas

  // Atlanta Coffee Roasters
  'acr-bills-special': 'https://d2j6dbq0eux0bg.cloudfront.net/images/23634582/1340669937.jpg',
  'acr-shreider-og': 'https://d2j6dbq0eux0bg.cloudfront.net/images/23634582/1340666614.jpg',
  'acr-brazil-cerrado-santana': 'https://d2j6dbq0eux0bg.cloudfront.net/images/23634582/1340653498.jpg',

  // Panther Coffee (Miami)
  'panther-1927-blend': 'https://panthercoffee.com/cdn/shop/files/1927_12oz_bag_angled_faf78ec0-12c0-4f41-9bce-8eb85d6bf6b0.jpg?v=1749571539',
  'panther-west-coast-espresso': 'https://panthercoffee.com/cdn/shop/files/west_coast_12oz_bag.jpg?v=1749565911',
  'panther-east-coast-espresso': 'https://panthercoffee.com/cdn/shop/files/east_coast_12oz_bag_ac730e08-c6d3-454b-92a4-cf70a6146f1d.jpg?v=1749566261',

  // Great Circle Coffee (Miami)
  'great-circle-gc-heart': 'https://www.greatcirclecoffee.com/cdn/shop/files/2B5215DE-3A7B-46E7-8507-6D11699D287E.jpg?v=1743427362',
  'great-circle-primavera': 'https://www.greatcirclecoffee.com/cdn/shop/files/0EC1561E-511B-4A26-A17A-504D2ED405BF.jpg?v=1742956090',
  'great-circle-deep-house': 'https://www.greatcirclecoffee.com/cdn/shop/files/B8801070-DAC1-4703-BB31-4CE3634BB338.jpg?v=1742955144',

  // Press Coffee (Phoenix)
  'press-twitch-espresso': 'https://presscoffee.com/cdn/shop/files/twitch-espresso_bd914e75-b8ae-40cd-b450-2be8a89c54a1_1200x1200.png?v=1691181943',
  'press-evergreen-organic': 'https://presscoffee.com/cdn/shop/files/evergreen-organic-bag-2_1200x1200.png?v=1748627880',
  'press-guatemala-ayarza': 'https://presscoffee.com/cdn/shop/products/GuatemalaAyarzaWineSeries_1200x1200.png?v=1658179855',

  // Cartel Coffee (Phoenix)
  'cartel-blend-forty-eight': 'https://cartelroasting.co/wp-content/uploads/2022/12/B48-GCA-award-mockup-SIDE.png',
  'cartel-carmen-washed': 'https://cartelroasting.co/wp-content/uploads/2025/02/colombia-finca-la-reserva-mockup-SIDE.png', // Uses similar single-origin mockup
  'cartel-seasonal-single-origin': 'https://cartelroasting.co/wp-content/uploads/2026/01/colombia-buesaco-bag-mockup-SIDE.png',

  // Blanchard's Coffee (Richmond)
  'blanchards-blend': 'https://blanchardscoffee.com/cdn/shop/files/Blanchards_12oz_Product_Blanchards.png?v=1705356701',
  'blanchards-handshake': 'https://blanchardscoffee.com/cdn/shop/files/Blanchards_12oz_Product_Handshake.png?v=1705356778',
  'blanchards-hateso': 'https://blanchardscoffee.com/cdn/shop/files/blanchards_broadstreet_front_a985903d-8fd7-43f5-9e12-6ed88244a5bf.jpg?v=1595680436',

  // Elm Coffee (Seattle)
  'elm-9-swans': 'https://cdn.shopify.com/s/files/1/0011/6867/0773/files/Seamless_9_Swans_web_e46c0aa4-9510-465a-a5c9-e8b0d30c0acb.jpg?v=1728061759',
  'elm-colombia-hugo-melo': 'https://cdn.shopify.com/s/files/1/0011/6867/0773/files/Seamless_9_Swans_web_e46c0aa4-9510-465a-a5c9-e8b0d30c0acb.jpg?v=1728061759', // Product page 404'd; uses 9 Swans
  'elm-cocoa-cherry': 'https://elmcoffeeroasters.com/cdn/shop/files/Seamless_ElmSeasonalDecafweb_fcd1a9c4-f3dd-4cfc-ac32-bc58b5046bea.jpg?v=1728062591',

  // Slate Coffee (Seattle) — site behind password wall
  'slate-cream-and-sugar': 'https://images.squarespace-cdn.com/content/v1/5d8c4671f8f1c35604101679/1601495297637-SQJG0HDMQH4OOV3YYMCN/Slate_Retail_Bags_Front.jpg',
  'slate-under-pressure': 'https://images.squarespace-cdn.com/content/v1/5d8c4671f8f1c35604101679/1601495297637-SQJG0HDMQH4OOV3YYMCN/Slate_Retail_Bags_Front.jpg',
  'slate-unfiltered': 'https://images.squarespace-cdn.com/content/v1/5d8c4671f8f1c35604101679/1601495297637-SQJG0HDMQH4OOV3YYMCN/Slate_Retail_Bags_Front.jpg',

  // Heart Coffee (Portland)
  'heart-stereo-blend': 'https://www.heartroasters.com/cdn/shop/files/Stereo_Nyeri_LosAndes_2026_OnlineImage.png?v=1769445429',
  'heart-colombia-javier-omar': 'https://www.heartroasters.com/cdn/shop/files/Colombia_JavierOmarColombia_Fellow_2026_OnlineImage_3.png?v=1770998975',
  'heart-phono': 'https://www.heartroasters.com/cdn/shop/files/Phono_LosAndes_2026_OnlineImage_1.png?v=1769453063',

  // Coava Coffee (Portland)
  'coava-so-blend': 'https://shop.coavacoffee.com/cdn/shop/files/SO_Blend_1Kilo_Spro_2025_grande.png?v=1743971651',
  'coava-el-chicuate': 'https://shop.coavacoffee.com/cdn/shop/files/ElChicuate_Bulk_spro_1Kilo_2025_0fe1a37f-229e-4bac-9218-e9dd88629867_grande.png?v=1767720936',
  'coava-sumatra-ribang-gayo': 'https://shop.coavacoffee.com/cdn/shop/files/SO_Blend_1Kilo_Spro_2025_grande.png?v=1743971651', // Collection page; uses SO Blend

  // Sightglass Coffee (SF)
  'sightglass-owls-howl': 'https://sightglasscoffee.com/cdn/shop/files/Bag-12oz-ESPRESSO-Organic-Owls_Howl.png?v=1768455335',
  'sightglass-blueboon': 'https://sightglasscoffee.com/cdn/shop/files/Bag-12oz-BLENDS-Organic-Blueboon.png?v=1763954710',
  'sightglass-kenya-gatina': 'https://sightglasscoffee.com/cdn/shop/files/12oz-Ecomm_Pack-Kenya-Gatina_AA-min.png?v=1759795560',

  // Ritual Coffee (SF)
  'ritual-hunapu-guatemala': 'https://ritualcoffee.com/wp-content/uploads/2023/08/hunapu-20th-1280x1280.png',
  'ritual-el-cipres-costa-rica': 'https://ritualcoffee.com/wp-content/uploads/2021/04/el-cipres-1-1280x1280.png',
  'ritual-el-alto-costa-rica': 'https://ritualcoffee.com/wp-content/uploads/2023/10/el-alto25-1-1280x1280.png',

  // Sweet Bloom (Denver)
  'sweet-bloom-hometown': 'https://sweetbloomcoffee.com/cdn/shop/files/130598_8eff7b8a844d65b830c0d03f288db5bf.webp?v=1771350633',
  'sweet-bloom-los-naranjos': 'https://sweetbloomcoffee.com/cdn/shop/files/sweet-bloom-naranjos-25-scaled.png?v=1765483355',
  'sweet-bloom-hambela': 'https://sweetbloomcoffee.com/cdn/shop/files/130598_8eff7b8a844d65b830c0d03f288db5bf.webp?v=1771350633', // Product not on site anymore; uses Hometown

  // Huckleberry (Denver)
  'huckleberry-rwanda-rambagirakawa': 'https://cdn.shopify.com/s/files/1/0299/9077/files/2025_Rwanda_Rambagkirakawa_Natural.webp',
  'huckleberry-honduras-sergio': 'https://cdn.shopify.com/s/files/1/0299/9077/files/Sergio_Enamorado.webp?v=1743619959',
  'huckleberry-phantom-limb': 'https://cdn.shopify.com/s/files/1/0299/9077/files/Phantom_20Limb_20Blend_a11dcb10-64d3-4986-8cec-2d988e5c65be.webp?v=1731321520',

  // Merit Coffee (Austin)
  'merit-lucem': 'https://meritcoffee.com/cdn/shop/files/Lucem-Colombia-MeritCoffee.webp?v=1762750128',
  'merit-andino-leal': 'https://meritcoffee.com/cdn/shop/files/AndinoLeal-Colombia-MeritCoffee.webp?v=1762749990',
  'merit-roasters-choice': 'https://meritcoffee.com/cdn/shop/files/Lucem-Colombia-MeritCoffee.webp?v=1762750128', // Collection page; uses Lucem

  // Fleet Coffee (Austin)
  'fleet-guest-roaster-selection': 'https://static1.squarespace.com/static/5539af40e4b0033a4f54912c/t/59a7451137c5810de9019e42/1504134419507/fleet+logo+-05.png?format=1500w',
  'fleet-seasonal-pour-over': 'https://static1.squarespace.com/static/5539af40e4b0033a4f54912c/t/59a7451137c5810de9019e42/1504134419507/fleet+logo+-05.png?format=1500w',

  // Frothy Monkey (Nashville)
  'frothy-monkey-12south': 'https://frothymonkeycoffee.com/cdn/shop/files/12South-12oz-WB_CM.2025.224.png?v=1742482651',
  'frothy-monkey-brute': 'https://frothymonkeycoffee.com/cdn/shop/files/Brute-12oz-WB_CM.2025.224_b84a69d3-54a7-4a04-9282-6904fee6920a.png?v=1747245906',
  'frothy-monkey-howler': 'https://frothymonkeycoffee.com/cdn/shop/files/Howler-12oz-WB_CM.2025.224.png?v=1742482651',

  // Crema Coffee (Nashville)
  'crema-tres-banderas': 'https://crema-coffee.com/cdn/shop/files/Coffee_TresBanderas_2024_1200x1200.jpg?v=1728915491',
  'crema-blue-heron': 'https://crema-coffee.com/cdn/shop/files/Coffee_TresBanderas_2024_1200x1200.jpg?v=1728915491', // No product-specific image; uses Tres Banderas
  'crema-single-origin': 'https://crema-coffee.com/cdn/shop/files/Coffee_SingleOrigin_2024_white_1200x1200.jpg?v=1730845587',

  // George Howell Coffee (Boston)
  'george-howell-alchemy-espresso': 'https://cdn.shopify.com/s/files/1/0550/4119/6267/files/GHC_Alchemy.png?v=1762963664',
  'george-howell-worka-chelbessa': 'https://cdn.shopify.com/s/files/1/0550/4119/6267/files/GHC_BagWorkaChelbessa25.png?v=1762964080',
  'george-howell-tarrazu-french': 'https://cdn.shopify.com/s/files/1/0550/4119/6267/files/GHC_DotaLight.png?v=1762963926',

  // Gracenote Coffee (Boston)
  'gracenote-alpha-espresso': 'https://gracenotecoffee.com/cdn/shop/files/ALPHA-retailbag_1d017e90-f4d1-40f6-a825-cdc364188b85.jpg?v=1740171185',
  'gracenote-guatemala-finca-la-providencia': 'https://gracenotecoffee.com/cdn/shop/files/ALPHA-retailbag_1d017e90-f4d1-40f6-a825-cdc364188b85.jpg?v=1740171185', // No product-specific image; uses Alpha
  'gracenote-ethiopia-misty-valley': 'https://gracenotecoffee.com/cdn/shop/files/Misty2021.jpg?v=1738698985',

  // Dogwood Coffee (Minneapolis)
  'dogwood-futurist-colombia': 'https://www.dogwoodcoffee.com/cdn/shop/files/Futurist-Aji_144fe92e-6ee1-4ac0-839a-da52ebfb3c59_grande.png?v=1768344335',
  'dogwood-neon-espresso': 'https://www.dogwoodcoffee.com/cdn/shop/products/Neon_grande.png?v=1620847812',
  'dogwood-futurist-organic': 'https://www.dogwoodcoffee.com/cdn/shop/files/Futurist-Aji_144fe92e-6ee1-4ac0-839a-da52ebfb3c59_grande.png?v=1768344335', // No product-specific image; uses Futurist Colombia

  // Spyhouse Coffee (Minneapolis)
  'spyhouse-star-of-the-north': 'https://spyhousecoffee.com/cdn/shop/products/SCR_10ozBag_StaroftheNorth.png?v=1742223909',
  'spyhouse-orion': 'https://spyhousecoffee.com/cdn/shop/products/SCR_10ozBag_Orion.png?v=1742223919',
  'spyhouse-ethiopia-jigesa': 'https://spyhousecoffee.com/cdn/shop/products/SCR_10ozBag_StaroftheNorth.png?v=1742223909', // Collection page; uses Star of the North

  // French Truck Coffee (New Orleans)
  'french-truck-le-grand-coq-rouge': 'https://www.frenchtruckcoffee.com/cdn/shop/files/FrenchTruckCoffeeLegrandCOQRouge2_c2b74bc3-5e9b-48e0-aea0-2102edeed269.png?v=1740673265&width=1024',
  'french-truck-nola-dark-roast': 'https://www.frenchtruckcoffee.com/cdn/shop/files/FrenchTruckcoffee_PremiumneworleansDarkRoast_2.png?v=1740673266&width=1024',
  'french-truck-rougarou': 'https://www.frenchtruckcoffee.com/cdn/shop/files/FrenchTruckCoffeeLegrandCOQRouge2_c2b74bc3-5e9b-48e0-aea0-2102edeed269.png?v=1740673265&width=1024', // Product discontinued; uses Le Grand Coq Rouge

  // Hey! Cafe (New Orleans) — Square-based site, limited scraping
  'hey-cafe-hello-espresso': 'https://130316444.cdn6.editmysite.com/uploads/1/3/0/3/130316444/6NHGEMHFC7TTAO5LFZMU4FZZ.jpeg', // Uses chicory image (best available)
  'hey-cafe-coffee-chicory': 'https://130316444.cdn6.editmysite.com/uploads/1/3/0/3/130316444/6NHGEMHFC7TTAO5LFZMU4FZZ.jpeg',
  'hey-cafe-pink-label': 'https://130316444.cdn6.editmysite.com/uploads/1/3/0/3/130316444/6NHGEMHFC7TTAO5LFZMU4FZZ.jpeg', // Uses chicory image (best available)

  // Bird Rock Coffee (San Diego)
  'bird-rock-ethiopia-kebede-wako': 'https://cdn11.bigcommerce.com/s-6kmna89w1k/images/stencil/500x659/products/2331/5524/ETH_-_Kebede_Wako_OCR__05372.1769436798.png?c=1',
  'bird-rock-blend': 'https://cdn11.bigcommerce.com/s-6kmna89w1k/products/1248/images/4644/Bird_Rock_Blend_-_Redux__06853.1715607291.386.513.png?c=1',
  'bird-rock-colombia-el-porvenir': 'https://cdn11.bigcommerce.com/s-6kmna89w1k/images/stencil/500x659/products/2328/5525/COL_-_El_Porvenir_2026__83084.1769437081.png?c=1',

  // Dark Horse Coffee (San Diego)
  'dark-horse-ethiopia-yirgacheffe': 'https://static1.squarespace.com/static/55049669e4b030d1c7f84cad/55064f72e4b072c28ec73a38/65945172fbb06476f14ebcde/1764963886574/2025_EthKoke_black_12oz.jpg?format=1500w',
  'dark-horse-la-bestia': 'https://static1.squarespace.com/static/55049669e4b030d1c7f84cad/55064f72e4b072c28ec73a38/67f95b3fafef2d57c0877c30/1771557947147/2026BlendBag_LaBestia2oz.png?format=1500w',
  'dark-horse-fruit-party': 'https://static1.squarespace.com/static/55049669e4b030d1c7f84cad/55064f72e4b072c28ec73a38/56743348a12f444ed01663b5/1771556850123/2026BlendBag_FruitParty12oz.png?format=1500w',
};

// Read current products.ts
let content = readFileSync('src/data/products.ts', 'utf-8');

let replaced = 0;
let notFound = 0;

for (const [id, imgUrl] of Object.entries(imageMap)) {
  // Find the imageUrl line for this product by matching the id first
  const idEscaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // Match the block: from this id to the next product's closing brace
  const blockRegex = new RegExp(
    `(id:\\s*'${idEscaped}'[\\s\\S]*?imageUrl:\\s*')([^']+)(')`
  );

  const match = content.match(blockRegex);
  if (match) {
    content = content.replace(blockRegex, `$1${imgUrl}$3`);
    replaced++;
  } else {
    console.error(`NOT FOUND in file: ${id}`);
    notFound++;
  }
}

writeFileSync('src/data/products.ts', content);
console.log(`Done! Replaced ${replaced} image URLs. ${notFound} not found.`);
