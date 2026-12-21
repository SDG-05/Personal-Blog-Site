import { Link } from 'react-router-dom';
import type { PostItem } from '../lib/types';
import { Thumbnail } from './Thumbnail';

interface PostRowProps {
  post: PostItem;
}

export function PostRow({ post }: PostRowProps) {
  return (
    <li className="row post">
      <span className="mono meta">
        <time dateTime={post.date}>{post.date}</time>
      </span>
      <Link className="post-link" to={`/writing/${post.slug}`}>
        <h3>{post.title}</h3>
        <p>{post.summary}</p>
        <span className="mono post-info">
          <span className="post-cat">{post.category}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readingMinutes} min read</span>
          {post.placeholder && (
            <>
              <span aria-hidden="true">·</span>
              <span>placeholder</span>
            </>
          )}
        </span>
      </Link>
      <Thumbnail src={post.thumbnail} alt={`${post.title} cover`} />
    </li>
  );
}
