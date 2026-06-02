import { useEffect, useState } from 'react';
import CommentForm from './CommentForm';
import CommentRenderer from './CommentRenderer';
import type { Comment, NewComment, Video } from './types';

interface Props {
	video: Video;
}
export default function CommentList({ video: { id } }: Props) {
	const [comments, setComments] = useState<Comment[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	function fetchComments() {
		setIsLoading(true);
		return fetch(`http://localhost:8080/api/videos/${id}/comments`)
			.then(response => response.json())
			.then(setComments)
			.then(() => setIsLoading(false));
	}

	useEffect(() => {
		fetchComments();
	}, [id]);

	function handleSubmit(newComment: NewComment) {
		setIsLoading(true);
		// on return le fetch pour que CommentForm puisse détecter la fin de l'envoi
		// et vider le formulaire
		return fetch(`http://localhost:8080/api/videos/${id}/comments`, {
			method: 'POST',
			body: JSON.stringify(newComment),
		}).then(fetchComments); // après l'ajout, on met à jour la liste
		// (c'est fetchComments qui repassera isLoading à false
	}

	return (
		<aside className="commentList">
			{comments.length > 0 && <h2>{comments.length} commentaires</h2>}
			<CommentForm onSubmit={handleSubmit} isLoading={isLoading} />
			{isLoading ? (
				<div className="is-loading"></div>
			) : (
				comments.map(comment => (
					<CommentRenderer key={comment.id} comment={comment} />
				))
			)}
		</aside>
	);
}
