import { Proposal, User, Vote, Comment } from './types'

export function getProposalStatus(proposal: Proposal): 'upcoming' | 'active' | 'completed' {
  const now = new Date()
  const startDate = new Date(proposal.votingStartDate)
  const endDate = new Date(proposal.votingEndDate)

  if (now < startDate) return 'upcoming'
  if (now > endDate) return 'completed'
  return 'active'
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('tr-TR', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
}

export function formatDateTime(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('tr-TR', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function calculateAge(birthDate: string): number {
  const today = new Date()
  const birth = new Date(birthDate)
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  
  return age
}

export function isValidAge(birthDate: string): boolean {
  const age = calculateAge(birthDate)
  return age >= 18 && age <= 30
}

export function getUserDisplayName(user: User): string {
  return `${user.firstName} ${user.lastName}`
}

export function getStatusColor(status: 'upcoming' | 'active' | 'completed'): string {
  switch (status) {
    case 'active':
      return 'bg-green-500'
    case 'completed':
      return 'bg-gray-400'
    case 'upcoming':
      return 'bg-blue-500'
  }
}

export function getStatusLabel(status: 'upcoming' | 'active' | 'completed'): string {
  switch (status) {
    case 'active':
      return 'Aktif'
    case 'completed':
      return 'Tamamlandı'
    case 'upcoming':
      return 'Yaklaşan'
  }
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

const turkishFirstNamesMale = [
  'Ahmet', 'Mehmet', 'Mustafa', 'Ali', 'Hasan', 'Hüseyin', 'İbrahim', 'Ömer', 'Yusuf', 'Murat',
  'Emre', 'Burak', 'Can', 'Cem', 'Serkan', 'Oğuz', 'Barış', 'Eren', 'Kerem', 'Onur',
  'Deniz', 'Tolga', 'Volkan', 'Fatih', 'Kadir', 'Selim', 'Taner', 'Umut', 'Kemal', 'Engin'
]

const turkishFirstNamesFemale = [
  'Ayşe', 'Fatma', 'Emine', 'Hatice', 'Zeynep', 'Elif', 'Merve', 'Selin', 'Ebru', 'Burcu',
  'Seda', 'Özge', 'Pınar', 'Cansu', 'Gizem', 'Defne', 'Esra', 'Sevgi', 'Aylin', 'Cemre',
  'Tuğba', 'Yasemin', 'Duygu', 'Şeyma', 'Ceren', 'Hilal', 'Melis', 'Derya', 'Serap', 'Nilüfer'
]

const turkishLastNames = [
  'Yılmaz', 'Kaya', 'Demir', 'Çelik', 'Şahin', 'Yıldız', 'Yıldırım', 'Öztürk', 'Aydın', 'Özdemir',
  'Arslan', 'Doğan', 'Kılıç', 'Aslan', 'Çetin', 'Kara', 'Koç', 'Kurt', 'Özkan', 'Şimşek',
  'Erdoğan', 'Aksoy', 'Güneş', 'Polat', 'Bulut', 'Avcı', 'Sarı', 'Taş', 'Korkmaz', 'Çakır',
  'Çiftçi', 'Karaca', 'Bozkurt', 'Tekin', 'Tunç', 'Yavuz', 'Güler', 'Türk', 'Özer', 'Demirci'
]

function randomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomDate(startYear: number, endYear: number): string {
  const start = new Date(startYear, 0, 1)
  const end = new Date(endYear, 11, 31)
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
  return date.toISOString().split('T')[0]
}

export function generateRandomUser(): User {
  const gender = Math.random() > 0.5 ? 'male' : 'female'
  const firstName = gender === 'male' 
    ? randomElement(turkishFirstNamesMale)
    : randomElement(turkishFirstNamesFemale)
  const lastName = randomElement(turkishLastNames)
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${randomInt(1, 999)}@example.com`
  
  const maritalStatus = randomElement(['single', 'married', 'divorced'] as const)
  const hasChildren = maritalStatus === 'married' ? Math.random() > 0.4 : Math.random() > 0.8
  const childrenCount = hasChildren ? randomInt(1, 3) : 0
  
  const education = randomElement([
    'primary', 'secondary', 'high-school', 'bachelors', 'masters', 'doctorate'
  ] as const)
  
  const employment = randomElement([
    'full-time', 'part-time', 'unemployed', 'homemaker', 'student'
  ] as const)
  
  const incomeRanges = [15000, 25000, 35000, 50000, 75000, 100000, 150000]
  const householdIncome = randomElement(incomeRanges)
  
  const neighborhood = randomElement([
    'Atatürk Mah.', 'Cumhuriyet Mah.', 'Gençlik Mah.'
  ] as const)
  
  const birthDate = randomDate(1994, 2006)
  
  return {
    id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    email,
    password: '123456',
    firstName,
    lastName,
    gender,
    birthDate,
    maritalStatus,
    hasChildren,
    childrenCount: hasChildren ? childrenCount : undefined,
    education,
    employment,
    householdIncome,
    neighborhood,
    role: 'citizen',
    createdAt: new Date().toISOString()
  }
}

export function generateRandomUsers(count: number): User[] {
  const users: User[] = []
  const usedEmails = new Set<string>()
  
  let attempts = 0
  const maxAttempts = count * 3
  
  while (users.length < count && attempts < maxAttempts) {
    attempts++
    const user = generateRandomUser()
    
    if (!usedEmails.has(user.email)) {
      usedEmails.add(user.email)
      users.push(user)
    }
  }
  
  return users
}

export function generateRandomVotes(
  count: number, 
  users: User[], 
  proposals: Proposal[],
  existingVotes: Vote[]
): Vote[] {
  if (users.length === 0 || proposals.length === 0) {
    return []
  }

  const votes: Vote[] = []
  const existingVoteKeys = new Set(
    existingVotes.map(v => `${v.userId}-${v.proposalId}`)
  )
  
  let attempts = 0
  const maxAttempts = count * 3
  
  while (votes.length < count && attempts < maxAttempts) {
    attempts++
    
    const user = randomElement(users)
    const proposal = randomElement(proposals)
    const voteKey = `${user.id}-${proposal.id}`
    
    if (!existingVoteKeys.has(voteKey)) {
      const voteValue = Math.random() > 0.5 ? 'yes' : 'no'
      
      const vote: Vote = {
        id: `vote-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        proposalId: proposal.id,
        userId: user.id,
        vote: voteValue,
        createdAt: new Date().toISOString()
      }
      
      votes.push(vote)
      existingVoteKeys.add(voteKey)
    }
  }
  
  return votes
}

const commentTemplates = [
  'Bu önergeyi destekliyorum. Mahalle için çok faydalı olacak.',
  'Kesinlikle gerekli bir proje. Ne zaman başlanacak?',
  'Bütçe konusunda endişelerim var. Daha fazla detay paylaşılabilir mi?',
  'Bu önergenin gerçekleşmesi için elimizden geleni yapmaya hazırız.',
  'Alternatif çözümler değerlendirilmeli. Daha uygun maliyetli seçenekler olabilir.',
  'Çevre üzerindeki etkilerinin değerlendirilmesini istiyorum.',
  'Bölge sakinleri olarak bu projeye ihtiyacımız var.',
  'Öncelikler farklı olmalı. Başka acil ihtiyaçlar var.',
  'Projenin sürdürülebilirliği konusunda bilgi alabilir miyiz?',
  'Harika bir fikir! Sonunda doğru adımlar atılıyor.',
  'Uygulama aşamasında halkın katılımı nasıl sağlanacak?',
  'Bu kadar harcamaya gerek var mı? Daha basit çözümler olabilir.',
  'Trafik sorununu nasıl çözeceğiz? Bu yönüyle eksik.',
  'Komşu mahalleler için de benzer projeler düşünülmeli.',
  'Zamanlaması çok uygun, hemen başlanmalı.',
  'Bu önergenin detaylarını inceleyen bir rapor var mı?',
  'Yeşil alan projelerine öncelik verilmesi gerekir.',
  'Yaşlılar ve engelliler için erişilebilirlik düşünülmüş mü?',
  'Daha fazla park ve rekreasyon alanı istiyoruz.',
  'Güvenlik önlemleri yeterli mi? Bu konuda endişeliyim.',
  'Çocuklar için güvenli alanlar oluşturulmalı.',
  'Ulaşım bağlantıları iyileştirilmeli.',
  'Kültürel miras korunmalı, modern projelerle dengelenebilir.',
  'Ekonomik etkilerinin analizi yapılmış mı?',
  'İş imkanları yaratacak projeler desteklenmeli.',
  'Altyapı sorunları çözülmeden bu mümkün olmaz.',
  'Şeffaf bir süreç bekliyoruz. Düzenli bilgilendirme önemli.',
  'Halkın görüşü gerçekten dikkate alınıyor mu?',
  'Bu proje için gönüllü olmak istiyorum.',
  'Benzer örneklerin başarı oranları nedir?',
  'İklim değişikliği etkisi düşünülmeli.',
  'Sokak hayvanları için de düşünce gösterilmesi sevindirici.',
  'Gençlere yönelik aktivite alanları gerekli.',
  'Bisiklet yolları mutlaka olmalı.',
  'Gürültü kirliliği konusu ele alınmalı.',
  'Bölgedeki küçük esnafı nasıl etkileyecek?',
  'Tarihi dokuyu bozmamalıyız.',
  'Daha çok ağaç dikilmesi şart.',
  'Hava kalitesi iyileştirilmeli.',
  'Toplu taşıma erişimi artırılmalı.',
  'Bölgeye sosyal tesis kazandırılması güzel olur.',
  'Proje süresi çok uzun görünüyor.',
  'Acil durum planları da düşünülmeli.',
  'Komşularla konuştuk, herkes memnun.',
  'İhtiyaçlarımızı tam olarak karşılamıyor.',
  'Tasarım aşamasında halk katılımı olacak mı?',
  'Bakım maliyetleri hesaplanmış mı?',
  'Bu bölgede yaşayanlar olarak teşekkür ederiz.',
  'Alternatif lokasyon düşünülmeli.',
  'Etki değerlendirme raporu yayınlanmalı.'
]

export function generateRandomComments(
  count: number,
  users: User[],
  proposals: Proposal[]
): Comment[] {
  if (users.length === 0 || proposals.length === 0) {
    return []
  }

  const comments: Comment[] = []
  const now = Date.now()
  
  for (let i = 0; i < count; i++) {
    const user = randomElement(users)
    const proposal = randomElement(proposals)
    const content = randomElement(commentTemplates)
    
    const timestamp = now - randomInt(0, 30 * 24 * 60 * 60 * 1000)
    
    const comment: Comment = {
      id: `comment-${timestamp}-${Math.random().toString(36).substr(2, 9)}`,
      proposalId: proposal.id,
      userId: user.id,
      content,
      createdAt: new Date(timestamp).toISOString()
    }
    
    comments.push(comment)
  }
  
  return comments.sort((a, b) => 
    new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  )
}
