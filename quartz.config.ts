import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Ralph Haddad",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      // Cloudflare Web Analytics site token for garden.ralphhaddad.xyz (public by design).
      provider: "cloudflare",
      token: "42ea4ce970e948689e4388d0aadae4d2",
    },
    locale: "en-US",
    baseUrl: "garden.ralphhaddad.xyz",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "local",
      cdnCaching: true,
      typography: {
        header: "iA Writer Quattro S",
        body: "iA Writer Quattro S",
        code: "iA Writer Mono V",
      },
      colors: {
        lightMode: {
          light: "#fcf5e4",
          lightgray: "#e4dcc8",
          gray: "#b8b0a0",
          darkgray: "#595959",
          dark: "#262626",
          secondary: "#519D5C",
          tertiary: "#6db87a",
          highlight: "rgba(81, 157, 92, 0.1)",
          textHighlight: "#e5b56788",
        },
        darkMode: {
          light: "#262626",
          lightgray: "#3a342e",
          gray: "#646464",
          darkgray: "#c5b8a1",
          dark: "#d9cebc",
          secondary: "#6db87a",
          tertiary: "#84a998",
          highlight: "rgba(81, 157, 92, 0.15)",
          textHighlight: "#e5b56744",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      // Plugin.CustomOgImages(),
    ],
  },
}

export default config
