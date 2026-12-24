import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

export async function getProjectsByPage(
  page: Project["data"]["page"],
): Promise<Project[]> {
  const projects = await getCollection("projects", ({ data }) => data.page === page);

  return projects.sort((left, right) => left.data.order - right.data.order);
}

export function getProjectUrl(project: Project): string {
  const url = project.data.link ?? project.data.github;

  if (!url) {
    throw new Error(`src/content/projects: "${project.data.title}" has no link or github URL`);
  }

  return url;
}
