/**
 * Who We Are page — /who-we-are
 *
 * Consolidates content from two original pages:
 *   - /about-us/  (page-about-us.html, WordPress ID 930)
 *   - /who-we-are/  (page-who-we-are.html, WordPress ID 933)
 * A 301 redirect from /about-us/ → /who-we-are is already live in next.config.ts.
 *
 * Content sourced from verified discovery documentation:
 *   - docs/research/full-website-discovery-report.md (pages 2–3)
 *   - docs/research/content-verification-and-sitemap.md (pages 2–3)
 *   - docs/content/page-about-us.html
 *   - docs/content/page-who-we-are.html
 *
 * Content decisions applied per Phase 6B scope verification:
 *   - Registration certificate number OMITTED: two conflicting numbers appear
 *     on the original site (SRD/KK/121731/2019 vs DSD/43/245/02/82873).
 *     Requires client confirmation before either is displayed here.
 *   - "Sixth year" statement NOT carried over: would be inaccurate in 2026.
 *     The founding date is used instead.
 *   - The community hero and identified founder and board portraits use
 *     photographs verified against the original Who We Are page.
 *
 * Architecture v1.2 — Sections 2, 5.1, 7, 11.1, 13 (Phase 6).
 * Visual Design Direction v2.0 — Sections 1–4.
 */
import type { Metadata } from 'next';
import Image from 'next/image';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { SectionJumpNav } from '@/components/layout/SectionJumpNav';
import { Heading, Text } from '@/components/ui/Typography';
import { AdvisoryBoardCarousel } from '@/components/sections/AdvisoryBoardCarousel';

export const metadata: Metadata = {
  title: 'Who We Are',
  description:
    'SeedPower Foundation is a non-profit Community Based Organization founded in 2018, transforming lives through community empowerment.',
  alternates: {
    canonical: '/who-we-are',
  },
  openGraph: {
    title: 'Who We Are | SeedPower Foundation',
    description:
      'Meet the co-founders and advisory board of SeedPower Foundation, whose primary work is education for vulnerable children and children with special needs.',
    url: '/who-we-are',
    type: 'website',
  },
};

/* ── Data ──────────────────────────────────────────────────────────── */

/** Core values. */
const coreValues = [
  {
    id: 'christ-centered-faith',
    name: 'Christ-Centered Faith',
    description:
      "We love Jesus, grow in faith and follow God's Word in all that we do.",
  },
  {
    id: 'character-and-integrity',
    name: 'Character and Integrity',
    description:
      'We are honest, kind, respectful and responsible, choosing to do what is right at all times.',
  },
  {
    id: 'academic-excellence',
    name: 'Academic Excellence',
    description:
      'We love learning, think creatively, give our best and develop our God-given abilities.',
  },
  {
    id: 'servant-leadership',
    name: 'Servant Leadership',
    description:
      'We lead with love and humility, help others and make our world a better place.',
  },
  {
    id: 'stewardship',
    name: 'Stewardship',
    description:
      "We value and care for our time, talents, resources and God's creation.",
  },
] as const;

/**
 * Co-founders.
 * Source: page-who-we-are.html and docs/research/full-website-discovery-report.md (page 3).
 * Portraits were identified on the original SeedPower Who We Are page.
 */
const founders = [
  {
    id: 'beldon',
    name: 'Beldon Okeyo',
    role: 'Co-Executive Director, Co-Founder',
    imageSrc: '/images/programmes/beldon-okeyo-portrait.jpg',
    imageAlt: 'Portrait of Beldon Okeyo, Co-Executive Director and Co-Founder.',
  },
  {
    id: 'peter',
    name: 'Peter Opinya',
    role: 'Co-Executive Director, Co-Founder',
    imageSrc: '/images/programmes/peter-opinya-portrait.jpg',
    imageAlt: 'Portrait of Peter Opinya, Co-Executive Director and Co-Founder.',
  },
] as const;

/**
 * Advisory board members.
 * Source: page-who-we-are.html and docs/research/full-website-discovery-report.md (page 3).
 * Portraits were identified on the original SeedPower Who We Are page.
 */
const boardMembers = [
  {
    id: 'beldon',
    name: 'Beldon Okeyo',
    role: 'Board Member',
    imageSrc: '/images/programmes/beldon-okeyo-portrait.jpg',
    imageAlt: 'Portrait of Beldon Okeyo, Board Member.',
  },
  {
    id: 'peter',
    name: 'Peter Opinya',
    role: 'Board Member',
    imageSrc: '/images/programmes/peter-opinya-portrait.jpg',
    imageAlt: 'Portrait of Peter Opinya, Board Member.',
  },
  {
    id: 'jean-winfrey',
    name: 'Jean Karsten Winfrey',
    role: 'Board Member',
    imageSrc: '/images/programmes/jean-karsten-winfrey-portrait.jpg',
    imageAlt: 'Portrait of Jean Karsten Winfrey, Board Member.',
  },
  {
    id: 'jim-grinnell',
    name: 'Jim Grinnell',
    role: 'Board Member',
    imageSrc: '/images/programmes/jim-grinnell-portrait.jpg',
    imageAlt: 'Portrait of Jim Grinnell, Board Member.',
  },
  {
    id: 'laura-grinnell',
    name: 'Laura Grinnell',
    role: 'Board Member',
    imageSrc: '/images/programmes/laura-grinnell-portrait.jpg',
    imageAlt: 'Portrait of Laura Grinnell, Board Member.',
  },
  {
    id: 'linda-steed',
    name: 'Linda Steed',
    role: 'Board Member',
    imageSrc: '/images/programmes/linda-steed-portrait.jpg',
    imageAlt: 'Portrait of Linda Steed, Board Member.',
  },
  {
    id: 'keith-winfrey',
    name: 'Keith Winfrey',
    role: 'Board Member',
    imageSrc: '/images/programmes/keith-winfrey-portrait.jpg',
    imageAlt: 'Portrait of Keith Winfrey, Board Member.',
  },
] as const;

/* ── Portrait placeholder ──────────────────────────────────────────── */

/**
 * Accessible photo slot with a placeholder fallback when no verified image exists.
 */
function PhotoPlaceholder({
  label,
  className,
  imageSrc,
  imageAlt,
  imageSizes = '100vw',
  imagePosition = 'center',
  position = 'center',
  imageLoading = 'lazy',
}: {
  label: string;
  className: string;
  imageSrc?: string;
  imageAlt?: string;
  imageSizes?: string;
  imagePosition?: 'center' | 'top';
  position?: 'center' | 'bottom-right';
  imageLoading?: 'eager' | 'lazy';
}) {
  return (
    <div
      className={`group flex items-center justify-center overflow-hidden rounded-[var(--radius-md)] bg-[radial-gradient(ellipse_at_72%_24%,rgba(255,255,255,0.78),transparent_38%),linear-gradient(145deg,var(--color-bg-warm),var(--color-bg-soft))] ${className}`}
      {...(!imageSrc ? { role: 'img', 'aria-label': label } : {})}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={imageAlt ?? label}
          fill
          sizes={imageSizes}
          quality={85}
          loading={imageLoading}
          className={`object-cover transition-transform duration-[var(--transition-slow)] [@media(hover:hover)]:group-hover:scale-[1.035] motion-reduce:transition-none ${imagePosition === 'top' ? 'object-top' : 'object-center'}`}
        />
      ) : (
        <span
          className={`flex flex-col items-center gap-3 px-5 text-center text-[var(--color-text-secondary)] ${
            position === 'bottom-right' ? 'absolute bottom-5 right-5 scale-90' : ''
          }`}
        >
          <svg
            className="h-10 w-10 text-[var(--color-brand)]/70"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <circle cx="12" cy="12" r="3" />
            <path d="M7 5l1-2h8l1 2" />
          </svg>
          <span className="text-xs font-semibold uppercase tracking-[0.12em]">
            Photography placeholder
          </span>
        </span>
      )}
    </div>
  );
}

/* ── Page ──────────────────────────────────────────────────────────── */

export default function WhoWeArePage() {
  return (
    <div className="who-we-are-page">
      <Section
        background="dark"
        aria-labelledby="who-we-are-heading"
        className="relative isolate flex min-h-[440px] items-center overflow-hidden py-12 tablet:min-h-[500px] tablet:py-16 desktop:min-h-[560px] desktop:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#211f20]/75 via-[#211f20]/65 via-65% to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(0deg,rgba(33,31,32,0.3),transparent_58%)]"
        />
        <PhotoPlaceholder
          label="SeedPower community activities photography placeholder"
          imageSrc="/images/programmes/school-community-gathering.jpg"
          imageAlt="SeedPower community members gather outside a school building."
          imageLoading="eager"
          className="absolute inset-0 z-0 h-full w-full rounded-none bg-cover bg-center"
          position="bottom-right"
        />
        <Container>
          <div className="relative z-20 max-w-[620px]">
            <Heading
              variant="hero"
              id="who-we-are-heading"
              className="mb-4 text-white"
            >
              Who We Are
            </Heading>
            <Text
              variant="body-lg"
              className="max-w-[560px] text-white/90"
            >
              Education for vulnerable children, especially children with
              special needs, is central to our work with young people and
              communities.
            </Text>
          </div>
        </Container>
      </Section>

      <Section background="white" aria-labelledby="our-story-heading">
        <Container variant="narrow">
          <div className="space-y-5">
            <Heading
              variant="h2"
              id="our-story-heading"
              className="text-[var(--color-text-primary)]"
            >
              Our Story
            </Heading>
            <Text variant="body-lg" className="text-[var(--color-text-secondary)]">
              SeedPower Foundation is a non-profit Community Based Organization
              committed to transforming lives through community empowerment.
            </Text>
            <Text variant="body-lg" className="text-[var(--color-text-secondary)]">
              Founded in 2018, we exist to uplift and empower vulnerable
              children, youth, and women in our communities.
            </Text>
            <Text variant="body-lg" className="text-[var(--color-text-secondary)]">
              We believe every person is created with purpose. Our work is to
              plant seeds of hope, opportunity, and knowledge — and nurture them
              until lives are changed.
            </Text>
            <p className="border-l-4 border-[var(--color-brand)] bg-[var(--color-brand-surface)] px-5 py-4 font-[var(--font-heading)] text-xl font-semibold leading-relaxed text-[var(--color-brand)] tablet:text-2xl">
              Planting Seeds of Hope, Nurturing Potential, Transforming Lives.
            </p>
          </div>
        </Container>
      </Section>

      <Section background="warm" aria-labelledby="statement-of-faith-heading">
        <Container variant="narrow">
          <div className="space-y-5">
            <Heading
              variant="h2"
              id="statement-of-faith-heading"
              className="text-[var(--color-text-primary)]"
            >
              Statement of Faith
            </Heading>
            <Text variant="body-lg" className="text-[var(--color-text-secondary)]">
              Rooted in our faith in Jesus Christ, we believe that God calls us
              to plant seeds of hope, knowledge, love and opportunity in the
              lives of those we serve. Through education, compassionate service
              and community empowerment, we faithfully nurture these seeds,
              trusting God to bring growth, transformation and lasting change.
            </Text>
            <Text variant="body-lg" className="font-semibold text-[var(--color-text-primary)]">
              We believe that our responsibility is to plant and nurture, but it
              is God who gives the growth.
            </Text>
            <figure className="m-0 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-6 tablet:p-8">
              <blockquote className="m-0 font-[var(--font-heading)] text-lg leading-relaxed text-[var(--color-brand)] tablet:text-xl">
                “I planted the seed, Apollos watered it, but God has been making
                it grow. So neither the one who plants nor the one who waters is
                anything, but only God, who makes things grow.”
              </blockquote>
              <figcaption className="mt-4 font-[var(--font-body)] text-sm font-semibold text-[var(--color-text-secondary)]">
                — 1 Corinthians 3:6–7 (NIV)
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section
        background="white"
        aria-labelledby="founders-heading"
        className="py-12 tablet:py-16 desktop:py-20"
      >
        <Container>
          <SectionJumpNav
            items={[
              { id: 'founders-heading', label: 'Founders' },
              { id: 'mission-heading', label: 'Mission & Vision' },
              { id: 'values-heading', label: 'Values' },
              { id: 'board-heading', label: 'Advisory Board' },
            ]}
          />
          <div className="grid items-center gap-8 desktop:grid-cols-[0.82fr_1.18fr] desktop:gap-12 wide:gap-16">
            <div className="mb-2 desktop:mb-0">
              <p className="mb-2 font-[var(--font-body)] text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-brand)]">
                Our beginnings
              </p>
              <Heading
                variant="h2"
                id="founders-heading"
                className="text-[var(--color-text-primary)]"
              >
                Our Founders
              </Heading>
              <div className="mt-5 max-w-[850px] space-y-4">
                <Text
                  variant="body-lg"
                  className="leading-relaxed text-[var(--color-text-secondary)]"
                >
                  Beldon Okeyo and Peter Opinya, co-founders of SeedPower
                  Foundation, bring over 14 years of experience in serving and
                  empowering vulnerable communities.
                </Text>
                <Text
                  variant="body-lg"
                  className="leading-relaxed text-[var(--color-text-secondary)]"
                >
                  Inspired by their shared childhood experiences, extensive
                  community engagement, professional training and exposure to
                  educational institutions across Africa and the United States,
                  they developed a shared vision of restoring hope and creating
                  meaningful opportunities for vulnerable children and
                  communities.
                </Text>
                <Text
                  variant="body-lg"
                  className="leading-relaxed text-[var(--color-text-secondary)]"
                >
                  Driven by their faith in God and passion for giving back to
                  society, they established SeedPower Foundation in September
                  2018, with official registration following in 2019.
                </Text>
                <Text
                  variant="body-lg"
                  className="leading-relaxed text-[var(--color-text-secondary)]"
                >
                  Their vision is to empower individuals and communities to
                  realise their God-given potential, overcome barriers and
                  become agents of positive and lasting transformation within
                  their own communities.
                </Text>
              </div>
            </div>

            <div className="grid gap-5 tablet:grid-cols-2 tablet:gap-6 desktop:gap-5">
              {founders.map((founder) => (
                <article
                  key={founder.id}
                  className="group min-w-0 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-3 shadow-[0_8px_24px_rgba(33,31,32,0.06)] transition-[transform,box-shadow] duration-[var(--transition-std)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[0_16px_40px_rgba(33,31,32,0.12)] motion-reduce:transition-none"
                >
                  <PhotoPlaceholder
                    label={founder.imageAlt}
                    className="relative aspect-[4/5] w-full rounded-xl"
                    imageSrc={founder.imageSrc}
                    imageAlt={founder.imageAlt}
                    imageSizes="(max-width: 767px) 100vw, 50vw"
                    imagePosition="top"
                  />
                  <div className="px-2 pb-2 pt-4">
                    <Heading
                      variant="h3"
                      className="mb-2 text-[var(--color-brand)]"
                    >
                      {founder.name}
                    </Heading>
                    <Text
                      variant="body-sm"
                      className="font-semibold text-[var(--color-text-secondary)]"
                    >
                      {founder.role}
                    </Text>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section
        background="warm"
        aria-label="Our mission, vision and aim"
        className="py-12 tablet:py-16 desktop:py-20"
      >
        <Container>
          <div className="grid gap-x-12 gap-y-8 desktop:grid-cols-2 desktop:gap-y-10">
            <article className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-6 shadow-[0_8px_24px_rgba(33,31,32,0.05)] transition-[transform,box-shadow,border-color] duration-[var(--transition-std)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[var(--color-brand)] [@media(hover:hover)]:hover:shadow-[0_16px_40px_rgba(33,31,32,0.1)] motion-reduce:transition-none tablet:p-8 desktop:p-10">
              <Heading
                variant="h2"
                id="mission-heading"
                className="mb-4 text-[var(--color-brand)]"
              >
                Our Mission
              </Heading>
              <Text
                variant="body-lg"
                className="text-[var(--color-text-secondary)]"
              >
                Education for vulnerable children and children with special
                needs is central to our work. We empower vulnerable
                communities through education, resources and skills for future
                self-reliance and poverty eradication.
              </Text>
            </article>
            <article className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-6 shadow-[0_8px_24px_rgba(33,31,32,0.05)] transition-[transform,box-shadow,border-color] duration-[var(--transition-std)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[var(--color-brand)] [@media(hover:hover)]:hover:shadow-[0_16px_40px_rgba(33,31,32,0.1)] motion-reduce:transition-none tablet:p-8 desktop:p-10">
              <Heading
                variant="h2"
                id="vision-heading"
                className="mb-4 text-[var(--color-brand)]"
              >
                Our Vision
              </Heading>
              <Text
                variant="body-lg"
                className="text-[var(--color-text-secondary)]"
              >
                A society where vulnerable children and their families are
                empowered and have equitable access to sustainable livelihoods
                to eradicate poverty.
              </Text>
            </article>
          </div>
          <div className="mt-10 overflow-hidden rounded-3xl border border-[var(--color-border)] shadow-[0_20px_55px_rgba(33,31,32,0.1)] desktop:mt-12">
            <div className="grid desktop:grid-cols-[0.72fr_1.28fr]">
              <div className="bg-brand p-6 text-white tablet:p-8 desktop:p-10">
                <p className="mb-3 font-[var(--font-body)] text-xs font-bold uppercase tracking-[0.16em] text-white/75">
                  Our strategy
                </p>
                <Heading
                  variant="h3"
                  id="aim-heading"
                  className="mb-3 text-white"
                >
                  Our Aim
                </Heading>
                <Text variant="body" className="text-white/90">
                  Empower vulnerable communities to become change agents,
                  initiate solutions and take part in activities that affect
                  their communities and beyond. Help children and young people
                  realise their potential, while sharing the love and glory of
                  God.
                </Text>
              </div>
              <div className="bg-[var(--color-bg-page)] p-6 tablet:p-8 desktop:p-10">
                <Heading
                  variant="h3"
                  className="mb-3 text-[var(--color-brand)]"
                >
                  Our Overall Objective
                </Heading>
                <Text variant="body" className="mb-5 text-[var(--color-text-secondary)]">
                  To improve the quality of life of vulnerable children through
                  environmentally sound interventions and programs, with a
                  specific focus on providing basic essential services.
                </Text>
                <Text
                  as="p"
                  variant="label-sm"
                  className="mb-3 text-[var(--color-brand)]"
                >
                  We do this by
                </Text>
                <ul className="m-0 grid list-none gap-x-4 gap-y-3 p-0 tablet:grid-cols-2 desktop:gap-x-6">
                  {[
                    'Education access for vulnerable children, those with special needs and those at risk.',
                    'Reducing malnutrition among students in food programs at learning centers.',
                    'Clean water, sanitation and hygiene education in schools and the community.',
                    'Youth programmes that build skills for self-reliance and help eradicate poverty.',
                  ].map((objective) => (
                    <li
                      key={objective}
                      className="group flex items-start gap-3 rounded-xl bg-[var(--color-bg-soft)] p-4 transition-[background-color,transform] duration-[var(--transition-std)] [@media(hover:hover)]:hover:translate-x-1 [@media(hover:hover)]:hover:bg-[var(--color-brand-surface)] motion-reduce:transition-none"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand)]"
                      />
                      <Text
                        variant="body-sm"
                        className="text-[var(--color-text-secondary)]"
                      >
                        {objective}
                      </Text>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section
        background="soft"
        aria-labelledby="values-heading"
        className="py-12 tablet:py-16 desktop:py-20"
      >
        <Container>
          <div className="mb-8 max-w-[680px] tablet:mb-10">
            <p className="mb-2 font-[var(--font-body)] text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-brand)]">
              What guides us
            </p>
            <Heading
              variant="h2"
              id="values-heading"
              className="text-[var(--color-text-primary)]"
            >
              Our Values
            </Heading>
          </div>
          <ul
            className="m-0 grid list-none grid-cols-1 gap-4 p-0 tablet:grid-cols-2 desktop:grid-cols-3"
            aria-label="Core values"
          >
            {coreValues.map((value) => (
              <li
                key={value.id}
                className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-5 shadow-[0_8px_24px_rgba(33,31,32,0.04)] transition-[transform,box-shadow,border-color] duration-[var(--transition-std)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[var(--color-brand)] [@media(hover:hover)]:hover:shadow-[0_16px_40px_rgba(33,31,32,0.1)] motion-reduce:transition-none tablet:p-6"
              >
                <span
                  aria-hidden="true"
                  className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-brand-surface)] text-[var(--color-brand)] transition-[background-color,color,transform] duration-[var(--transition-std)] [@media(hover:hover)]:group-hover:scale-105 [@media(hover:hover)]:group-hover:bg-[var(--color-brand)] [@media(hover:hover)]:group-hover:text-white motion-reduce:transition-none"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="h-5 w-5"
                  >
                    <path d="m12 2.75 2.35 6.9 6.9 2.35-6.9 2.35-2.35 6.9-2.35-6.9-6.9-2.35 6.9-2.35L12 2.75Z" />
                  </svg>
                </span>
                <Heading
                  variant="h3"
                  className="mb-2 text-[var(--color-text-primary)]"
                >
                  {value.name}
                </Heading>
                <Text variant="body-sm" className="text-[var(--color-text-secondary)]">
                  {value.description}
                </Text>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section
        background="white"
        aria-labelledby="board-heading"
        className="py-12 tablet:py-16 desktop:py-20"
      >
        <Container>
          <div className="mb-8 grid gap-5 tablet:mb-10 desktop:grid-cols-[0.82fr_1.18fr] desktop:items-end desktop:gap-12">
            <div>
              <p className="mb-2 font-[var(--font-body)] text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-brand)]">
                Organisation
              </p>
              <Heading
                variant="h2"
                id="board-heading"
                className="text-[var(--color-text-primary)]"
              >
                Advisory Board
              </Heading>
            </div>
            <Text
              variant="body"
              className="max-w-[850px] text-[var(--color-text-secondary)]"
            >
              The Board promotes, supports and enhances SeedPower&apos;s vision
              and mission, seeking opportunities to grow and sustain its work.
              Its committed members come from different walks of life and bring
              their skills and talents; they serve without pay to make the best
              use of funds, while the Advisory Board brings additional
              knowledge, skills and abilities.
            </Text>
          </div>

          <AdvisoryBoardCarousel>
            {boardMembers.map((member) => (
              <article
                key={member.id}
                className="group min-w-0 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-page)] shadow-[0_8px_24px_rgba(33,31,32,0.06)] transition-[transform,box-shadow] duration-[var(--transition-std)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[0_16px_40px_rgba(33,31,32,0.12)] motion-reduce:transition-none"
              >
                <PhotoPlaceholder
                  label={member.imageAlt}
                  className="relative aspect-[4/5] w-full rounded-none"
                  imageSrc={member.imageSrc}
                  imageAlt={member.imageAlt}
                  imageSizes="(max-width: 767px) 84vw, (max-width: 1279px) 32vw, 23vw"
                />
                <div className="p-4 tablet:p-5">
                  <Heading
                    variant="h3"
                    className="mb-1 text-[var(--color-text-primary)]"
                  >
                    {member.name}
                  </Heading>
                  <Text
                    variant="body-sm"
                    className="text-[var(--color-text-secondary)]"
                  >
                    {member.role}
                  </Text>
                </div>
              </article>
            ))}
          </AdvisoryBoardCarousel>
        </Container>
      </Section>

      <Section
        background="brand"
        aria-labelledby="who-we-are-cta-heading"
        className="py-12 tablet:py-14 desktop:py-16"
      >
        <Container>
          <div className="flex flex-col items-start gap-6 tablet:flex-row tablet:items-center tablet:justify-between tablet:gap-10">
            <div className="max-w-[680px]">
              <Heading
                variant="h2"
                id="who-we-are-cta-heading"
                className="mb-3 text-white"
              >
                Support SeedPower&apos;s work
              </Heading>
              <Text variant="body-lg" className="text-white/90">
                Support education for vulnerable children and children with
                special needs, alongside the programmes that serve their
                communities.
              </Text>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink
                href="/give/donate"
                variant="ghost"
                className="!border-white !text-white hover:!bg-white/10 focus-visible:!outline-white"
              >
                Donate
              </ButtonLink>
              <ButtonLink
                href="/contact"
                variant="ghost"
                className="!border-white !text-white hover:!bg-white/10 focus-visible:!outline-white"
              >
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
