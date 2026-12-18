export interface Gallery {
	slug: string;
	head_title: string;
	content_title: string;
	content_date: string;
	content_location: string;
	imgsAlt: string;
}

export interface GalleryImage {
	src: string;
	width: number;
	height: number;
}
