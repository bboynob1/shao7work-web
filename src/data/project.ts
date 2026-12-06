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
		{
    title: '2D 像素风 RPG 学习记录',
	title_en: 'Godot',
	description: 'Godot 2D RPG 学习记录	。',
    date: '2026-12-06',
    detail: '/detail/Godot2DRpg_01/',
    cover: ['cover/godot_icon.png'],
    tags: ['Godot', '2D', 'RPG'],
	},
];
