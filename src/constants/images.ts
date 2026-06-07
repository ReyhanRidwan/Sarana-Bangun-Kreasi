/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Optimizes Cloudinary URLs to comply with technical directives:
 * Adds `/upload/f_auto,q_auto,w_1200,c_limit/` path for maximum compression.
 */
export function optimizeCloudinaryUrl(url: string, width = 1200): string {
  if (!url) return '';
  
  if (url.includes('cloudinary.com')) {
    const configPath = `f_auto,q_auto,w_${width},c_limit`;
    
    // Replace the default Cloudinary path configs with our high-optimization preset
    if (url.includes('/image/upload/q_auto/f_auto/')) {
      return url.replace('/image/upload/q_auto/f_auto/', `/image/upload/${configPath}/`);
    } else if (url.includes('/image/upload/')) {
      return url.replace('/image/upload/', `/image/upload/${configPath}/`);
    }
  }
  return url;
}

export const IMAGES = {
  logo: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1780842579/sarana_bangun_ddlrb5.png', 400),
  
  heroSlides: [
    optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941841/slide2_vlhgia.jpg'),
    optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg'),
  ],
  
  servicesHighlight: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941746/naksha-banwao-3ddHcjHmiGw-unsplash_jdslxv.jpg'),
  
  portfolioBefore: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941823/sebastian-herrmann-ysqlsEnWpLg-unsplash_pbv806.jpg'),
  portfolioAfter: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941801/ronnie-george-S0-e9aITeHc-unsplash_ogymgo.jpg'),
  
  project1: {
    before: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941813/sandy-millar-u1KG_wZTnkg-unsplash_kglxsg.jpg'),
    after: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg'),
    gallery: [
      optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941380/iwood-R5v8Xtc0ecg-unsplash_nfr6rt.jpg'),
      optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941776/roberto-nickson-emqnSQwQQDo-unsplash_vrhxtd.jpg'),
      optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941755/naksha-banwao-nAFuA8t5K9Y-unsplash_v8sxdy.jpg'),
    ]
  },
  
  project2: {
    before: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941769/olek-buzunov-cm-gqu42F20-unsplash_gmblqa.jpg'),
    after: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941852/spacejoy-4xRP0Ajk9ys-unsplash_olxzns.jpg'),
    gallery: [
      optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941832/serhat-beyazkaya-ayWgRkCk2sQ-unsplash_whjzpo.jpg'),
      optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941380/iwood-R5v8Xtc0ecg-unsplash_nfr6rt.jpg'),
      optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941885/zac-gudakov-ztWpwTEx728-unsplash_b2wvie.jpg'),
    ]
  },
  
  project3: {
    before: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941363/house_decoration_fgbtju.jpg'),
    after: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941867/spacejoy-YI2YkyaREHk-unsplash_t2s8ka.jpg'),
    gallery: [
      optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg'),
      optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941859/spacejoy-9M66C_w_ToM-unsplash_kqkwhw.jpg'),
      optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941100/collov-home-design-4_jQL4JCS98-unsplash_borowp.jpg'),
    ]
  },
  
  services: {
    newBuild: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941841/slide2_vlhgia.jpg'),
    renovation: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941859/spacejoy-9M66C_w_ToM-unsplash_kqkwhw.jpg'),
    architecture: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941852/spacejoy-4xRP0Ajk9ys-unsplash_olxzns.jpg'),
    interior: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941346/etienne-girardet-sgYamIzhAhg-unsplash_vvnxjq.jpg'),
  },
  
  about: {
    team: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941792/ronnakorn-triraganon-IvEYfb-3B70-unsplash_fwhdz6.jpg'),
    founder: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778943896/15ba0e3c10587844c0e73ad425d1adcd_gedrjd.jpg'),
  }
};
