import { articles } from '#lib/_data/_articles.ts';
import { articlesComponents } from '#lib/_data/_articles_components.ts';
import { articlesTags } from '#lib/_data/_articles_tags.ts';
import { captionedImages } from '#lib/_data/_captioned_images.ts';
import { events } from '#lib/_data/_eventos.ts';
import { formatArticle } from '#lib/_data/_helpers.ts';
import { tags } from '#lib/_data/_tags.ts';
import { uploadFile } from '#lib/_data/_upload_file.ts';
import { ufm } from '#lib/_data/_upload_file_morph.ts';
import { marked } from 'marked';

export function load() {
	return {
		articles: [...articles]
			.sort((a, b) =>
				a.published_at > b.published_at ? -1 : a.published_at < b.published_at ? 1 : 0
			)
			.slice(0, 3)
			.map((article) => {
				const _media = captionedImages.find(
					(img) =>
						img.id ===
						articlesComponents.find((item) => item.Article_id === article.id)?.component_id
				);
				const media = {
					..._media,
					image: uploadFile.find(
						(file) => file.id === ufm.find((u) => u.related_id === _media?.id)?.upload_file_id
					)
				};
				const tags_ = articlesTags
					.filter((at) => at.article_id === article.id)
					.map((at) => tags.find((tag) => tag.id === at.tag_id));
				return formatArticle({ ...article, media, tags: tags_ });
			}),
		events: events.slice(0, 3).map((e) => {
			return { ...e, description: marked.parse(e.description, { async: false }) };
		})
	};
}
