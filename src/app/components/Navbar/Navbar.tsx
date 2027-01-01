'use client';
import * as React from 'react';
import { NavbarListItem } from './NavbarListItem';
import { NavbarContent } from './NavbarContent';
import { NavbarTrigger } from './NavbarTrigger';
import { NavbarItem } from './NavbarItem';
import { NavbarList } from './NavbarList';
import { NavbarRoot } from './NavbarRoot';
import { NavbarIndicator } from './NavbarIndicator';
import { NavbarViewport } from './NavbarViewport';
import { NavbarLink } from './NavbarLink';
import { NavbarMobile } from './NavbarMobile';
import { NavContent, NavItem } from './types';
import { useTranslations } from 'next-intl';
import { usePathname } from '@/src/i18n/navigation';
import Image from 'next/image';
import { LanguageSwitcher } from '../LanguageSwitcher';
import { KoFiButton } from '../KoFiButton';
import { SearchProvider, SearchTrigger } from '../Search';

function createNavItemWithContent(
  trigger: string,
  content: NavContent[],
): NavItem {
  return {
    type: 'trigger',
    trigger,
    content,
  };
}

function createNavContent(
  href: string,
  title: string,
  description: string,
): NavContent {
  return {
    href,
    title,
    description,
  };
}

export function Navbar() {
  const t = useTranslations('Navbar');
  const pathname = usePathname();

  const isCurrent = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const NavbarItems: NavItem[] = [
    // the new course comes first: it is what the site is about now
    createNavItemWithContent(t('NewHsk'), [
      createNavContent(
        '/new-hsk-books-2026',
        t('NewHskBooks2026'),
        t('Descriptions.NewHskBooks2026'),
      ),
      createNavContent(
        '/new-hsk-audios-2026',
        t('NewHskAudios2026'),
        t('Descriptions.NewHskAudios2026'),
      ),
      createNavContent(
        '/new-hsk-videos-2026',
        t('NewHskVideos2026'),
        t('Descriptions.NewHskVideos2026'),
      ),
      createNavContent(
        '/new-hsk-mock-test-2026',
        t('NewHskMockTest2026'),
        t('Descriptions.NewHskMockTest2026'),
      ),
    ]),
    createNavItemWithContent(t('Tools'), [
      createNavContent('/tones', t('Tones'), t('Descriptions.Tones')),
      createNavContent('/canales', t('Channels'), t('Descriptions.Channels')),
      createNavContent(
        '/mazos-anki',
        t('AnkiDecks'),
        t('Descriptions.AnkiDecks'),
      ),
      createNavContent('/hanzi', t('Hanzi'), t('Descriptions.Hanzi')),
      createNavContent(
        '/plantillas',
        t('Templates'),
        t('Descriptions.Templates'),
      ),
      createNavContent(
        '/plantillas/generador',
        t('TemplateGenerator'),
        t('Descriptions.TemplateGenerator'),
      ),
    ]),
    createNavItemWithContent(t('Hsk'), [
      createNavContent(
        '/libros-hsk',
        t('HskBooks'),
        t('Descriptions.HskBooks'),
      ),
      createNavContent(
        '/hsk-audios',
        t('HskAudios'),
        t('Descriptions.HskAudios'),
      ),
      createNavContent(
        '/hsk-mock-test',
        t('HskMockTest'),
        t('Descriptions.HskMockTest'),
      ),
    ]),
    createNavItemWithContent(t('About'), [
      createNavContent('/about', t('About'), t('Descriptions.About')),
      createNavContent('/roadmap', t('Roadmap'), t('Descriptions.Roadmap')),
      createNavContent('/support', t('Support'), t('Descriptions.Support')),
    ]),
  ];

  return (
    <SearchProvider>
      <NavbarRoot>
        <NavbarList>
          <NavbarItem>
            <NavbarLink href='/' current={isCurrent('/')}>
              <picture className='w-5'>
                <Image
                  src='/logo.svg'
                  alt={t('LogoAlt')}
                  width={512}
                  height={512}
                  loading='eager'
                  unoptimized
                />
              </picture>
            </NavbarLink>
          </NavbarItem>
          {NavbarItems.map((item, index) => (
            <NavbarItem key={`navitem-${index}`}>
              {item.type === 'trigger' && (
                <>
                  <NavbarTrigger
                    active={item.content.some((link) => isCurrent(link.href))}
                  >
                    {item.trigger}
                  </NavbarTrigger>
                  <NavbarContent>
                    {item.content.map((listItem, index) => (
                      <NavbarListItem
                        key={`navlistitem-${index}`}
                        href={listItem.href}
                        title={listItem.title}
                        current={isCurrent(listItem.href)}
                      >
                        {listItem.description}
                      </NavbarListItem>
                    ))}
                  </NavbarContent>
                </>
              )}
            </NavbarItem>
          ))}
          <NavbarItem>
            <SearchTrigger variant='desktop' />
          </NavbarItem>
          <NavbarItem>
            <div className='flex h-full items-center'>
              <LanguageSwitcher />
            </div>
          </NavbarItem>
          <NavbarItem>
            <KoFiButton />
          </NavbarItem>
          <NavbarIndicator />
        </NavbarList>
          <NavbarMobile items={NavbarItems} isCurrent={isCurrent} />
          <NavbarViewport />
      </NavbarRoot>
    </SearchProvider>
  );
}
