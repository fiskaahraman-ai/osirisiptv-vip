// Exactement trois articles. Les blocs suivent le balisage de src/lib/rich.jsx.
import { postCout } from './post-cout.js';
import { postResilier } from './post-resilier.js';
import { postFrais } from './post-frais.js';

export const posts = [postCout, postResilier, postFrais];
export const postBySlug = (slug) => posts.find((p) => p.slug === slug);
