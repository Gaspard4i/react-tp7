import { useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import type { Video } from './types';

export default function VideoForm() {
	const titleInput = useRef<HTMLInputElement>(null),
		descriptionInput = useRef<HTMLTextAreaElement>(null),
		thumbnailInput = useRef<HTMLInputElement>(null);

	const [isLoading, setIsLoading] = useState(false);
	const navigate = useNavigate();
	function handleSubmit(event: FormEvent) {
		event.preventDefault();
		setIsLoading(true);
		const body = JSON.stringify({
			title: titleInput.current?.value,
			description: descriptionInput.current?.value,
			thumbnail: thumbnailInput.current?.value,
		});
		fetch(`http://localhost:8080/api/videos`, { method: 'POST', body })
			.then(response => response.json())
			.then(({ id }: Video) => navigate(`/videos/${id}`));
	}

	return (
		<form className="videoForm" onSubmit={handleSubmit}>
			<label htmlFor="title">Titre</label>
			<input required type="text" id="title" ref={titleInput} />
			<label htmlFor="description">Description</label>
			<textarea
				required
				id="description"
				cols={30}
				rows={10}
				ref={descriptionInput}
			></textarea>
			<label htmlFor="thumbnail">
				Vignette
				<small>
					&nbsp;id de l'image sur &nbsp;
					<a href="https://unsplash.com" target="_blank">
						https://unsplash.com
					</a>
				</small>
			</label>
			<input required type="text" id="thumbnail" ref={thumbnailInput} />
			<button type="submit" disabled={isLoading}>
				{!isLoading ? 'Envoyer' : 'Envoi en cours...'}
			</button>
		</form>
	);
}
