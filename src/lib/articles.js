import { getCollection } from 'astro:content';

const TONES = ['tomato', 'mustard', 'mint', 'blueberry'];

/** Topic tags cycle through the four accent tones in order. */
export const tagTone = (index) => TONES[index % TONES.length];

/** All articles, newest first. */
export async function getArticles() {
  const articles = await getCollection('articles');
  return articles.sort((a, b) => b.data.date - a.data.date);
}

const dateFormat = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  // Frontmatter dates are plain days, parsed as UTC midnight.
  timeZone: 'UTC',
});

export const formatDate = (date) => dateFormat.format(date);

export const authorNames = (article) =>
  article.data.authors.map((author) => author.name).join(', ');
