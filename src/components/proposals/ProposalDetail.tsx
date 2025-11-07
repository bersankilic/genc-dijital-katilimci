import { useState } from 'react'
import { Proposal } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { formatDate, getStatusColor, getStatusLabel, getProposalStatus } from '@/lib/helpers'
import { ThumbsUp, ThumbsDown, ArrowLeft, Calendar, ChartBar } from '@phosphor-icons/react'
import { useVotes, useComments } from '@/hooks/use-proposals'
import { useAuth } from '@/hooks/use-auth'
import { CommentThread } from './CommentThread'
import { toast } from 'sonner'

interface ProposalDetailProps {
  proposal: Proposal
  onBack: () => void
}

export function ProposalDetail({ proposal, onBack }: ProposalDetailProps) {
  const { user } = useAuth()
  const { userHasVoted, getUserVote, castVote, getVoteResults } = useVotes()
  const { comments, addComment } = useComments(proposal.id)
  
  const [commentContent, setCommentContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const status = getProposalStatus(proposal)
  const hasVoted = user ? userHasVoted(user.id, proposal.id) : false
  const userVote = user ? getUserVote(user.id, proposal.id) : undefined
  const voteResults = getVoteResults(proposal.id)
  const yesPercentage = voteResults.total > 0 ? (voteResults.yes / voteResults.total) * 100 : 0
  const noPercentage = voteResults.total > 0 ? (voteResults.no / voteResults.total) * 100 : 0

  const canVote = user && status === 'active' && !hasVoted

  const handleVote = (voteValue: 'yes' | 'no') => {
    if (!user) {
      toast.error('Oy vermek için giriş yapmalısınız')
      return
    }

    if (status !== 'active') {
      toast.error('Bu önerge için oylama dönemi sona erdi')
      return
    }

    const success = castVote(user.id, proposal.id, voteValue)
    
    if (success) {
      toast.success('Oyunuz kaydedildi!')
    } else {
      toast.error('Bu önerge için zaten oy kullandınız')
    }
  }

  const handleCommentSubmit = async () => {
    if (!user) {
      toast.error('Yorum yapmak için giriş yapmalısınız')
      return
    }

    if (!commentContent.trim()) {
      toast.error('Lütfen bir yorum yazın')
      return
    }

    setIsSubmitting(true)
    addComment(user.id, proposal.id, commentContent)
    setCommentContent('')
    setIsSubmitting(false)
    toast.success('Yorumunuz paylaşıldı')
  }

  const topLevelComments = comments.filter(c => !c.parentId)

  return (
    <div className="flex flex-col gap-6">
      <Button
        variant="ghost"
        className="w-fit gap-2"
        onClick={onBack}
      >
        <ArrowLeft size={20} />
        Geri Dön
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div className="flex flex-col gap-2 flex-1">
              <CardTitle className="text-3xl font-bold leading-tight">{proposal.title}</CardTitle>
              <CardDescription className="text-base">{proposal.summary}</CardDescription>
            </div>
            <Badge className={`${getStatusColor(status)} text-white shrink-0`}>
              {getStatusLabel(status)}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar size={18} weight="bold" />
            <span>
              Oylama: {formatDate(proposal.votingStartDate)} - {formatDate(proposal.votingEndDate)}
            </span>
          </div>

          {proposal.imageUrl && (
            <img 
              src={proposal.imageUrl} 
              alt={proposal.title}
              className="w-full h-auto rounded-lg"
            />
          )}

          <div className="prose prose-sm max-w-none">
            <p className="whitespace-pre-wrap leading-relaxed">{proposal.description}</p>
          </div>

          <Separator />

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <ChartBar size={20} weight="bold" />
              <h3 className="text-xl font-semibold">Oylama Sonuçları</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">{voteResults.yes}</div>
                    <div className="text-sm text-muted-foreground mt-1">Evet</div>
                    <div className="text-lg font-semibold mt-1">{yesPercentage.toFixed(1)}%</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-600">{voteResults.no}</div>
                    <div className="text-sm text-muted-foreground mt-1">Hayır</div>
                    <div className="text-lg font-semibold mt-1">{noPercentage.toFixed(1)}%</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">{voteResults.total}</div>
                    <div className="text-sm text-muted-foreground mt-1">Toplam Oy</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {voteResults.total > 0 && (
              <div className="flex items-center gap-3">
                <Progress value={yesPercentage} className="flex-1 h-3" />
              </div>
            )}
          </div>

          <Separator />

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-semibold">Oyunuz</h3>
            
            {hasVoted ? (
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Bu önerge için <span className="font-semibold text-foreground">
                    {userVote?.vote === 'yes' ? 'Evet' : 'Hayır'}
                  </span> oyu verdiniz.
                </p>
              </div>
            ) : status === 'completed' ? (
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Bu önerge için oylama süresi sona erdi.
                </p>
              </div>
            ) : status === 'upcoming' ? (
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Bu önerge için oylama henüz başlamadı.
                </p>
              </div>
            ) : !user ? (
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Oy vermek için giriş yapmalısınız.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  size="lg"
                  className="h-16 text-lg gap-3 bg-green-600 hover:bg-green-700"
                  onClick={() => handleVote('yes')}
                  disabled={!canVote}
                >
                  <ThumbsUp size={24} weight="bold" />
                  Evet
                </Button>
                <Button
                  size="lg"
                  className="h-16 text-lg gap-3 bg-red-600 hover:bg-red-700"
                  onClick={() => handleVote('no')}
                  disabled={!canVote}
                >
                  <ThumbsDown size={24} weight="bold" />
                  Hayır
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">
            Yorumlar ({topLevelComments.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          {user ? (
            <div className="flex flex-col gap-3">
              <Label htmlFor="new-comment">Yorum Yaz</Label>
              <Textarea
                id="new-comment"
                placeholder="Görüşlerinizi paylaşın..."
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                className="min-h-[100px]"
              />
              <Button
                onClick={handleCommentSubmit}
                disabled={!commentContent.trim() || isSubmitting}
                className="w-fit"
              >
                {isSubmitting ? 'Gönderiliyor...' : 'Yorum Yap'}
              </Button>
            </div>
          ) : (
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">
                Yorum yapmak için giriş yapmalısınız.
              </p>
            </div>
          )}

          {topLevelComments.length > 0 ? (
            <div className="flex flex-col gap-6">
              <Separator />
              {topLevelComments.map(comment => (
                <CommentThread key={comment.id} comment={comment} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              Henüz yorum yapılmamış. İlk yorumu siz yapın!
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
