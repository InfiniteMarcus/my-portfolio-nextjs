import type { MetadataRoute } from "next";

const baseUrl = "https://marcusnatrielli.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${baseUrl}/pt`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1.0,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/pt`,
          "en-US": `${baseUrl}/en`,
          "x-default": `${baseUrl}/pt`,
        },
      },
    },
    {
      url: `${baseUrl}/en`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1.0,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/pt`,
          "en-US": `${baseUrl}/en`,
          "x-default": `${baseUrl}/pt`,
        },
      },
    },
    {
      url: `${baseUrl}/pt/projetos`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/pt/projetos`,
          "en-US": `${baseUrl}/en/projects`,
          "x-default": `${baseUrl}/pt/projetos`,
        },
      },
    },
    {
      url: `${baseUrl}/en/projects`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/pt/projetos`,
          "en-US": `${baseUrl}/en/projects`,
          "x-default": `${baseUrl}/pt/projetos`,
        },
      },
    },
    {
      url: `${baseUrl}/pt/eventos`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/pt/eventos`,
          "en-US": `${baseUrl}/en/events`,
          "x-default": `${baseUrl}/pt/eventos`,
        },
      },
    },
    {
      url: `${baseUrl}/en/events`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/pt/eventos`,
          "en-US": `${baseUrl}/en/events`,
          "x-default": `${baseUrl}/pt/eventos`,
        },
      },
    },
  ];
}
