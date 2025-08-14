// SVGO configuration focused on safe optimizations.
// Reference: https://github.com/svg/svgo#configuration
// We avoid removing viewBox to preserve responsiveness and keep titles/desc for accessibility.
export default {
  multipass: true,
  js2svg: { pretty: false },
  plugins: [
    { name: 'cleanupAttrs' },
    { name: 'removeDoctype' },
    { name: 'removeXMLProcInst' },
    { name: 'removeComments' },
    { name: 'removeMetadata' },
    { name: 'removeEditorsNSData' },
    { name: 'cleanupNumericValues' },
    { name: 'convertColors' },
    { name: 'removeUnknownsAndDefaults' },
    { name: 'removeUselessStrokeAndFill' },
    // 'cleanupIDs' was renamed/changed in SVGO v3; use prefixIds to avoid collisions while keeping IDs stable.
    { name: 'prefixIds', params: { prefix: 'csl-' } },
    { name: 'convertPathData' },
    { name: 'convertTransform' },
    { name: 'removeEmptyAttrs' },
    { name: 'removeEmptyText' },
    { name: 'removeEmptyContainers' },
    { name: 'removeTitle', active: false }, // keep <title>
    { name: 'removeDesc', active: false }, // keep <desc>
    { name: 'removeViewBox', active: false } // keep viewBox for responsiveness
  ]
};
