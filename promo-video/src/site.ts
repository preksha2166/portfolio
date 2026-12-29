// Numbers read straight from the portfolio's own content and search index,
// so the video can't drift from the site when a project is added.
import { projects } from "../../content/projects";
import { buildIndex } from "../../lib/search-index";

export const PROJECT_COUNT = projects.length;
export const PASSAGE_COUNT = buildIndex().length;
