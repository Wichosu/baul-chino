import React from "react";
import { Metadata } from "next";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/src/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Hero } from "@/src/app/components/Hero";
import { Card } from "@/src/app/components/Card";
import { Button } from "@/src/app/components/Button";
import Audio from "@/src/app/components/Audio/Audio";
import { LevelRail } from "@/src/app/components/LevelRail";
import { NewHskMockTestLevels } from "@/src/app/constants/new-hsk-mock-test-2026/new-hsk-mock-test-2026";

const downloadName = (filename: string) => filename.replace(/\.mp3$/, "");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "NewHskMockTest2026.Metadata",
  });

  return {
    title: t("Title"),
    description: t("Description"),
    alternates: {
      canonical: "/new-hsk-mock-test-2026",
      languages: {
        es: "/es/new-hsk-mock-test-2026",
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

  const t = await getTranslations("NewHskMockTest2026");

  return (
    <>
      <Hero title={t("HeroTitle")}>
        <span className="block">{t("HeroMessage1")}</span>
        <span className="block mt-4">{t("HeroMessage2")}</span>
      </Hero>

      <LevelRail
        label={t("JumpToLevel")}
        items={NewHskMockTestLevels.map((level) => ({
          name: level.name,
          href: `#${level.id}`,
        }))}
      />

      <div className="flex flex-col gap-6">
        {NewHskMockTestLevels.map((level) => (
          <section
            key={level.id}
            id={level.id}
            aria-labelledby={`${level.id}-title`}
          >
            <Card as="div" padding="3" margin="none">
              <h2
                id={`${level.id}-title`}
                className="text-3xl font-medium text-ink mb-4"
              >
                {level.name}
              </h2>

              <div className="flex flex-col gap-6">
                {level.mockTest && (
                  <section aria-labelledby={`${level.id}-mock-title`}>
                    <h3
                      id={`${level.id}-mock-title`}
                      className="text-2xl font-medium text-ink mb-3"
                    >
                      {t("MockTests")}
                    </h3>
                    <Button
                      type="yellow"
                      as="link"
                      href={level.mockTest.paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      margin="none"
                      className="whitespace-normal text-left"
                      aria-label={`${level.name} · ${t("MockPaperBoth")}`}
                    >
                      {t("MockPaperBoth")}
                    </Button>

                    <div className="flex flex-col gap-3 mt-4">
                      {level.mockTest.tests.map((test) => {
                        const testLabel = t("Test", {
                          number: test.number,
                        });
                        const caption = `${level.name} · ${t(
                          "MockTestAudio",
                          { number: test.number },
                        )}`;
                        const linkContext = `${level.name} · ${testLabel}`;

                        return (
                          <div
                            key={test.number}
                            className="rounded-md border border-line p-4"
                          >
                            <h4 className="text-xl font-medium text-ink mb-3">
                              {testLabel}
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              <Button
                                type="warning"
                                as="link"
                                href={test.answers.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                margin="none"
                                className="whitespace-normal text-left"
                                aria-label={`${linkContext} · ${t(
                                  "AnswerKey",
                                )}`}
                              >
                                {t("AnswerKey")}
                              </Button>
                              <Button
                                type="warning"
                                as="link"
                                href={test.listeningScript.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                margin="none"
                                className="whitespace-normal text-left"
                                aria-label={`${linkContext} · ${t(
                                  "ListeningScript",
                                )}`}
                              >
                                {t("ListeningScript")}
                              </Button>
                            </div>
                            {test.audio ? (
                              <Audio
                                caption={caption}
                                audioUrl={test.audio.url}
                                downloadFilename={downloadName(
                                  test.audio.filename,
                                )}
                                downloadLabel={t("DownloadAudio", {
                                  caption,
                                })}
                              />
                            ) : (
                              <p className="mt-3 text-base text-ink-3">
                                {t("AudioUnavailable")}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                <section aria-labelledby={`${level.id}-sample-title`}>
                  <h3
                    id={`${level.id}-sample-title`}
                    className="text-2xl font-medium text-ink mb-3"
                  >
                    {t("SampleTest")}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="yellow"
                      as="link"
                      href={level.sampleTest.paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      margin="none"
                      className="whitespace-normal text-left"
                      aria-label={`${level.name} · ${t("SampleTest")} · ${t(
                        "SamplePaper",
                      )}`}
                    >
                      {t("SamplePaper")}
                    </Button>
                    <Button
                      type="warning"
                      as="link"
                      href={level.sampleTest.answers.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      margin="none"
                      className="whitespace-normal text-left"
                      aria-label={`${level.name} · ${t("SampleTest")} · ${t(
                        "AnswerKey",
                      )}`}
                    >
                      {t("AnswerKey")}
                    </Button>
                  </div>
                  <Audio
                    caption={`${level.name} · ${t("SampleListeningAudio")}`}
                    audioUrl={level.sampleTest.audio.url}
                    downloadFilename={downloadName(
                      level.sampleTest.audio.filename,
                    )}
                    downloadLabel={t("DownloadAudio", {
                      caption: `${level.name} · ${t(
                        "SampleListeningAudio",
                      )}`,
                    })}
                  />
                </section>

                {level.speaking && (
                  <section aria-labelledby={`${level.id}-speaking-title`}>
                    <h3
                      id={`${level.id}-speaking-title`}
                      className="text-2xl font-medium text-ink mb-3"
                    >
                      {t("SpeakingTest")}
                    </h3>
                    {level.speaking.paper ? (
                      <Button
                        type="yellow"
                        as="link"
                        href={level.speaking.paper.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        margin="none"
                        className="whitespace-normal text-left"
                        aria-label={`${level.name} · ${t(
                          "SpeakingTest",
                        )} · ${t("SpeakingPaper")}`}
                      >
                        {t("SpeakingPaper")}
                      </Button>
                    ) : (
                      <p className="text-lg text-ink-2">
                        {t("SpeakingIncluded")}
                      </p>
                    )}
                    <Audio
                      caption={`${level.name} · ${t("SpeakingAudio")}`}
                      audioUrl={level.speaking.audio.url}
                      downloadFilename={downloadName(
                        level.speaking.audio.filename,
                      )}
                      downloadLabel={t("DownloadAudio", {
                        caption: `${level.name} · ${t("SpeakingAudio")}`,
                      })}
                    />
                  </section>
                )}
              </div>
            </Card>
          </section>
        ))}
      </div>
    </>
  );
}
