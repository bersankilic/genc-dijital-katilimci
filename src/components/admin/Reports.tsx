import { useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useProposals, useVotes, useComments } from '@/hooks/use-proposals'
import { useKV } from '@github/spark/hooks'
import { User, Proposal } from '@/lib/types'
import { formatDate, getProposalStatus, getStatusLabel, getStatusColor } from '@/lib/helpers'
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Users, FileText, ChatText, ThumbsUp, TrendUp, ChartPie } from '@phosphor-icons/react'

export function Reports() {
  const { proposals } = useProposals()
  const { getVoteResults, allVotes } = useVotes()
  const { allComments } = useComments()
  const [users] = useKV<User[]>('users', [])

  const stats = useMemo(() => {
    const totalUsers = users?.length || 0
    const totalProposals = proposals.length
    const totalVotes = allVotes.length
    const totalComments = allComments.length

    const activeProposals = proposals.filter(p => getProposalStatus(p) === 'active').length
    const upcomingProposals = proposals.filter(p => getProposalStatus(p) === 'upcoming').length
    const completedProposals = proposals.filter(p => getProposalStatus(p) === 'completed').length

    const avgVotesPerProposal = totalProposals > 0 ? (totalVotes / totalProposals).toFixed(1) : '0'
    const avgCommentsPerProposal = totalProposals > 0 ? (totalComments / totalProposals).toFixed(1) : '0'
    const participationRate = totalUsers > 0 ? ((allVotes.length / totalUsers) * 100).toFixed(1) : '0'

    return {
      totalUsers,
      totalProposals,
      totalVotes,
      totalComments,
      activeProposals,
      upcomingProposals,
      completedProposals,
      avgVotesPerProposal,
      avgCommentsPerProposal,
      participationRate
    }
  }, [users, proposals, allVotes, allComments])

  const proposalStatusData = useMemo(() => [
    { name: 'Aktif', value: stats.activeProposals, color: '#10b981' },
    { name: 'Gelecek', value: stats.upcomingProposals, color: '#3b82f6' },
    { name: 'Tamamlanmış', value: stats.completedProposals, color: '#6b7280' }
  ], [stats])

  const proposalVotesData = useMemo(() => {
    return proposals.map(proposal => {
      const results = getVoteResults(proposal.id)
      return {
        name: proposal.title.length > 30 ? proposal.title.substring(0, 30) + '...' : proposal.title,
        evet: results.yes,
        hayır: results.no,
        toplam: results.total
      }
    }).sort((a, b) => b.toplam - a.toplam).slice(0, 10)
  }, [proposals, getVoteResults])

  const proposalEngagementData = useMemo(() => {
    return proposals.map(proposal => {
      const results = getVoteResults(proposal.id)
      const comments = allComments.filter(c => c.proposalId === proposal.id).length
      return {
        name: proposal.title.length > 25 ? proposal.title.substring(0, 25) + '...' : proposal.title,
        oylar: results.total,
        yorumlar: comments
      }
    }).sort((a, b) => (b.oylar + b.yorumlar) - (a.oylar + a.yorumlar)).slice(0, 8)
  }, [proposals, getVoteResults, allComments])

  const demographicsData = useMemo(() => {
    if (!users || users.length === 0) return []

    const genderCounts = users.reduce((acc, user) => {
      const gender = user.gender === 'male' ? 'Erkek' : 'Kadın'
      acc[gender] = (acc[gender] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return Object.entries(genderCounts).map(([name, value]) => ({
      name,
      value,
      color: name === 'Erkek' ? '#3b82f6' : '#ec4899'
    }))
  }, [users])

  const educationData = useMemo(() => {
    if (!users || users.length === 0) return []

    const educationLabels: Record<string, string> = {
      'primary': 'İlkokul',
      'secondary': 'Ortaokul',
      'high-school': 'Lise',
      'bachelors': 'Lisans',
      'masters': 'Yüksek Lisans',
      'doctorate': 'Doktora'
    }

    const educationCounts = users.reduce((acc, user) => {
      const label = educationLabels[user.education] || user.education
      acc[label] = (acc[label] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return Object.entries(educationCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  }, [users])

  const neighborhoodData = useMemo(() => {
    if (!users || users.length === 0) return []

    const neighborhoodCounts = users.reduce((acc, user) => {
      acc[user.neighborhood] = (acc[user.neighborhood] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return Object.entries(neighborhoodCounts).map(([name, value]) => ({
      name,
      value
    }))
  }, [users])

  const topProposals = useMemo(() => {
    return proposals
      .map(proposal => {
        const results = getVoteResults(proposal.id)
        const comments = allComments.filter(c => c.proposalId === proposal.id).length
        const engagement = results.total + comments
        return { proposal, results, comments, engagement }
      })
      .sort((a, b) => b.engagement - a.engagement)
      .slice(0, 5)
  }, [proposals, getVoteResults, allComments])

  const voteDistribution = useMemo(() => {
    const totalYes = proposals.reduce((sum, p) => sum + getVoteResults(p.id).yes, 0)
    const totalNo = proposals.reduce((sum, p) => sum + getVoteResults(p.id).no, 0)

    return [
      { name: 'Evet', value: totalYes, color: '#10b981' },
      { name: 'Hayır', value: totalNo, color: '#ef4444' }
    ]
  }, [proposals, getVoteResults])

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Raporlar ve İstatistikler</h1>
        <p className="text-muted-foreground mt-1">Platformun kapsamlı analizi ve istatistikleri</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Toplam Kullanıcı</CardTitle>
            <Users size={20} className="text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalUsers}</div>
            <p className="text-xs text-muted-foreground mt-1">Kayıtlı kullanıcı sayısı</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Toplam Önerge</CardTitle>
            <FileText size={20} className="text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalProposals}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {stats.activeProposals} aktif, {stats.completedProposals} tamamlanmış
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Toplam Oy</CardTitle>
            <ThumbsUp size={20} className="text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalVotes}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Önerge başına ortalama {stats.avgVotesPerProposal}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Toplam Yorum</CardTitle>
            <ChatText size={20} className="text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalComments}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Önerge başına ortalama {stats.avgCommentsPerProposal}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Katılım Oranı</CardTitle>
            <TrendUp size={20} className="text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">%{stats.participationRate}</div>
            <p className="text-xs text-muted-foreground mt-1">Kullanıcıların oy kullanma oranı</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Ortalama Etkileşim</CardTitle>
            <ChartPie size={20} className="text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {stats.totalProposals > 0 
                ? ((stats.totalVotes + stats.totalComments) / stats.totalProposals).toFixed(1)
                : '0'}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Önerge başına oy + yorum</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Önerge Durumları</CardTitle>
            <CardDescription>Önergelerin durum dağılımı</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={proposalStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {proposalStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Oy Dağılımı</CardTitle>
            <CardDescription>Tüm önergelerdeki evet/hayır dağılımı</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={voteDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value, percent }) => `${name}: ${value} (%${(percent * 100).toFixed(0)})`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {voteDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>En Çok Oy Alan Önergeler</CardTitle>
          <CardDescription>Oy sayısına göre ilk 10 önerge</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={proposalVotesData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={150} />
              <Tooltip />
              <Legend />
              <Bar dataKey="evet" fill="#10b981" />
              <Bar dataKey="hayır" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Önerge Etkileşim Analizi</CardTitle>
          <CardDescription>Oy ve yorum sayılarına göre etkileşim karşılaştırması</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={proposalEngagementData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="oylar" fill="#3b82f6" name="Oylar" />
              <Bar dataKey="yorumlar" fill="#8b5cf6" name="Yorumlar" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {demographicsData.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Cinsiyet Dağılımı</CardTitle>
              <CardDescription>Kullanıcıların cinsiyet dağılımı</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={demographicsData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value, percent }) => `${name}: ${value} (%${(percent * 100).toFixed(0)})`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {demographicsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Eğitim Seviyesi Dağılımı</CardTitle>
              <CardDescription>Kullanıcıların eğitim durumu</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={educationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8b5cf6" name="Kullanıcı Sayısı" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {neighborhoodData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Mahalle Dağılımı</CardTitle>
            <CardDescription>Kullanıcıların mahalle bazlı dağılımı</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={neighborhoodData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#f59e0b" name="Kullanıcı Sayısı" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>En Popüler Önergeler</CardTitle>
          <CardDescription>Toplam etkileşime göre ilk 5 önerge (oy + yorum)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">Sıra</TableHead>
                  <TableHead>Önerge</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead className="text-center">Evet</TableHead>
                  <TableHead className="text-center">Hayır</TableHead>
                  <TableHead className="text-center">Toplam Oy</TableHead>
                  <TableHead className="text-center">Yorum</TableHead>
                  <TableHead className="text-center">Toplam Etkileşim</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topProposals.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      Henüz önerge bulunmuyor
                    </TableCell>
                  </TableRow>
                ) : (
                  topProposals.map(({ proposal, results, comments, engagement }, index) => (
                    <TableRow key={proposal.id}>
                      <TableCell className="font-bold">{index + 1}</TableCell>
                      <TableCell className="font-medium max-w-xs">{proposal.title}</TableCell>
                      <TableCell>
                        <Badge className={`${getStatusColor(getProposalStatus(proposal))} text-white`}>
                          {getStatusLabel(getProposalStatus(proposal))}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center text-green-600 font-semibold">
                        {results.yes}
                      </TableCell>
                      <TableCell className="text-center text-red-600 font-semibold">
                        {results.no}
                      </TableCell>
                      <TableCell className="text-center font-semibold">
                        {results.total}
                      </TableCell>
                      <TableCell className="text-center font-semibold">
                        {comments}
                      </TableCell>
                      <TableCell className="text-center font-bold text-primary">
                        {engagement}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Detaylı Önerge Tablosu</CardTitle>
          <CardDescription>Tüm önergelerin detaylı bilgileri</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Başlık</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead>Başlangıç</TableHead>
                  <TableHead>Bitiş</TableHead>
                  <TableHead className="text-center">Evet</TableHead>
                  <TableHead className="text-center">Hayır</TableHead>
                  <TableHead className="text-center">Toplam</TableHead>
                  <TableHead className="text-center">Yorum</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {proposals.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      Henüz önerge bulunmuyor
                    </TableCell>
                  </TableRow>
                ) : (
                  proposals.map(proposal => {
                    const status = getProposalStatus(proposal)
                    const results = getVoteResults(proposal.id)
                    const comments = allComments.filter(c => c.proposalId === proposal.id).length

                    return (
                      <TableRow key={proposal.id}>
                        <TableCell className="font-medium max-w-xs">{proposal.title}</TableCell>
                        <TableCell>
                          <Badge className={`${getStatusColor(status)} text-white`}>
                            {getStatusLabel(status)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{formatDate(proposal.votingStartDate)}</TableCell>
                        <TableCell className="text-sm">{formatDate(proposal.votingEndDate)}</TableCell>
                        <TableCell className="text-center text-green-600 font-semibold">
                          {results.yes}
                        </TableCell>
                        <TableCell className="text-center text-red-600 font-semibold">
                          {results.no}
                        </TableCell>
                        <TableCell className="text-center font-semibold">{results.total}</TableCell>
                        <TableCell className="text-center font-semibold">{comments}</TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
