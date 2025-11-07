import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { useProposals, useVotes, useComments } from '@/hooks/use-proposals'
import { Proposal } from '@/lib/types'
import { ProposalForm } from './ProposalForm'
import { Reports } from './Reports'
import { AIAnalysis } from './AIAnalysis'
import { formatDate, getStatusColor, getStatusLabel, getProposalStatus } from '@/lib/helpers'
import { Plus, PencilSimple, Trash, ChartBar, ClipboardText, Brain } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { useKV } from '@github/spark/hooks'
import { User } from '@/lib/types'

export function AdminDashboard() {
  const { proposals, createProposal, updateProposal, deleteProposal } = useProposals()
  const { getVoteResults, allVotes } = useVotes()
  const { allComments } = useComments()
  const [users] = useKV<User[]>('users', [])

  const [activeTab, setActiveTab] = useState('proposals')
  const [showForm, setShowForm] = useState(false)
  const [editingProposal, setEditingProposal] = useState<Proposal | undefined>()
  const [deletingProposal, setDeletingProposal] = useState<Proposal | undefined>()
  const [viewingAnalytics, setViewingAnalytics] = useState<Proposal | undefined>()

  const handleCreate = (data: Omit<Proposal, 'id' | 'createdAt' | 'status'>) => {
    createProposal(data)
    setShowForm(false)
    toast.success('Önerge oluşturuldu')
  }

  const handleEdit = (data: Omit<Proposal, 'id' | 'createdAt' | 'status'>) => {
    if (editingProposal) {
      updateProposal(editingProposal.id, data)
      setEditingProposal(undefined)
      setShowForm(false)
      toast.success('Önerge güncellendi')
    }
  }

  const handleDelete = () => {
    if (deletingProposal) {
      deleteProposal(deletingProposal.id)
      setDeletingProposal(undefined)
      toast.success('Önerge silindi')
    }
  }

  const startEdit = (proposal: Proposal) => {
    setEditingProposal(proposal)
    setShowForm(true)
  }

  const cancelForm = () => {
    setShowForm(false)
    setEditingProposal(undefined)
  }

  const totalVotes = proposals.reduce((sum, p) => {
    const results = getVoteResults(p.id)
    return sum + results.total
  }, 0)

  const totalComments = allComments.length

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold">Yönetici Paneli</h1>
          <p className="text-muted-foreground mt-1">Önergeleri yönetin ve istatistikleri görüntüleyin</p>
        </div>
        {activeTab === 'proposals' && (
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus size={20} weight="bold" />
            Yeni Önerge
          </Button>
        )}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full max-w-2xl grid-cols-3">
          <TabsTrigger value="proposals" className="gap-2">
            <ClipboardText size={18} />
            Önergeler
          </TabsTrigger>
          <TabsTrigger value="reports" className="gap-2">
            <ChartBar size={18} />
            Raporlar
          </TabsTrigger>
          <TabsTrigger value="ai-analysis" className="gap-2">
            <Brain size={18} />
            AI Analizi
          </TabsTrigger>
        </TabsList>

        <TabsContent value="proposals" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Toplam Kullanıcı</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold">{users?.length || 0}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Toplam Önerge</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold">{proposals.length}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Toplam Oy</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold">{totalVotes}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Toplam Yorum</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold">{totalComments}</div>
              </CardContent>
            </Card>
          </div>

          {showForm ? (
            <ProposalForm
              proposal={editingProposal}
              onSubmit={editingProposal ? handleEdit : handleCreate}
              onCancel={cancelForm}
            />
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Tüm Önergeler</CardTitle>
                <CardDescription>Mevcut önergeleri yönetin</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Başlık</TableHead>
                        <TableHead>Durum</TableHead>
                        <TableHead>Oylama Dönemi</TableHead>
                        <TableHead>Oylar</TableHead>
                        <TableHead className="text-right">İşlemler</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {proposals.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                            Henüz önerge oluşturulmamış. İlk önergeyi oluşturun!
                          </TableCell>
                        </TableRow>
                      ) : (
                        proposals.map(proposal => {
                          const status = getProposalStatus(proposal)
                          const results = getVoteResults(proposal.id)
                          
                          return (
                            <TableRow key={proposal.id}>
                              <TableCell className="font-medium max-w-xs">
                                {proposal.title}
                              </TableCell>
                              <TableCell>
                                <Badge className={`${getStatusColor(status)} text-white`}>
                                  {getStatusLabel(status)}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-sm">
                                {formatDate(proposal.votingStartDate)} - {formatDate(proposal.votingEndDate)}
                              </TableCell>
                              <TableCell>
                                <div className="text-sm">
                                  <div className="text-green-600 font-semibold">✓ {results.yes}</div>
                                  <div className="text-red-600 font-semibold">✗ {results.no}</div>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center justify-end gap-2">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setViewingAnalytics(proposal)}
                                  >
                                    <ChartBar size={18} />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => startEdit(proposal)}
                                  >
                                    <PencilSimple size={18} />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setDeletingProposal(proposal)}
                                  >
                                    <Trash size={18} className="text-destructive" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          )
                        })
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="reports" className="mt-6">
          <Reports />
        </TabsContent>

        <TabsContent value="ai-analysis" className="mt-6">
          <AIAnalysis />
        </TabsContent>
      </Tabs>

      <AlertDialog open={!!deletingProposal} onOpenChange={() => setDeletingProposal(undefined)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Önergeyi silmek istediğinize emin misiniz?</AlertDialogTitle>
            <AlertDialogDescription>
              Bu işlem geri alınamaz. Önerge ve tüm oylar kalıcı olarak silinecektir.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>İptal</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Sil</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={!!viewingAnalytics} onOpenChange={() => setViewingAnalytics(undefined)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{viewingAnalytics?.title}</DialogTitle>
            <DialogDescription>Önerge İstatistikleri</DialogDescription>
          </DialogHeader>
          {viewingAnalytics && (
            <ProposalAnalytics proposal={viewingAnalytics} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function ProposalAnalytics({ proposal }: { proposal: Proposal }) {
  const { getVoteResults } = useVotes()
  const { allComments } = useComments()
  
  const results = getVoteResults(proposal.id)
  const yesPercentage = results.total > 0 ? (results.yes / results.total) * 100 : 0
  const noPercentage = results.total > 0 ? (results.no / results.total) * 100 : 0
  const proposalComments = allComments.filter(c => c.proposalId === proposal.id)

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{results.yes}</div>
              <div className="text-sm text-muted-foreground mt-1">Evet</div>
              <div className="text-lg font-semibold mt-1">{yesPercentage.toFixed(1)}%</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">{results.no}</div>
              <div className="text-sm text-muted-foreground mt-1">Hayır</div>
              <div className="text-lg font-semibold mt-1">{noPercentage.toFixed(1)}%</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{results.total}</div>
              <div className="text-sm text-muted-foreground mt-1">Toplam</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Yorumlar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{proposalComments.length} yorum</div>
        </CardContent>
      </Card>

      <div className="text-sm text-muted-foreground">
        <div>Oylama Dönemi: {formatDate(proposal.votingStartDate)} - {formatDate(proposal.votingEndDate)}</div>
        <div className="mt-1">Durum: {getStatusLabel(getProposalStatus(proposal))}</div>
      </div>
    </div>
  )
}
