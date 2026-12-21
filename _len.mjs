import { meta, guideMeta } from './src/data/meta.js';
for (const [k,v] of [...Object.entries(meta), ...Object.entries(guideMeta)]) { const t=v.title.length, d=v.description.length; console.log((t<30||t>60||d<120||d>160?'!! ':'   ')+k.padEnd(14), t, d, (t>=50?'':'T<50 ')+(d>=140&&d<=158?'':'M!140-158')); }
