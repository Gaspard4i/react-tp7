import { Link } from 'react-router';
import type { Video } from './types';

interface Props {
	video: Video;
}

const VideoThumbnail = ({
	video: { id, title, description, thumbnail }, // nested destructuring !
}: Props) => (
	<Link to={`/videos/${id}`}>
		<img src={`https://unsplash.uidlt.fr/${thumbnail}/600x340`} />
		<section className="infos">
			<h4>{title}</h4>
			<p>{description}</p>
		</section>
	</Link>
);

export default VideoThumbnail;
