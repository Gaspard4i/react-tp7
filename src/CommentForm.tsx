import { type ChangeEvent, type FormEvent, useState } from 'react';
import type { NewComment } from './types';

interface Props {
	onSubmit: (newComment: NewComment) => Promise<void>;
	isLoading: boolean;
}

export default function CommentForm({ onSubmit, isLoading }: Props) {
	// gestion de la valeur saisie
	const [content, setContent] = useState('');
	function handleInputChange(event: ChangeEvent<HTMLTextAreaElement>) {
		event.preventDefault();
		const inputValue = event.target.value;
		// grâce au système de composant contrôlé,
		// on peut modifier la valeur saisie par l'utilisateur en live :
		const sanitizedValue = inputValue.replace(/angular/i, 'React');
		setContent(sanitizedValue);
	}

	// gestion du submit
	function handleSubmit(event: FormEvent) {
		event.preventDefault();
		const newComment = { content }; // raccourci pour { content: content }
		onSubmit(newComment).then(() => setContent(''));
	}

	return (
		<form className="commentForm" onSubmit={handleSubmit}>
			<textarea
				value={content}
				onChange={handleInputChange}
				name="content"
				rows={2}
				disabled={isLoading}
				placeholder="Ajouter un commentaire public"
			/>
			<button
				type="submit"
				className={isLoading ? 'is-loading' : ''}
				disabled={isLoading || content.length <= 2}
			>
				Envoyer
			</button>
		</form>
	);
}
