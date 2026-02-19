import markdownItAttrs from "markdown-it-attrs";
import markdownItContainer from "markdown-it-container";

export default function config(eleventyConfig) {
  eleventyConfig.addCollection("recipes", (collection) => {
    return collection
      .getFilteredByGlob("content/recipes/**/*.md")
      .sort((a, b) => a.inputPath.localeCompare(b.inputPath));
  });

  eleventyConfig.amendLibrary("md", (mdLib) => {
    mdLib.set({ html: true });
    mdLib.use(markdownItAttrs);
    mdLib.use(markdownItContainer, "ingredient-list");
  });

  eleventyConfig.setInputDirectory("content");
  eleventyConfig.setIncludesDirectory("../_includes");
  eleventyConfig.setOutputDirectory("site");
  eleventyConfig.addPassthroughCopy({ "content/styles.css": "styles.css" });
  eleventyConfig.addGlobalData("layout", "base.njk");
};