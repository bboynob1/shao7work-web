export interface ProjectItem {
	id?: number;
	title: string;
	title_en?: string;
	description?: string;
	date?: string;
	detail?: string;
	url?: string;
	tags?: string[];
	cover?: string[];
	videos?: {
		type: 'bilibili';
		src: string;
		title?: string;
	}[];
}

export const projectItems: ProjectItem[] = [
	{
		title: '项目模板',
		title_en: 'Project Template',
		description: '这里填写项目简介。',
		date: '2026-07-18',
		detail: '/detail/template/',
		url: '',
		cover: ['cover/cover-todo.jpg'],
		tags: ['TEMPLATE'],
	},
];
