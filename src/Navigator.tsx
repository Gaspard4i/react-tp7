import { Routes, Route } from 'react-router';
import VideoList from './VideoList';
import VideoDetail from './VideoDetail';
import VideoForm from './VideoForm';

export default function Navigator() {
	return (
		<Routes>
			<Route path="/" element={<VideoList />} />
			<Route path="/videos/:id" element={<VideoDetail />} />
			<Route path="/videos/new" element={<VideoForm />} />
		</Routes>
	);
}
