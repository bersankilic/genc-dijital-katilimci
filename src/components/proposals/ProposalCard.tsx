import { Proposal } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate, getStatusColor, getStatusLabel, getProposalStatus } from '@/lib/helpers'
import { Calendar, ChartBar } from '@phosphor-icons/react'
import { useVotes } from '@/hooks/use-proposals'
import { Progress } from '@/components/ui/progress'

interface ProposalCardProps {
  proposal: Proposal
  onClick: () => void
}

export function ProposalCard({ proposal, onClick }: ProposalCardProps) {
  const { getVoteResults } = useVotes()
  const voteResults = getVoteResults(proposal.id)
  const status = getProposalStatus(proposal)
  const yesPercentage = voteResults.total > 0 ? (voteResults.yes / voteResults.total) * 100 : 0

  return (
    <Card 
      className="cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1"
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-xl font-semibold leading-tight">{proposal.title}</CardTitle>
          <Badge className={`${getStatusColor(status)} text-white shrink-0`}>
            {getStatusLabel(status)}
          </Badge>
        </div>
        <CardDescription className="text-base mt-2">
          {proposal.summary}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar size={16} weight="bold" />
          <span>
            {formatDate(proposal.votingStartDate)} - {formatDate(proposal.votingEndDate)}
          </span>
        </div>

        {voteResults.total > 0 && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <ChartBar size={16} weight="bold" />
                <span className="font-medium">Oy Durumu</span>
              </div>
              <span className="text-muted-foreground">{voteResults.total} oy</span>
            </div>
            <div className="flex items-center gap-3">
              <Progress value={yesPercentage} className="flex-1" />
              <span className="text-sm font-medium min-w-[60px] text-right">
                {yesPercentage.toFixed(0)}% Evet
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
