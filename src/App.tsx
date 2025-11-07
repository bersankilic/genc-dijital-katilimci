import { useState } from 'react'
import { AuthProvider, useAuth } from '@/hooks/use-auth'
import { LoginForm } from '@/components/auth/LoginForm'
import { RegistrationForm } from '@/components/auth/RegistrationForm'
import { LandingPage } from '@/components/landing/LandingPage'
import { ProposalCard } from '@/components/proposals/ProposalCard'
import { ProposalDetail } from '@/components/proposals/ProposalDetail'
import { AdminDashboard } from '@/components/admin/AdminDashboard'
import { useProposals } from '@/hooks/use-proposals'
import { Proposal } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Toaster } from '@/components/ui/sonner'
import { SignOut, User as UserIcon, ChartBar, List, MagnifyingGlass } from '@phosphor-icons/react'

type View = 'landing' | 'auth' | 'citizen' | 'admin'
type AuthView = 'login' | 'register'

function AppContent() {
  const { user, logout, isAdmin } = useAuth()
  const { proposals } = useProposals()
  
  const [view, setView] = useState<View>('landing')
  const [authView, setAuthView] = useState<AuthView>('login')
  const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(null)
  const [sortBy, setSortBy] = useState<'newest' | 'most-voted'>('newest')
  const [searchQuery, setSearchQuery] = useState('')

  const handleAuthSuccess = () => {
    setView('citizen')
  }

  const handleLogout = () => {
    logout()
    setView('landing')
    setAuthView('login')
    setSelectedProposal(null)
  }

  const sortedProposals = [...proposals].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    } else {
      return 0
    }
  })

  const filteredProposals = sortedProposals.filter(proposal => {
    if (!searchQuery.trim()) return true
    const query = searchQuery.toLowerCase()
    return (
      proposal.title.toLowerCase().includes(query) ||
      proposal.description.toLowerCase().includes(query)
    )
  })

  if (!user) {
    if (view === 'landing') {
      return (
        <LandingPage
          onGetStarted={() => setView('auth')}
          onLogin={() => {
            setAuthView('login')
            setView('auth')
          }}
        />
      )
    }

    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          <div className="mb-6 text-center">
            <Button
              variant="ghost"
              onClick={() => setView('landing')}
              className="gap-2"
            >
              ← Ana Sayfaya Dön
            </Button>
          </div>
          {authView === 'login' ? (
            <LoginForm
              onSuccess={handleAuthSuccess}
              onSwitchToRegister={() => setAuthView('register')}
            />
          ) : (
            <RegistrationForm
              onSuccess={handleAuthSuccess}
              onSwitchToLogin={() => setAuthView('login')}
            />
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <h1 className="text-xl md:text-2xl font-bold">Dijital Katılım Platformu</h1>
              <p className="text-sm text-muted-foreground hidden md:block">
                Demokratik katılımınızla geleceği şekillendirin
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              {isAdmin && (
                <div className="hidden md:flex gap-2">
                  <Button
                    variant={view === 'citizen' ? 'default' : 'outline'}
                    onClick={() => {
                      setView('citizen')
                      setSelectedProposal(null)
                    }}
                    className="gap-2"
                  >
                    <List size={18} />
                    Önergeler
                  </Button>
                  <Button
                    variant={view === 'admin' ? 'default' : 'outline'}
                    onClick={() => {
                      setView('admin')
                      setSelectedProposal(null)
                    }}
                    className="gap-2"
                  >
                    <ChartBar size={18} />
                    Yönetici
                  </Button>
                </div>
              )}
              
              <div className="flex items-center gap-2 px-3 py-2 bg-muted rounded-lg">
                <UserIcon size={18} weight="bold" />
                <span className="text-sm font-medium hidden md:inline">
                  {user.firstName} {user.lastName}
                </span>
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                title="Çıkış Yap"
              >
                <SignOut size={20} />
              </Button>
            </div>
          </div>

          {isAdmin && (
            <div className="flex md:hidden gap-2 mt-3">
              <Button
                variant={view === 'citizen' ? 'default' : 'outline'}
                onClick={() => {
                  setView('citizen')
                  setSelectedProposal(null)
                }}
                className="gap-2 flex-1"
                size="sm"
              >
                <List size={16} />
                Önergeler
              </Button>
              <Button
                variant={view === 'admin' ? 'default' : 'outline'}
                onClick={() => {
                  setView('admin')
                  setSelectedProposal(null)
                }}
                className="gap-2 flex-1"
                size="sm"
              >
                <ChartBar size={16} />
                Yönetici
              </Button>
            </div>
          )}
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-6 py-8">
        {view === 'admin' && isAdmin ? (
          <AdminDashboard />
        ) : selectedProposal ? (
          <ProposalDetail
            proposal={selectedProposal}
            onBack={() => setSelectedProposal(null)}
          />
        ) : (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold">Güncel Önergeler</h2>
                  <p className="text-muted-foreground mt-1">
                    Belediye önergelerine oy verin ve yorumlarınızı paylaşın
                  </p>
                </div>
                
                <div className="flex items-center gap-2">
                  <label htmlFor="sort" className="text-sm font-medium">
                    Sırala:
                  </label>
                  <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                    <SelectTrigger id="sort" className="w-[160px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">En Yeni</SelectItem>
                      <SelectItem value="most-voted">En Çok Oy Alan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="relative w-full max-w-md">
                <MagnifyingGlass 
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" 
                  size={20} 
                />
                <Input
                  type="text"
                  placeholder="Önerge ara..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {filteredProposals.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground">
                  {searchQuery.trim() ? 'Aramanıza uygun önerge bulunamadı.' : 'Henüz önerge bulunmuyor.'}
                </p>
                {isAdmin && !searchQuery.trim() && (
                  <Button
                    onClick={() => setView('admin')}
                    className="mt-4"
                  >
                    İlk önergeyi oluşturun
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProposals.map(proposal => (
                  <ProposalCard
                    key={proposal.id}
                    proposal={proposal}
                    onClick={() => setSelectedProposal(proposal)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster position="top-right" />
    </AuthProvider>
  )
}

export default App