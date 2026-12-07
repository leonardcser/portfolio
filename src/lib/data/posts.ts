import type { PostMeta } from '#lib/types.ts';

interface PostMetadata {
  title: string;
  description: string;
  date: string;
  tags?: string[];
}

interface MdsvexFile {
  metadata: PostMetadata;
}

/** All blog posts, newest first. */
export function getPosts(): PostMeta[] {
  const files = import.meta.glob('/src/posts/*.md', { eager: true });

  return Object.entries(files)
    .map(([path, file]) => {
      const slug = path.split('/').at(-1)?.replace(/\.md$/, '');
      const { title, description, date, tags } = (file as MdsvexFile).metadata;
      return { title, description, date, slug, tags: tags || [] } as PostMeta;
    })
    .filter((post): post is PostMeta => !!post.slug && !!post.title)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
