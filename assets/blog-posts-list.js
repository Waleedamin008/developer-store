import PaginatedList from '@theme/paginated-list';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

/**
 * A custom element that renders a paginated blog posts list
 */
export default class BlogPostsList extends PaginatedList {}
;
