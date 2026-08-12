export const CODE_BLOCK_SCROLL_CONTAINER_CLASS = 'code-block-scroll-container';
export const CODE_BLOCK_WRAPPER_CLASS = 'code-block-wrapper';
export const CODE_BLOCK_HEADER_CLASS = 'code-block-header';
export const CODE_BLOCK_ACTIONS_CLASS = 'code-block-actions';
export const CODE_LANGUAGE_CLASS = 'code-language';
export const COPY_CODE_BTN_CLASS = 'copy-code-btn';
export const DOWNLOAD_CODE_BTN_CLASS = 'download-code-btn';
export const PREVIEW_CODE_BTN_CLASS = 'preview-code-btn';
export const RELATIVE_CLASS = 'relative';

export const COPY_CODE_BTN_TITLE = 'Copy code';
export const DOWNLOAD_CODE_BTN_TITLE = 'Download file';
export const PREVIEW_CODE_BTN_TITLE = 'Preview code';

export const CODE_BLOCK_CODE_DATA_ATTR = 'data-code-id';
export const CODE_BLOCK_META_DATA_ATTR = 'data-meta';
export const CODE_BLOCK_FILE_NAME_DATA_ATTR = 'data-filename';

/** filter file name from MD code block, like ```python title="script.py" */
export const CODE_BLOCK_FILE_NAME_REGEX = /(?:^|\s)(?:[a-zA-Z0-9_-]+=)?["'`]?([^"'`\s]+\.[a-zA-Z][a-zA-Z0-9]{0,6})["'`]?(?:\s|$)/i;

/** filter file name from just above MD code block, like here is **script.py**: ```python... */
export const CODE_BLOCK_FILE_NAME_BOUNDARY_REGEX = /`([^`]+)`|"([^"]+)"|'([^']+)'|\(([^)]+)\)|\*\*([^*]+)\*\*/g;

export const CODE_BLOCK_TYPE_TO_EXTENSION_MAP: Record<string, string> = {
	python: '.py', py: '.py',
	javascript: '.js', js: '.js',
	typescript: '.ts', ts: '.ts',
	bash: '.sh', sh: '.sh', shell: '.sh',
	'c++': '.cpp', cpp: '.cpp',
	yaml: '.yml', yml: '.yml',
	markdown: '.md', text: '.txt', plaintext: '.txt'
};
