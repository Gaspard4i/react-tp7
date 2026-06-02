export interface Video {
	id: number;
	title: string;
	description: string;
	file: string;
	thumbnail: string;
	likes: number;
	dislikes: number;
}
// interface utilisée pour le formulaire d'ajout de commentaire
export interface NewComment {
	content: string;
}
// héritage d'interface avec `extends`
export interface Comment extends NewComment {
	id: number;
	created_at: string;
}
