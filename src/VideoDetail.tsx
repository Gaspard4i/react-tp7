import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import CommentList from './CommentList';
import type { Video } from './types';
import VideoPlayer from './VideoPlayer';

export default function VideoDetail() {
	// gestion des infos de la vidéo
	const [video, setVideo] = useState<Video | null>(null);
	const params = useParams();
	const id = params.id ? parseInt(params.id) : null;
	useEffect(() => {
		fetchDetail();
	}, [id]);

	// appels AJAX
	function fetchDetail() {
		fetch(`http://localhost:8080/api/videos/${id}`)
			.then(response => response.json())
			.then(setVideo);
	}
	// gestion des likes/dislike
	function handleLikeClick() {
		fetch(`http://localhost:8080/api/videos/${id}/likes`, {
			method: 'POST',
		}).then(fetchDetail);
	}
	function handleDislikeClick() {
		fetch(`http://localhost:8080/api/videos/${id}/dislikes`, {
			method: 'POST',
		}).then(fetchDetail);
	}

	// premier render sans vidéo
	if (!video || id != video.id) {
		return <div className="videoDetail is-loading"></div>;
	}
	// render suivants avec une vidéo renseignée dans le state
	const { title, description, file, likes, dislikes } = video;
	return (
		<div className="videoDetail">
			<Link className="backButton" to="/">
				&lt; Retour
			</Link>
			<VideoPlayer file={file} />
			<header>
				<h1>{title}</h1>
				<div className="likesContainer">
					<button className="like" onClick={handleLikeClick}>
						{likes}
					</button>
					<button className="dislike" onClick={handleDislikeClick}>
						{dislikes}
					</button>
				</div>
			</header>
			{description && <p>{description}</p>}
			<CommentList video={video} />
		</div>
	);
}
