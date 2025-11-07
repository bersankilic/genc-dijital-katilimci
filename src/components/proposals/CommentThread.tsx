import { useState } from 'react'
import { Comment, User } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { formatDateTime, getUserDisplayName } from '@/lib/helpers'
import { ThumbsUp, ThumbsDown, ArrowBendDownRight } from '@phosphor-icons/react'
import { useComments } from '@/hooks/use-proposals'
import { useAuth } from '@/hooks/use-auth'
import { useKV } from '@github/spark/hooks'

interface CommentItemProps {
  comment: Comment
  level?: number
}

export function CommentThread({ comment, level = 0 }: CommentItemProps) {
  const { user } = useAuth()
  const [users] = useKV<User[]>('users', [])
  const { getReplies, addComment, userHasReacted, getUserReaction, reactToComment, getReactionCounts } = useComments(comment.proposalId)
  
  const [showReplyForm, setShowReplyForm] = useState(false)
  const [replyContent, setReplyContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const commentAuthor = users?.find(u => u.id === comment.userId)
  const replies = getReplies(comment.id)
  const reactionCounts = getReactionCounts(comment.id)
  const userReaction = user ? getUserReaction(user.id, comment.id) : undefined

  const handleReply = async () => {
    if (!user || !replyContent.trim()) return

    setIsSubmitting(true)
    addComment(user.id, comment.proposalId, replyContent, comment.id)
    setReplyContent('')
    setShowReplyForm(false)
    setIsSubmitting(false)
  }

  const handleReact = (type: 'like' | 'dislike') => {
    if (!user) return
    reactToComment(user.id, comment.id, type)
  }

  const maxNestLevel = 3

  return (
    <div className={`flex flex-col gap-3 ${level > 0 ? 'ml-6 md:ml-10 pl-4 border-l-2 border-border' : ''}`}>
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="font-semibold text-sm">
              {commentAuthor ? getUserDisplayName(commentAuthor) : 'Anonim'}
            </span>
            <span className="text-xs text-muted-foreground">
              {formatDateTime(comment.createdAt)}
            </span>
          </div>
        </div>

        <p className="text-sm leading-relaxed">{comment.content}</p>

        <div className="flex items-center gap-3 mt-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 gap-1.5 px-2"
            onClick={() => handleReact('like')}
            disabled={!!userReaction}
          >
            <ThumbsUp 
              size={16} 
              weight={userReaction?.type === 'like' ? 'fill' : 'regular'}
              className={userReaction?.type === 'like' ? 'text-accent' : ''}
            />
            <span className="text-xs">{reactionCounts.likes}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="h-8 gap-1.5 px-2"
            onClick={() => handleReact('dislike')}
            disabled={!!userReaction}
          >
            <ThumbsDown 
              size={16} 
              weight={userReaction?.type === 'dislike' ? 'fill' : 'regular'}
              className={userReaction?.type === 'dislike' ? 'text-accent' : ''}
            />
            <span className="text-xs">{reactionCounts.dislikes}</span>
          </Button>

          {user && level < maxNestLevel && (
            <Button
              variant="ghost"
              size="sm"
              className="h-8 gap-1.5 px-2"
              onClick={() => setShowReplyForm(!showReplyForm)}
            >
              <ArrowBendDownRight size={16} />
              <span className="text-xs">Yanıtla</span>
            </Button>
          )}
        </div>

        {showReplyForm && (
          <div className="flex flex-col gap-2 mt-2">
            <Textarea
              id={`reply-${comment.id}`}
              placeholder="Yanıtınızı yazın..."
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              className="min-h-[80px]"
            />
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={handleReply}
                disabled={!replyContent.trim() || isSubmitting}
              >
                {isSubmitting ? 'Gönderiliyor...' : 'Yanıtla'}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setShowReplyForm(false)
                  setReplyContent('')
                }}
              >
                İptal
              </Button>
            </div>
          </div>
        )}
      </div>

      {replies.length > 0 && (
        <div className="flex flex-col gap-3">
          {replies.map(reply => (
            <CommentThread key={reply.id} comment={reply} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  )
}
