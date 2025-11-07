import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Brain, TrendUp, Users, ChatCircle, ChartBar, Sparkle } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { useProposals, useVotes, useComments } from '@/hooks/use-proposals'
import { Proposal, User } from '@/lib/types'
import { useKV } from '@github/spark/hooks'

interface AIInsight {
  proposalId: string
  sentiment: string
  participationAnalysis: string
  demographicInsights: string
  keyThemes: string[]
  recommendations: string[]
  generatedAt: string
}

export function AIAnalysis() {
  const { proposals } = useProposals()
  const { getVoteResults, allVotes } = useVotes()
  const { allComments } = useComments()
  const [users] = useKV<User[]>('users', [])
  const [insights, setInsights] = useKV<AIInsight[]>('ai-insights', [])
  
  const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(null)
  const [loading, setLoading] = useState(false)
  const [currentInsight, setCurrentInsight] = useState<AIInsight | null>(null)

  useEffect(() => {
    if (selectedProposal) {
      const existing = insights?.find(i => i.proposalId === selectedProposal.id)
      setCurrentInsight(existing || null)
    }
  }, [selectedProposal, insights])

  const generateAnalysis = async (proposal: Proposal) => {
    setLoading(true)
    try {
      const results = getVoteResults(proposal.id)
      const proposalComments = allComments.filter(c => c.proposalId === proposal.id)
      const proposalVotes = allVotes.filter(v => v.proposalId === proposal.id)
      
      const voterIds = proposalVotes.map(v => v.userId)
      const voters = users?.filter(u => voterIds.includes(u.id)) || []
      
      const yesVoters = voters.filter(u => 
        proposalVotes.find(v => v.userId === u.id && v.vote === 'yes')
      )
      const noVoters = voters.filter(u => 
        proposalVotes.find(v => v.userId === u.id && v.vote === 'no')
      )

      const commentTexts = proposalComments.map(c => c.content).join('\n')

      const demographicData = {
        totalVoters: voters.length,
        yesVoters: yesVoters.length,
        noVoters: noVoters.length,
        avgAge: calculateAvgAge(voters),
        genderDistribution: getGenderDistribution(voters),
        neighborhoodDistribution: getNeighborhoodDistribution(voters),
        employmentDistribution: getEmploymentDistribution(voters),
        educationDistribution: getEducationDistribution(voters),
        yesVoterDemographics: {
          avgAge: calculateAvgAge(yesVoters),
          gender: getGenderDistribution(yesVoters),
          neighborhoods: getNeighborhoodDistribution(yesVoters),
        },
        noVoterDemographics: {
          avgAge: calculateAvgAge(noVoters),
          gender: getGenderDistribution(noVoters),
          neighborhoods: getNeighborhoodDistribution(noVoters),
        }
      }

      const promptText = `Sen bir belediye politika analisti ve veri bilimcisin. Aşağıdaki önerge hakkında detaylı bir analiz yap.

Önerge Başlığı: ${proposal.title}
Önerge Açıklaması: ${proposal.description}

Oylama Sonuçları:
- Evet: ${results.yes} (%${results.total > 0 ? ((results.yes / results.total) * 100).toFixed(1) : 0})
- Hayır: ${results.no} (%${results.total > 0 ? ((results.no / results.total) * 100).toFixed(1) : 0})
- Toplam Katılım: ${results.total}

Demografik Veriler:
${JSON.stringify(demographicData, null, 2)}

Yorumlar:
${commentTexts.slice(0, 2000)}

Lütfen aşağıdaki başlıklar altında Türkçe olarak detaylı bir analiz yap. Yanıtını JSON formatında ver:

{
  "sentiment": "Genel duygu durumu analizi (2-3 cümle)",
  "participationAnalysis": "Katılım oranı ve kalitesi hakkında analiz (2-3 cümle)",
  "demographicInsights": "Demografik gruplar arasındaki farklılıklar ve önemli bulgular (3-4 cümle). Hangi gruplar evet/hayır dedi, yaş, cinsiyet, mahalle, istihdam durumu gibi faktörleri analiz et.",
  "keyThemes": ["Tema 1", "Tema 2", "Tema 3", "Tema 4"],
  "recommendations": ["Öneri 1", "Öneri 2", "Öneri 3", "Öneri 4", "Öneri 5"]
}`

      const response = await window.spark.llm(promptText, 'gpt-4o', true)
      const analysis = JSON.parse(response)

      const newInsight: AIInsight = {
        proposalId: proposal.id,
        sentiment: analysis.sentiment,
        participationAnalysis: analysis.participationAnalysis,
        demographicInsights: analysis.demographicInsights,
        keyThemes: analysis.keyThemes || [],
        recommendations: analysis.recommendations || [],
        generatedAt: new Date().toISOString()
      }

      const updatedInsights = [
        newInsight,
        ...(insights?.filter(i => i.proposalId !== proposal.id) || []),
      ]
      
      setInsights(updatedInsights)
      setCurrentInsight(newInsight)
      toast.success('AI analizi tamamlandı')
    } catch (error) {
      console.error('AI analysis error:', error)
      toast.error('Analiz yapılırken bir hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  const calculateAvgAge = (userList: User[]) => {
    if (userList.length === 0) return 0
    const ages = userList.map(u => {
      const birthYear = new Date(u.birthDate).getFullYear()
      return new Date().getFullYear() - birthYear
    })
    return Math.round(ages.reduce((a, b) => a + b, 0) / ages.length)
  }

  const getGenderDistribution = (userList: User[]) => {
    const male = userList.filter(u => u.gender === 'male').length
    const female = userList.filter(u => u.gender === 'female').length
    return { male, female }
  }

  const getNeighborhoodDistribution = (userList: User[]) => {
    const neighborhoods: Record<string, number> = {}
    userList.forEach(u => {
      neighborhoods[u.neighborhood] = (neighborhoods[u.neighborhood] || 0) + 1
    })
    return neighborhoods
  }

  const getEmploymentDistribution = (userList: User[]) => {
    const employment: Record<string, number> = {}
    userList.forEach(u => {
      employment[u.employment] = (employment[u.employment] || 0) + 1
    })
    return employment
  }

  const getEducationDistribution = (userList: User[]) => {
    const education: Record<string, number> = {}
    userList.forEach(u => {
      education[u.education] = (education[u.education] || 0) + 1
    })
    return education
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Brain size={32} weight="fill" className="text-primary" />
          Yapay Zeka Analizi
        </h2>
        <p className="text-muted-foreground mt-1">
          Önergeler için AI destekli detaylı analizler ve öneriler
        </p>
      </div>

      {!selectedProposal ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {proposals.length === 0 ? (
            <Card className="col-span-full">
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">Henüz önerge bulunmuyor</p>
              </CardContent>
            </Card>
          ) : (
            proposals.map(proposal => {
              const results = getVoteResults(proposal.id)
              const proposalComments = allComments.filter(c => c.proposalId === proposal.id)
              const hasInsight = insights?.some(i => i.proposalId === proposal.id)

              return (
                <Card
                  key={proposal.id}
                  className="cursor-pointer hover:shadow-lg transition-all"
                  onClick={() => setSelectedProposal(proposal)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg line-clamp-2">{proposal.title}</CardTitle>
                      {hasInsight && (
                        <Badge variant="secondary" className="gap-1">
                          <Sparkle size={14} weight="fill" />
                          AI
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="line-clamp-2">{proposal.summary}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <ChartBar size={16} className="text-muted-foreground" />
                          <span>{results.total}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <ChatCircle size={16} className="text-muted-foreground" />
                          <span>{proposalComments.length}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={() => setSelectedProposal(null)}>
              ← Geri
            </Button>
            <Button 
              onClick={() => generateAnalysis(selectedProposal)}
              disabled={loading}
              className="gap-2"
            >
              <Sparkle size={18} weight="fill" />
              {loading ? 'Analiz Yapılıyor...' : currentInsight ? 'Analizi Yenile' : 'AI Analizi Başlat'}
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{selectedProposal.title}</CardTitle>
              <CardDescription>{selectedProposal.summary}</CardDescription>
            </CardHeader>
          </Card>

          {loading ? (
            <div className="flex flex-col gap-4">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-32 w-full" />
            </div>
          ) : currentInsight ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendUp size={24} className="text-primary" />
                    Genel Duygu Durumu
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{currentInsight.sentiment}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Users size={24} className="text-primary" />
                    Katılım Analizi
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{currentInsight.participationAnalysis}</p>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ChartBar size={24} className="text-primary" />
                    Demografik İçgörüler
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{currentInsight.demographicInsights}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Ana Temalar</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {currentInsight.keyThemes.map((theme, idx) => (
                      <li key={idx} className="text-sm flex items-start gap-2">
                        <span className="text-primary font-bold">•</span>
                        <span>{theme}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Öneriler</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {currentInsight.recommendations.map((rec, idx) => (
                      <li key={idx} className="text-sm flex items-start gap-2">
                        <span className="text-primary font-bold">{idx + 1}.</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Brain size={48} className="mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  Bu önerge için henüz AI analizi yapılmamış. Yukarıdaki butona tıklayarak analiz başlatın.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
