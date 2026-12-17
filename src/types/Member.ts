export interface MemberAvatar {
	caption: string;
	image: {
		url: string;
		width?: number;
		height?: number;
	};
}

export interface Member {
	id: number;
	name: string;
	role: string;
	email: string;
	bio: string;
	avatar: MemberAvatar;
}
