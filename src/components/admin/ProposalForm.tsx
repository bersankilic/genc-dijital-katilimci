import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Proposal } from '@/lib/types'
import { toast } from 'sonner'

interface ProposalFormProps {
  proposal?: Proposal
  onSubmit: (data: Omit<Proposal, 'id' | 'createdAt' | 'status'>) => void
  onCancel: () => void
}

export function ProposalForm({ proposal, onSubmit, onCancel }: ProposalFormProps) {
  const [formData, setFormData] = useState({
    title: proposal?.title || '',
    summary: proposal?.summary || '',
    description: proposal?.description || '',
    imageUrl: proposal?.imageUrl || '',
    documentUrl: proposal?.documentUrl || '',
    votingStartDate: proposal?.votingStartDate.split('T')[0] || '',
    votingEndDate: proposal?.votingEndDate.split('T')[0] || '',
    createdBy: proposal?.createdBy || 'admin',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.title.trim()) newErrors.title = 'Başlık gerekli'
    if (!formData.summary.trim()) newErrors.summary = 'Özet gerekli'
    if (!formData.description.trim()) newErrors.description = 'Açıklama gerekli'
    if (!formData.votingStartDate) newErrors.votingStartDate = 'Başlangıç tarihi gerekli'
    if (!formData.votingEndDate) newErrors.votingEndDate = 'Bitiş tarihi gerekli'

    if (formData.votingStartDate && formData.votingEndDate) {
      const start = new Date(formData.votingStartDate)
      const end = new Date(formData.votingEndDate)
      if (end <= start) {
        newErrors.votingEndDate = 'Bitiş tarihi başlangıçtan sonra olmalı'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error('Lütfen tüm alanları doğru doldurun')
      return
    }

    onSubmit({
      ...formData,
      votingStartDate: new Date(formData.votingStartDate).toISOString(),
      votingEndDate: new Date(formData.votingEndDate).toISOString(),
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{proposal ? 'Önergeyi Düzenle' : 'Yeni Önerge Oluştur'}</CardTitle>
        <CardDescription>
          Vatandaşların oy kullanacağı önerge bilgilerini girin
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="title">Başlık *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Önerge başlığı"
            />
            {errors.title && <span className="text-sm text-destructive">{errors.title}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="summary">Kısa Özet *</Label>
            <Textarea
              id="summary"
              value={formData.summary}
              onChange={(e) => handleChange('summary', e.target.value)}
              placeholder="Önergenin kısa özeti (liste kartlarında görünür)"
              className="min-h-[80px]"
            />
            {errors.summary && <span className="text-sm text-destructive">{errors.summary}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="description">Detaylı Açıklama *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Önergenin tam açıklaması"
              className="min-h-[200px]"
            />
            {errors.description && <span className="text-sm text-destructive">{errors.description}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="imageUrl">Görsel URL (Opsiyonel)</Label>
            <Input
              id="imageUrl"
              type="url"
              value={formData.imageUrl}
              onChange={(e) => handleChange('imageUrl', e.target.value)}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="documentUrl">Belge URL (Opsiyonel)</Label>
            <Input
              id="documentUrl"
              type="url"
              value={formData.documentUrl}
              onChange={(e) => handleChange('documentUrl', e.target.value)}
              placeholder="https://example.com/document.pdf"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="votingStartDate">Oylama Başlangıç Tarihi *</Label>
              <Input
                id="votingStartDate"
                type="date"
                value={formData.votingStartDate}
                onChange={(e) => handleChange('votingStartDate', e.target.value)}
              />
              {errors.votingStartDate && (
                <span className="text-sm text-destructive">{errors.votingStartDate}</span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="votingEndDate">Oylama Bitiş Tarihi *</Label>
              <Input
                id="votingEndDate"
                type="date"
                value={formData.votingEndDate}
                onChange={(e) => handleChange('votingEndDate', e.target.value)}
              />
              {errors.votingEndDate && (
                <span className="text-sm text-destructive">{errors.votingEndDate}</span>
              )}
            </div>
          </div>

          <div className="flex gap-3 mt-4">
            <Button type="submit">
              {proposal ? 'Güncelle' : 'Oluştur'}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              İptal
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
