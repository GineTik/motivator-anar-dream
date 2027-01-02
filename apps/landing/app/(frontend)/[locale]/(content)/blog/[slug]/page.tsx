import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleArch, ArticleList, findArticle, findArticles } from "@/features/articles";
import { findBlogPage } from "@/shared/lib/find-blog-page";
import { localizeHref, type Locale } from "@/shared/lib/i18n/locales";
import { pageMetadata } from "@/shared/lib/seo/page-metadata";
import { SITE_URL } from "@/shared/lib/site-url";
import { buttonVariants } from "@/shared/ui/button";
import { JsonLd } from "@/shared/ui/json-ld";
import { SmartLink } from "@/shared/ui/smart-link";

const TEXTS = {
	en: {
		blog: "Blog",
		lesson: "The same theme in the book “Truth”",
		lessonText: "A free part on OmneThea, with no sign-up.",
		timer: "Open the timer",
		care: "This article does not replace a doctor or a psychotherapist. If it gets harder, take a break and talk to someone close or to a specialist.",
		more: "Read next",
	},
	ru: {
		blog: "Блог",
		lesson: "Та же тема в книге «Истина»",
		lessonText: "Бесплатная часть на OmneThea, без регистрации.",
		timer: "Открыть таймер",
		care: "Статья не заменяет врача и психотерапевта. Если становится тяжелее, сделай перерыв и поговори с близким человеком или со специалистом.",
		more: "Читать дальше",
	},
};

interface ArticlePageProps {
	params: Promise<{ locale: Locale; slug: string }>;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
	const { locale, slug } = await params;
	const article = await findArticle(slug, locale);
	if (!article) return {};

	return pageMetadata({
		title: `${article.title} | Anar Dreams`,
		description: article.description,
		path: `/blog/${slug}`,
		locale,
		image: `/og/day-${article.day}.jpg`,
		type: "article",
	});
}

export default async function ArticlePage({ params }: ArticlePageProps) {
	const { locale, slug } = await params;
	const article = await findArticle(slug, locale);
	if (!article) notFound();

	const texts = TEXTS[locale];
	const { lessons } = await findBlogPage(locale);
	const lesson = lessons[article.day - 1];
	const otherArticles = (await findArticles(locale)).filter(({ id }) => id !== article.id);

	return (
		<div className="relative overflow-clip px-4 sm:px-5 pt-28 sm:pt-[150px] pb-16 sm:pb-24 text-lg leading-[30px] lg:text-xl lg:leading-[34px]">
			<JsonLd
				data={{
					"@type": "BlogPosting",
					headline: article.title,
					description: article.description,
					inLanguage: locale,
					datePublished: article.createdAt,
					dateModified: article.updatedAt,
					image: `${SITE_URL}/og/day-${article.day}.jpg`,
					url: SITE_URL + localizeHref(`/blog/${slug}`, locale),
					publisher: { "@type": "Organization", name: "Anar Dreams", url: SITE_URL },
				}}
			/>
			<div
				aria-hidden
				className="absolute inset-x-0 top-0 h-[820px] bg-[url(/sky.avif)] bg-cover bg-[position:50%_30%] [mask-image:linear-gradient(#000_60%,transparent)]"
			/>
			<div className="relative max-w-[1200px] mx-auto">
				<article>
					<header className="grid md:grid-cols-[1fr_auto] gap-9 md:gap-12 items-center">
						<div>
							<SmartLink
								href="/blog"
								className="text-lg font-medium text-brand-purple underline underline-offset-[5px] decoration-1"
							>
								{texts.blog}
							</SmartLink>
							<h1 className="mt-3 mb-5 text-[42px] leading-[46px] sm:text-[56px] sm:leading-[60px] lg:text-[68px] lg:leading-[72px] font-medium tracking-[-0.03em] text-balance">
								{article.title}
							</h1>
							<p className="m-0 max-w-[620px] text-pretty">{article.description}</p>
						</div>
						<ArticleArch
							day={article.day}
							className="w-[200px] h-[260px] lg:w-[300px] lg:h-[380px] rounded-t-[100px] lg:rounded-t-[150px] rounded-b-[20px] max-md:hidden"
						/>
					</header>

					<div className="max-w-[680px] mx-auto mt-12 lg:mt-20">
						{article.sections.map(({ id, heading, text }) => (
							<section key={id} className="mb-9 lg:mb-12">
								{heading && (
									<h2 className="mt-0 mb-3 text-[28px] leading-[34px] lg:text-4xl lg:leading-[42px] font-medium tracking-[-0.025em] text-balance">
										{heading}
									</h2>
								)}
								{text.split(/\n\s*\n/).map((paragraph) => (
									<p key={paragraph} className="mt-0 mb-4 last:mb-0 text-pretty">
										{paragraph}
									</p>
								))}
							</section>
						))}
					</div>
				</article>

				<aside className="max-w-[680px] mx-auto rounded-[28px] bg-[#f5f2ff] px-6 py-7 lg:px-10 lg:py-9">
					<h2 className="m-0 text-2xl leading-8 lg:text-[28px] lg:leading-9 font-medium tracking-[-0.025em]">
						{texts.lesson}: {lesson.title}
					</h2>
					<p className="mt-2 mb-5">{texts.lessonText}</p>
					<div className="flex flex-wrap items-center gap-x-7 gap-y-4">
						<SmartLink
							href={lesson.url}
							className={buttonVariants({ className: "text-lg" })}
						>
							{lesson.buttonText}
						</SmartLink>
						<SmartLink
							href="/timer"
							className="font-medium text-inherit underline underline-offset-[5px] decoration-1"
						>
							{texts.timer}
						</SmartLink>
					</div>
					<p className="mt-6 mb-0 text-base leading-6 text-brand-primary-alpha">{texts.care}</p>
				</aside>

				<div className="mt-[72px] lg:mt-[120px]">
					<ArticleList heading={texts.more} articles={otherArticles} />
				</div>
			</div>
		</div>
	);
}
