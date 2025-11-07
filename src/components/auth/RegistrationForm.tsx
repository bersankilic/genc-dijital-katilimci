import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/hooks/use-auth'
import { isValidAge } from '@/lib/helpers'
import { Gender, MaritalStatus, EducationLevel, EmploymentStatus, Neighborhood } from '@/lib/types'
import { toast } from 'sonner'

interface RegistrationFormProps {
  onSuccess: () => void
  onSwitchToLogin: () => void
}

export function RegistrationForm({ onSuccess, onSwitchToLogin }: RegistrationFormProps) {
  const { register } = useAuth()
  const [isLoading, setIsLoading] = useState(false)

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    gender: '' as Gender,
    birthDate: '',
    maritalStatus: '' as MaritalStatus,
    hasChildren: false,
    childrenCount: 0,
    education: '' as EducationLevel,
    employment: '' as EmploymentStatus,
    householdIncome: 0,
    neighborhood: '' as Neighborhood,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.email) newErrors.email = 'E-posta gerekli'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Geçerli bir e-posta girin'

    if (!formData.password) newErrors.password = 'Şifre gerekli'
    else if (formData.password.length < 6) newErrors.password = 'Şifre en az 6 karakter olmalı'

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Şifreler eşleşmiyor'
    }

    if (!formData.firstName) newErrors.firstName = 'Ad gerekli'
    if (!formData.lastName) newErrors.lastName = 'Soyad gerekli'
    if (!formData.gender) newErrors.gender = 'Cinsiyet seçin'
    
    if (!formData.birthDate) {
      newErrors.birthDate = 'Doğum tarihi gerekli'
    } else if (!isValidAge(formData.birthDate)) {
      newErrors.birthDate = 'Sadece 18-30 yaş arası kayıt olabilir'
    }

    if (!formData.maritalStatus) newErrors.maritalStatus = 'Medeni durum seçin'
    if (!formData.education) newErrors.education = 'Eğitim durumu seçin'
    if (!formData.employment) newErrors.employment = 'İstihdam durumu seçin'
    if (!formData.neighborhood) newErrors.neighborhood = 'Mahalle seçin'
    if (formData.householdIncome <= 0) newErrors.householdIncome = 'Geçerli gelir girin'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error('Lütfen tüm alanları doğru doldurun')
      return
    }

    setIsLoading(true)

    const success = await register({
      email: formData.email,
      password: formData.password,
      firstName: formData.firstName,
      lastName: formData.lastName,
      gender: formData.gender,
      birthDate: formData.birthDate,
      maritalStatus: formData.maritalStatus,
      hasChildren: formData.hasChildren,
      childrenCount: formData.hasChildren ? formData.childrenCount : undefined,
      education: formData.education,
      employment: formData.employment,
      householdIncome: formData.householdIncome,
      neighborhood: formData.neighborhood,
      role: 'citizen',
    })

    setIsLoading(false)

    if (success) {
      toast.success('Kayıt başarılı!')
      onSuccess()
    } else {
      toast.error('Bu e-posta adresi zaten kullanılıyor')
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Kayıt Ol</CardTitle>
        <CardDescription>Dijital katılım platformuna hoş geldiniz</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="firstName">Ad *</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
              />
              {errors.firstName && <span className="text-sm text-destructive">{errors.firstName}</span>}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="lastName">Soyad *</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
              />
              {errors.lastName && <span className="text-sm text-destructive">{errors.lastName}</span>}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="email">E-posta *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
            />
            {errors.email && <span className="text-sm text-destructive">{errors.email}</span>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Şifre *</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
              />
              {errors.password && <span className="text-sm text-destructive">{errors.password}</span>}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="confirmPassword">Şifre Tekrar *</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
              />
              {errors.confirmPassword && <span className="text-sm text-destructive">{errors.confirmPassword}</span>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="gender">Cinsiyet *</Label>
              <Select value={formData.gender} onValueChange={(value) => handleChange('gender', value)}>
                <SelectTrigger id="gender">
                  <SelectValue placeholder="Seçiniz" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Erkek</SelectItem>
                  <SelectItem value="female">Kadın</SelectItem>
                </SelectContent>
              </Select>
              {errors.gender && <span className="text-sm text-destructive">{errors.gender}</span>}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="birthDate">Doğum Tarihi * (18-30 yaş)</Label>
              <Input
                id="birthDate"
                type="date"
                value={formData.birthDate}
                onChange={(e) => handleChange('birthDate', e.target.value)}
              />
              {errors.birthDate && <span className="text-sm text-destructive">{errors.birthDate}</span>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="maritalStatus">Medeni Durum *</Label>
              <Select value={formData.maritalStatus} onValueChange={(value) => handleChange('maritalStatus', value)}>
                <SelectTrigger id="maritalStatus">
                  <SelectValue placeholder="Seçiniz" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Bekar</SelectItem>
                  <SelectItem value="married">Evli</SelectItem>
                  <SelectItem value="divorced">Boşanmış</SelectItem>
                </SelectContent>
              </Select>
              {errors.maritalStatus && <span className="text-sm text-destructive">{errors.maritalStatus}</span>}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="neighborhood">Mahalle *</Label>
              <Select value={formData.neighborhood} onValueChange={(value) => handleChange('neighborhood', value)}>
                <SelectTrigger id="neighborhood">
                  <SelectValue placeholder="Seçiniz" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Atatürk Mah.">Atatürk Mah.</SelectItem>
                  <SelectItem value="Cumhuriyet Mah.">Cumhuriyet Mah.</SelectItem>
                  <SelectItem value="Gençlik Mah.">Gençlik Mah.</SelectItem>
                </SelectContent>
              </Select>
              {errors.neighborhood && <span className="text-sm text-destructive">{errors.neighborhood}</span>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="hasChildren">Çocuğunuz var mı?</Label>
              <Select 
                value={formData.hasChildren ? 'yes' : 'no'} 
                onValueChange={(value) => {
                  const hasKids = value === 'yes'
                  handleChange('hasChildren', hasKids)
                  if (!hasKids) handleChange('childrenCount', 0)
                }}
              >
                <SelectTrigger id="hasChildren">
                  <SelectValue placeholder="Seçiniz" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="no">Hayır</SelectItem>
                  <SelectItem value="yes">Evet</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.hasChildren && (
              <div className="flex flex-col gap-2">
                <Label htmlFor="childrenCount">Çocuk Sayısı</Label>
                <Input
                  id="childrenCount"
                  type="number"
                  min="1"
                  value={formData.childrenCount}
                  onChange={(e) => handleChange('childrenCount', parseInt(e.target.value) || 0)}
                />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="education">Eğitim Durumu *</Label>
            <Select value={formData.education} onValueChange={(value) => handleChange('education', value)}>
              <SelectTrigger id="education">
                <SelectValue placeholder="Seçiniz" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="primary">İlkokul</SelectItem>
                <SelectItem value="secondary">Ortaokul</SelectItem>
                <SelectItem value="high-school">Lise</SelectItem>
                <SelectItem value="bachelors">Üniversite</SelectItem>
                <SelectItem value="masters">Yüksek Lisans</SelectItem>
                <SelectItem value="doctorate">Doktora</SelectItem>
              </SelectContent>
            </Select>
            {errors.education && <span className="text-sm text-destructive">{errors.education}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="employment">İstihdam Durumu *</Label>
            <Select value={formData.employment} onValueChange={(value) => handleChange('employment', value)}>
              <SelectTrigger id="employment">
                <SelectValue placeholder="Seçiniz" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="full-time">Tam Zamanlı</SelectItem>
                <SelectItem value="part-time">Yarı Zamanlı</SelectItem>
                <SelectItem value="unemployed">İşsiz</SelectItem>
                <SelectItem value="homemaker">Ev Hanımı</SelectItem>
                <SelectItem value="student">Öğrenci</SelectItem>
              </SelectContent>
            </Select>
            {errors.employment && <span className="text-sm text-destructive">{errors.employment}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="householdIncome">Hane Geliri (₺) *</Label>
            <Input
              id="householdIncome"
              type="number"
              min="0"
              value={formData.householdIncome || ''}
              onChange={(e) => handleChange('householdIncome', parseInt(e.target.value) || 0)}
            />
            {errors.householdIncome && <span className="text-sm text-destructive">{errors.householdIncome}</span>}
          </div>

          <div className="flex flex-col gap-3 mt-4">
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? 'Kaydediliyor...' : 'Kayıt Ol'}
            </Button>
            
            <Button type="button" variant="ghost" onClick={onSwitchToLogin} className="w-full">
              Zaten hesabınız var mı? Giriş yapın
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
