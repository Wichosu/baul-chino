import { Metadata } from "next";
import { Hero } from "../../components/Hero";
import { BookCard } from "../../components/Card";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/src/i18n/routing";
import { notFound } from "next/navigation";
import { Book } from "../../constants/newhskbooks/newhskbooks.types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "NewHskBooks2026.Metadata",
  });

  return {
    title: t("Title"),
    description: t("Description"),
    alternates: {
      canonical: "/new-hsk-books-2026",
      languages: {
        es: "/es/new-hsk-books-2026",
      },
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations("NewHskBooks2026");

  // Book data - update URLs when available
  const books: Book[] = [
    {
      id: "hsk-1",
      title: t("BookCards.HSK1.Title"),
      image: "/newhskbooks/new-hsk-1.avif",
      fallbackImage: "/newhskbooks/new-hsk-1.png",
      alt: t("BookCards.HSK1.Alt"),
      downloadLinks: [
        {
          name: t("BookCards.HSK1.Textbook"),
          url: "https://cdn.baulchino.com/new-hsk-books/hsk-course-1.pdf",
        },
        {
          name: t("BookCards.HSK1.Workbook"),
          url: "https://cdn.baulchino.com/new-hsk-books/hsk-course-1-workbook.pdf",
        },
        {
          name: t("BookCards.HSK1.Writing"),
          url: "https://cdn.baulchino.com/new-hsk-books/hsk-course-1-writing.pdf",
        },
        {
          name: t("BookCards.HSK1.Audio"),
          url: "/new-hsk-audios-2026#hsk-1",
        },
        {
          name: t("BookCards.WatchBonusVideos"),
          url: "/new-hsk-videos-2026#hsk-1",
        },
        {
          name: t("BookCards.HSK1.DownloadTextbookAudio"),
          url: "https://cdn.baulchino.com/new-hsk-books-audios/HSK-1-textbook-audio-files.zip",
        },
        {
          name: t("BookCards.HSK1.DownloadWorkbookAudio"),
          url: "https://cdn.baulchino.com/new-hsk-books-audios/HSK-1-workbook-audio-files.zip",
        },
      ],
    },
    {
      id: "hsk-2",
      title: t("BookCards.HSK2.Title"),
      image: "/newhskbooks/new-hsk-2.avif",
      fallbackImage: "/newhskbooks/new-hsk-2.png",
      alt: t("BookCards.HSK2.Alt"),
      downloadLinks: [
        {
          name: t("BookCards.HSK2.Textbook"),
          url: "https://cdn.baulchino.com/new-hsk-books/hsk-course-2.pdf",
        },
        {
          name: t("BookCards.HSK2.Workbook"),
          url: "https://cdn.baulchino.com/new-hsk-books/hsk-course-2-workbook.pdf",
        },
        {
          name: t("BookCards.HSK2.Writing"),
          url: "https://cdn.baulchino.com/new-hsk-books/hsk-course-2-writing.pdf",
        },
        {
          name: t("BookCards.HSK2.Audio"),
          url: "/new-hsk-audios-2026#hsk-2",
        },
        {
          name: t("BookCards.WatchBonusVideos"),
          url: "/new-hsk-videos-2026#hsk-2",
        },
        {
          name: t("BookCards.HSK2.DownloadTextbookAudio"),
          url: "https://cdn.baulchino.com/new-hsk-books-audios/HSK-2-textbook-audio-files.zip",
        },
        {
          name: t("BookCards.HSK2.DownloadWorkbookAudio"),
          url: "https://cdn.baulchino.com/new-hsk-books-audios/HSK-2-workbook-audio-files.zip",
        },
      ],
    },
    {
      id: "hsk-3",
      title: t("BookCards.HSK3.Title"),
      image: "/newhskbooks/new-hsk-3.avif",
      fallbackImage: "/newhskbooks/new-hsk-3.png",
      alt: t("BookCards.HSK3.Alt"),
      downloadLinks: [
        {
          name: t("BookCards.HSK3.Textbook"),
          url: "https://cdn.baulchino.com/new-hsk-books/hsk-course-3.pdf",
        },
        {
          name: t("BookCards.HSK3.Workbook"),
          url: "https://cdn.baulchino.com/new-hsk-books/hsk-course-3-workbook.pdf",
        },
        {
          name: t("BookCards.HSK3.Audio"),
          url: "/new-hsk-audios-2026#hsk-3",
        },
        {
          name: t("BookCards.WatchBonusVideos"),
          url: "/new-hsk-videos-2026#hsk-3",
        },
        {
          name: t("BookCards.HSK3.DownloadTextbookAudio"),
          url: "https://cdn.baulchino.com/new-hsk-books-audios/HSK-3-textbook-audio-files.zip",
        },
        {
          name: t("BookCards.HSK3.DownloadWorkbookAudio"),
          url: "https://cdn.baulchino.com/new-hsk-books-audios/HSK-3-workbook-audio-files.zip",
        },
      ],
    },
    {
      id: "hsk-4a",
      title: t("BookCards.HSK4a.Title"),
      image: "/newhskbooks/new-hsk-4a.avif",
      fallbackImage: "/newhskbooks/new-hsk-4a.jpg",
      alt: t("BookCards.HSK4a.Alt"),
      downloadLinks: [
        {
          name: t("BookCards.HSK4a.Textbook"),
          url: "https://cdn.baulchino.com/new-hsk-books/hsk-course-4a.pdf",
        },
        {
          name: t("BookCards.HSK4a.Audio"),
          url: "/new-hsk-audios-2026#hsk-4a",
        },
        {
          name: t("BookCards.WatchBonusVideos"),
          url: "/new-hsk-videos-2026#hsk-4a",
        },
        {
          name: t("BookCards.HSK4a.DownloadTextbookAudio"),
          url: "https://cdn.baulchino.com/new-hsk-books-audios/HSK-4a-textbook-audio-files.zip",
        },
      ],
    },
    {
      id: "hsk-4b",
      title: t("BookCards.HSK4b.Title"),
      image: "/newhskbooks/new-hsk-4b.avif",
      fallbackImage: "/newhskbooks/new-hsk-4b.jpg",
      alt: t("BookCards.HSK4b.Alt"),
      downloadLinks: [
        {
          name: t("BookCards.HSK4b.Textbook"),
          url: "https://cdn.baulchino.com/new-hsk-books/hsk-course-4b.pdf",
        },
        {
          name: t("BookCards.HSK4b.Audio"),
          url: "/new-hsk-audios-2026#hsk-4b",
        },
        {
          name: t("BookCards.WatchBonusVideos"),
          url: "/new-hsk-videos-2026#hsk-4b",
        },
        {
          name: t("BookCards.HSK4b.DownloadTextbookAudio"),
          url: "https://cdn.baulchino.com/new-hsk-books-audios/HSK-4b-textbook-audio-files.zip",
        },
      ],
    },
  ];

  return (
    <>
      <Hero title={t("HeroTitle")}>
        <span className="block">{t("HeroMessage1")}</span>
        <span className="block mt-4">{t("HeroMessage2")}</span>
      </Hero>
      <section>
        <h2 className="text-2xl text-ink font-medium my-5">
          {t("BookCards.Title")}
        </h2>
        <ul className="flex flex-col gap-4">
          {books.map((book) => (
            <li key={book.title} id={book.id}>
              <BookCard
                title={book.title}
                image={book.image}
                fallbackImage={book.fallbackImage}
                alt={book.alt}
                downloadLinks={book.downloadLinks}
              />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
