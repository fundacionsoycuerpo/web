import { captionedImages } from '#lib/_data/_captioned_images.ts';
import { members } from '#lib/_data/_members.ts';
import { membersComponents } from '#lib/_data/_members_components.ts';
import { uploadFile } from '#lib/_data/_upload_file.ts';
import { ufm } from '#lib/_data/_upload_file_morph.ts';
import { marked } from 'marked';

export async function load() {
	return {
		members: members.map((member) => {
			const _avatar = captionedImages.find(
				(img) =>
					img.id === membersComponents.find((item) => item.Member_id === member.id)?.component_id
			);
			const avatar = {
				..._avatar,
				image: uploadFile.find(
					(file) => file.id === ufm.find((u) => u.related_id === _avatar?.id)?.upload_file_id
				)
			};
			return { ...member, bio: marked.parse(member.bio, { async: false }), avatar };
		})
	};
}
