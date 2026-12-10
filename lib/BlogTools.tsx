import fs from "fs";
import path from "path";
import matter from "gray-matter";
import MarkdownIt from "markdown-it";
import { publicPath } from "./publicPath";

const md = new MarkdownIt();
const normalizeLink = md.normalizeLink.bind(md);
md.normalizeLink = (url: string) => publicPath(normalizeLink(url));
const postsDirectory = path.join(process.cwd(), "app", "blog", "_posts");
const slugs = () => {
  return fs.readdirSync(postsDirectory, {
    withFileTypes: false,
  }).map((slug) => slug.toString().replace(".md", ""));
};

export function getPostSlugs(): string[] {
  return slugs();
}

export function getPostBySlug(slug: string) {
  const fullPath = path.join(postsDirectory, slug + ".md");
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data: frontMatter, content } = matter(fileContents);
  const data: typeof frontMatter = { ...frontMatter };
  const htmlContent = md.render(content);

  if (!data.description) {
    data.description = content.slice(0, 100) + "...";
  }

  data.image = publicPath(data.image || "/images/default-blog-image.png");

  return {
    data,
    content: htmlContent,
  };
}

export function getPostContentBySlug(slug: string) {
  const fullPath = path.join(postsDirectory, slug + ".md");
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { content } = matter(fileContents);
  return md.render(content);
}