import { useEffect, useState } from 'react';
import type { Video } from './types';
import VideoThumbnail from './VideoThumbnail';

export default function VideoList() {
	const [videos, setVideos] = useState<Video[]>([]);

	// après le premier render simulation d'un chargement AJAX
	useEffect(() => {
		fetch('http://localhost:8080/api/videos')
			.then(response => response.json())
			.then(setVideos);
	}, []); // le tableau de dépendances vide permet que l'effect ne se lance qu'après le premier render !

	const classNames = `videoList ${videos?.length ? '' : 'is-loading'}`;
	return (
		<div className="container">
			<header>
				<h1>Recommandations</h1>
			</header>
			<div className={classNames}>
				{videos.map(video => (
					<VideoThumbnail video={video} key={video.id} />
				))}
			</div>
		</div>
	);
}
