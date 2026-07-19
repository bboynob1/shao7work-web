export const siteConfig = {
	siteName: import.meta.env.PUBLIC_SITE_NAME,
	siteUrl: import.meta.env.PUBLIC_SITE_URL,
};

interface NavItem {
	label: string;
	href: string;
	target?: string;
}

interface Nav {
	avatar?: string;
	items?: NavItem[];
}

export const nav: Nav = {
	avatar: '/assets/author.png',
	items: [
		{ label: '首页', href: '/', target: '_self' },
		{ label: '项目', href: '/project', target: '_self' },
		{ label: '关于', href: '/about', target: '_self' },
		{ label: '博客', href: '/blog', target: '_self' },
	],
};

export const footerText = `© ${new Date().getFullYear()} SQ. All Rights Reserved.`;

interface SeoTdk {
	title?: string;
	description?: string;
	keywords?: string;
}

export const homeTdk: SeoTdk = {
	title: 'SQ.work - 个人空间',
	description: 'SQ 的个人作品、项目记录和技术笔记。',
	keywords: 'SQ,个人网站,作品集,博客',
};

export const blogTdk: SeoTdk = {
	title: 'SQ 的博客',
	description: '记录学习、开发和创作过程中的想法。',
	keywords: 'SQ,博客,技术笔记',
};

export const aboutTdk: SeoTdk = {
	title: '关于 SQ',
	description: 'SQ 的个人介绍。',
	keywords: 'SQ,个人介绍',
};

export const projectTdk: SeoTdk = {
	title: 'SQ 的项目',
	description: 'SQ 的部分项目展示。',
	keywords: 'SQ,项目,作品集',
};

export const notFoundTdk: SeoTdk = {
	title: '404 Not Found',
	description: '页面不存在。',
	keywords: '404',
};

export const socialLinks = [
	{
		name: 'GitHub',
		url: 'https://github.com/bboynob1',
		icon: `<svg t="1730125604816" class="icon ic-github ic-social" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="12741" width="256" height="256"><path d="M511.957333 21.333333C241.024 21.333333 21.333333 240.981333 21.333333 512c0 216.832 140.544 400.725333 335.573334 465.664 24.490667 4.394667 32.256-10.069333 32.256-23.082667 0-11.690667 0.256-44.245333 0-85.205333-136.448 29.610667-164.736-64.64-164.736-64.64-22.314667-56.704-54.4-71.765333-54.4-71.765333-44.586667-30.464 3.285333-29.824 3.285333-29.824 49.194667 3.413333 75.178667 50.517333 75.178667 50.517333 43.776 75.008 114.816 53.333333 142.762666 40.789333 4.522667-31.658667 17.152-53.376 31.189334-65.536-108.970667-12.458667-223.488-54.485333-223.488-242.602666 0-53.546667 19.114667-97.322667 50.517333-131.669334-5.034667-12.330667-21.930667-62.293333 4.778667-129.834666 0 0 41.258667-13.184 134.912 50.346666a469.802667 469.802667 0 0 1 122.88-16.554666c41.642667 0.213333 83.626667 5.632 122.88 16.554666 93.653333-63.488 134.784-50.346667 134.784-50.346666 26.752 67.541333 9.898667 117.504 4.864 129.834666 31.402667 34.346667 50.474667 78.122667 50.474666 131.669334 0 188.586667-114.730667 230.016-224.042666 242.090666 17.578667 15.232 33.578667 44.672 33.578666 90.453334v135.850666c0 13.141333 7.936 27.605333 32.853334 22.869334C862.250667 912.597333 1002.666667 728.746667 1002.666667 512 1002.666667 240.981333 783.018667 21.333333 511.957333 21.333333z" p-id="12742"></path></svg>`,
	},
];

interface PageTag {
	index: string;
	about: string;
	blog: string;
	project: string;
}

export const pageTag: PageTag = {
	index: 'PORTFOLIO',
	about: 'ABOUT',
	blog: 'BLOG',
	project: 'PROJECT',
};

interface PageDescription {
	index?: string;
	project?: string;
	blog?: string;
	about?: string;
}

export const pageDescription: PageDescription = {
	index: 'SQ - Deploy test 2026-07-20',
	project: '这里会展示我的项目、Demo 和作品。',
	about: '个人介绍、技术方向、联系方式和网站说明。',
	blog: '记录学习笔记、项目复盘和一些想法。',
};

export interface FilterItem {
	content: string;
	dataGroup: string;
}

export const filterItems: FilterItem[] = [
	{ content: '推荐', dataGroup: 'recommend' },
	{ content: '项目', dataGroup: 'project' },
	{ content: '笔记', dataGroup: 'note' },
	{ content: '游戏', dataGroup: 'game' },
];
