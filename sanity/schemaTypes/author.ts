import { icons } from 'lucide-react';
import { defineField, defineType } from 'sanity';

export const author = defineType({
	name: 'author',
	title: 'Author',
	type: 'document',
	icon: icons.User,
	fields: [
		defineField({
			name: 'id',
			type: 'number',
		}),
		defineField({
			name: 'name',
			type: 'string',
		}),
		defineField({
			name: 'username',
			type: 'string',
		}),
		defineField({
			name: 'email',
			type: 'string',
		}),
		defineField({
			name: 'image',
			type: 'url',
		}),
		defineField({
			name: 'bio',
			type: 'text',
		}),
		defineField({
			name: 'role',
			title: 'Role',
			type: 'string',
			options: {
				list: [
					{ title: 'Admin', value: 'admin' },
					{ title: 'Author', value: 'author' },
				],
				layout: 'radio',
			},
			initialValue: 'author',
		}),
		defineField({
			name: 'banned',
			title: 'Banned',
			type: 'boolean',
			initialValue: false,
		}),
    ],
    preview: {
        select: {
            title: 'name',
        }
    }
});
