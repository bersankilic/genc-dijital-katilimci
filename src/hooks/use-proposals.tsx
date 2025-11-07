import { useKV } from '@github/spark/hooks'
import { Proposal, Vote, Comment, CommentReaction, VoteResults } from '@/lib/types'
import { getProposalStatus } from '@/lib/helpers'
import { useMemo } from 'react'

export function useProposals() {
  const [proposals, setProposals] = useKV<Proposal[]>('proposals', [])

  const sortedProposals = useMemo(() => {
    if (!proposals) return []
    return [...proposals].sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  }, [proposals])

  const createProposal = (proposalData: Omit<Proposal, 'id' | 'createdAt' | 'status'>) => {
    const newProposal: Proposal = {
      ...proposalData,
      id: `proposal-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      status: 'active',
      createdAt: new Date().toISOString(),
    }

    setProposals(current => [...(current || []), newProposal])
    return newProposal
  }

  const updateProposal = (id: string, updates: Partial<Proposal>) => {
    setProposals(current => 
      (current || []).map(p => p.id === id ? { ...p, ...updates } : p)
    )
  }

  const deleteProposal = (id: string) => {
    setProposals(current => (current || []).filter(p => p.id !== id))
  }

  const getProposalById = (id: string): Proposal | undefined => {
    return proposals?.find(p => p.id === id)
  }

  return {
    proposals: sortedProposals,
    createProposal,
    updateProposal,
    deleteProposal,
    getProposalById,
  }
}

export function useVotes(proposalId?: string) {
  const [votes, setVotes] = useKV<Vote[]>('votes', [])

  const userHasVoted = (userId: string, pId: string): boolean => {
    return votes?.some(v => v.userId === userId && v.proposalId === pId) || false
  }

  const getUserVote = (userId: string, pId: string): Vote | undefined => {
    return votes?.find(v => v.userId === userId && v.proposalId === pId)
  }

  const castVote = (userId: string, pId: string, voteValue: 'yes' | 'no') => {
    if (userHasVoted(userId, pId)) {
      return false
    }

    const newVote: Vote = {
      id: `vote-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      proposalId: pId,
      userId,
      vote: voteValue,
      createdAt: new Date().toISOString(),
    }

    setVotes(current => [...(current || []), newVote])
    return true
  }

  const getVoteResults = (pId: string): VoteResults => {
    const proposalVotes = votes?.filter(v => v.proposalId === pId) || []
    const yes = proposalVotes.filter(v => v.vote === 'yes').length
    const no = proposalVotes.filter(v => v.vote === 'no').length

    return {
      yes,
      no,
      total: yes + no,
    }
  }

  const proposalVotes = useMemo(() => {
    if (!proposalId || !votes) return []
    return votes.filter(v => v.proposalId === proposalId)
  }, [votes, proposalId])

  return {
    votes: proposalVotes,
    allVotes: votes || [],
    userHasVoted,
    getUserVote,
    castVote,
    getVoteResults,
  }
}

export function useComments(proposalId?: string) {
  const [comments, setComments] = useKV<Comment[]>('comments', [])
  const [reactions, setReactions] = useKV<CommentReaction[]>('comment-reactions', [])

  const proposalComments = useMemo(() => {
    if (!proposalId || !comments) return []
    return comments
      .filter(c => c.proposalId === proposalId)
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
  }, [comments, proposalId])

  const addComment = (userId: string, pId: string, content: string, parentId?: string) => {
    const newComment: Comment = {
      id: `comment-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      proposalId: pId,
      userId,
      content,
      parentId,
      createdAt: new Date().toISOString(),
    }

    setComments(current => [...(current || []), newComment])
    return newComment
  }

  const getReplies = (commentId: string): Comment[] => {
    return comments?.filter(c => c.parentId === commentId) || []
  }

  const userHasReacted = (userId: string, commentId: string): boolean => {
    return reactions?.some(r => r.userId === userId && r.commentId === commentId) || false
  }

  const getUserReaction = (userId: string, commentId: string): CommentReaction | undefined => {
    return reactions?.find(r => r.userId === userId && r.commentId === commentId)
  }

  const reactToComment = (userId: string, commentId: string, type: 'like' | 'dislike') => {
    if (userHasReacted(userId, commentId)) {
      return false
    }

    const newReaction: CommentReaction = {
      id: `reaction-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      commentId,
      userId,
      type,
      createdAt: new Date().toISOString(),
    }

    setReactions(current => [...(current || []), newReaction])
    return true
  }

  const getReactionCounts = (commentId: string) => {
    const commentReactions = reactions?.filter(r => r.commentId === commentId) || []
    return {
      likes: commentReactions.filter(r => r.type === 'like').length,
      dislikes: commentReactions.filter(r => r.type === 'dislike').length,
    }
  }

  return {
    comments: proposalComments,
    allComments: comments || [],
    addComment,
    getReplies,
    userHasReacted,
    getUserReaction,
    reactToComment,
    getReactionCounts,
  }
}
