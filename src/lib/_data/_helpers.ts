import { marked } from 'marked';
import * as dateFns from 'date-fns';
import { es } from 'date-fns/locale';

interface FormattableArticle {
	content?: string;
	published_at?: string;
}

export const formatArticle = <T extends FormattableArticle>(article: T): T => {
	if (article.content) {
		article.content = marked.parse(article.content, { async: false });
	}
	if (article.published_at) {
		article.published_at = dateFns.format(
			dateFns.parseISO(article.published_at),
			"dd 'de' MMMM 'de' yyyy",
			{
				locale: es
			}
		);
	}
	return article;
};
