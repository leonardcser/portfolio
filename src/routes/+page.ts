import type { PageLoad } from './$types';
import { getPosts } from '#lib/data/posts.ts';

export const load: PageLoad = () => ({ posts: getPosts() });
