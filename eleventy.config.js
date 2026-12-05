import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin, {
		// The base URL: defaults to Path Prefix
		baseHref: eleventyConfig.pathPrefix,

		// But you could use a full URL here too:
		// baseHref: "http://example.com/"

		// Comma separated list of output file extensions to apply
		// our transform to. Use `false` to opt-out of the transform.
		extensions: "html",
	});
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addWatchTarget("src/assets");

  eleventyConfig.addFilter("dateDisplay", (date, format = "d MMM yyyy") => {
    const value = date instanceof Date ? date : new Date(date);
    if (Number.isNaN(value.getTime())) return "";
    const options = format === "year"
      ? { year: "numeric" }
      : { day: "numeric", month: "short", year: "numeric" };
    return new Intl.DateTimeFormat("en-GB", options).format(value);
  });

  eleventyConfig.addFilter("excerpt", (value, length = 150) => {
    const plain = String(value || "").replace(/<[^>]*>/g, "").trim();
    return plain.length > length ? `${plain.slice(0, length).trim()}…` : plain;
  });

  eleventyConfig.addCollection("games", (collectionApi) =>
    collectionApi.getFilteredByGlob("src/games/*.md").sort((a, b) =>
      (b.data.year || 0) - (a.data.year || 0)
    )
  );

  eleventyConfig.addCollection("prototypes", (collectionApi) =>
    collectionApi.getFilteredByGlob("src/prototypes/*.md").sort((a, b) =>
      (a.data.order || 0) - (b.data.order || 0)
    )
  );

  eleventyConfig.addCollection("posts", (collectionApi) =>
    collectionApi.getFilteredByGlob("src/blog/*.md").sort((a, b) =>
      b.date - a.date
    )
  );

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    templateFormats: ["md", "njk", "html", "liquid"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
}

