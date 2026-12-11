// app/api/startups/[slug]/comments/[commentId]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { getAdminSession } from '@/lib/admin-auth';
import { writeClient } from '@/sanity/lib/write-client';
import { client } from '@/sanity/lib/client';

export async function DELETE(
	request: NextRequest,
	{ params }: { params: Promise<{ slug: string; commentId: string }> },
) {
	try {
		const session = await auth();

		if (!session?.id) {
			return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
		}

		const { slug, commentId } = await params;

		// Get the comment to verify ownership
		const comment = await client.fetch(
			`*[_type == "comment" && _id == $commentId][0]{
				_id,
				user->{ _id },
                startup->{ _id, author->{ _id } }
			}`,
			{ commentId },
		);

		if (!comment) {
			return NextResponse.json({ error: 'Comment not found' }, { status: 404 });
		}

		// Allow deletion if the requester is the comment owner, startup author, or an admin
		const isCommentOwner = comment.user?._id === session.id;
		const isStartupAuthor = comment.startup?.author?._id === session.id;
		const { isAdmin } = await getAdminSession();
		if (!isCommentOwner && !isStartupAuthor && !isAdmin) {
			return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
		}

		// Delete the comment
		await writeClient.delete(commentId);

		return NextResponse.json({ success: true });
	} catch (error) {
		console.error('Delete comment error:', error);
		return NextResponse.json(
			{ error: 'Failed to delete comment' },
			{ status: 500 },
		);
	}
}
