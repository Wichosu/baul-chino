import TemplateSection from './TemplateSection';
import { useTranslations } from 'next-intl';

export type TemplateObject = {
  textAlt: string;
  img: string;
  imgFallback: string;
  pdfUrl: string;
};

const TEMPLATE_SIZES = ['12mm', '16mm', '20mm'] as const;

export default function Templates() {
  const t = useTranslations('Templates.Templates');

  const buildTemplates = (variant: string): TemplateObject[] =>
    TEMPLATE_SIZES.map((size) => {
      const name = `template${variant}${size}`;

      return {
        textAlt: `${t('Download')} ${size}`,
        img: `/templates/${name}.avif`,
        imgFallback: `/templates/${name}.jpg`,
        pdfUrl: `/templates/${name}.pdf`,
      };
    });

  const TemplatesData = buildTemplates('');
  const TemplatesTypeAData = buildTemplates('A');

  return (
    <section>
      <TemplateSection data={TemplatesData}>{t('Section1')}</TemplateSection>
      <TemplateSection data={TemplatesTypeAData}>
        {t('Section2')}
      </TemplateSection>
    </section>
  );
}
