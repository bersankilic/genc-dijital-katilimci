import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  FileText, 
  ChartBar, 
  ChatCircle, 
  CheckCircle, 
  ArrowRight,
  Megaphone,
  Lightbulb,
  HandHeart,
  ShieldCheck,
  Globe,
  Sparkle,
  ChartLine,
  UsersFour,
  CheckSquare,
  CaretRight
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface LandingPageProps {
  onGetStarted: () => void
  onLogin: () => void
}

export function LandingPage({ onGetStarted, onLogin }: LandingPageProps) {
  const [activeFeature, setActiveFeature] = useState(0)

  const stats = [
    { icon: UsersFour, value: '12,450+', label: 'Aktif Vatandaş', color: 'text-blue-600' },
    { icon: FileText, value: '247', label: 'Tamamlanan Önerge', color: 'text-emerald-600' },
    { icon: CheckSquare, value: '89,342', label: 'Toplam Oy', color: 'text-purple-600' },
    { icon: ChatCircle, value: '15,678', label: 'Yorum & Tartışma', color: 'text-orange-600' }
  ]

  const features = [
    {
      icon: CheckSquare,
      title: 'Demokratik Katılım',
      description: 'Belediye kararlarında doğrudan söz sahibi olun. Her vatandaşın eşit oy hakkıyla şeffaf karar alma süreçlerine katılın.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: Megaphone,
      title: 'Önerge Takibi',
      description: 'Tüm belediye önergelerini gerçek zamanlı takip edin. Oy sonuçlarını, tartışmaları ve karar süreçlerini şeffaf bir şekilde görüntüleyin.',
      color: 'bg-emerald-100 text-emerald-600'
    },
    {
      icon: ChatCircle,
      title: 'Yapıcı Diyalog',
      description: 'Diğer vatandaşlarla fikir alışverişinde bulunun. Önergeler hakkında yorumlarınızı paylaşın ve farklı bakış açılarını keşfedin.',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: ChartLine,
      title: 'Veri Odaklı Kararlar',
      description: 'Detaylı analizler ve istatistiklerle karar süreçlerini inceleyin. Demografik verilere dayalı şeffaf raporlara erişin.',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: ShieldCheck,
      title: 'Güvenli Sistem',
      description: 'Verileriniz güvende. Modern güvenlik standartlarıyla korunan platformda tek kişi-tek oy prensibiyle katılım sağlayın.',
      color: 'bg-red-100 text-red-600'
    },
    {
      icon: Globe,
      title: 'Her Yerden Erişim',
      description: 'Masaüstü, tablet veya mobil cihazınızdan kolayca erişin. 7/24 demokratik haklarınızı kullanın.',
      color: 'bg-cyan-100 text-cyan-600'
    }
  ]

  const howItWorks = [
    {
      step: '01',
      title: 'Kayıt Olun',
      description: 'Hızlı ve güvenli kayıt süreciyle platformumuza katılın. Demografik bilgileriniz sadece istatistiksel analizler için kullanılır.',
      icon: UsersFour
    },
    {
      step: '02',
      title: 'Önergeleri İnceleyin',
      description: 'Aktif ve tamamlanmış tüm belediye önergelerine erişin. Detaylı açıklamaları, belgeleri ve tartışmaları okuyun.',
      icon: FileText
    },
    {
      step: '03',
      title: 'Oyunuzu Kullanın',
      description: 'Her önerge için tek seferlik oy hakkınızı kullanın. Evet veya Hayır seçenekleriyle demokratik katılımınızı gösterin.',
      icon: CheckSquare
    },
    {
      step: '04',
      title: 'Tartışmaya Katılın',
      description: 'Düşüncelerinizi paylaşın, diğer vatandaşların görüşlerini okuyun ve yapıcı diyaloglara katılın.',
      icon: ChatCircle
    }
  ]

  const benefits = [
    {
      icon: Lightbulb,
      title: 'Şeffaflık',
      description: 'Her karar sürecini açık ve erişilebilir hale getiriyoruz'
    },
    {
      icon: HandHeart,
      title: 'Kapsayıcılık',
      description: 'Her yaştan ve kesimden vatandaşın sesini duyuyoruz'
    },
    {
      icon: CheckCircle,
      title: 'Hesap Verebilirlik',
      description: 'Alınan kararların takibini ve sonuçlarını izliyoruz'
    },
    {
      icon: Sparkle,
      title: 'İnovasyon',
      description: 'Modern teknoloji ile demokratik katılımı kolaylaştırıyoruz'
    }
  ]

  const testimonials = [
    {
      name: 'Ayşe Demir',
      role: 'Cumhuriyet Mah. Sakini',
      content: 'Platformun şeffaf yapısı sayesinde belediye kararlarında ilk kez gerçekten etkili olduğumu hissediyorum.',
      avatar: '👩'
    },
    {
      name: 'Mehmet Yılmaz',
      role: 'Atatürk Mah. Sakini',
      content: 'Önergeleri takip etmek ve fikirlerimi paylaşmak hiç bu kadar kolay olmamıştı. Harika bir sistem.',
      avatar: '👨'
    },
    {
      name: 'Zeynep Kaya',
      role: 'Gençlik Mah. Sakini',
      content: 'Gençler olarak sesimizi duyurabiliyoruz. Tartışmalar son derece yapıcı ve öğretici.',
      avatar: '👩‍🦱'
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <CheckSquare size={24} weight="bold" className="text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Dijital Katılım</h1>
                <p className="text-xs text-muted-foreground hidden md:block">Demokratik Belediyecilik Platformu</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={onLogin}>
                Giriş Yap
              </Button>
              <Button onClick={onGetStarted} className="gap-2">
                Başlayın
                <ArrowRight size={16} weight="bold" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background" />
        <div className="container mx-auto px-4 md:px-6 relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-semibold">
              <Sparkle size={16} className="mr-2 inline" weight="fill" />
              Yeni Nesil Belediyecilik
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Demokratik Katılımla
              <span className="block text-primary mt-2">Geleceği Birlikte Şekillendirelim</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Belediye kararlarında doğrudan söz sahibi olun. Şeffaf, erişilebilir ve demokratik katılım platformuyla 
              mahallenizdeki değişime katkıda bulunun.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" onClick={onGetStarted} className="gap-2 px-8">
                Hemen Katılın
                <ArrowRight size={20} weight="bold" />
              </Button>
              <Button size="lg" variant="outline" onClick={onLogin}>
                Zaten Üye misiniz? Giriş Yapın
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <stat.icon size={40} weight="bold" className={`mx-auto mb-3 ${stat.color}`} />
                    <div className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              Özellikler
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Platform Özellikleri
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Demokratik katılımı kolaylaştıran modern araçlar ve özelliklerle donatılmış platform
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onHoverStart={() => setActiveFeature(index)}
              >
                <Card className={`h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${activeFeature === index ? 'ring-2 ring-primary' : ''}`}>
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-4`}>
                      <feature.icon size={28} weight="bold" />
                    </div>
                    <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              Süreç
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Nasıl Çalışır?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              4 basit adımda demokratik katılımın bir parçası olun
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {howItWorks.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex gap-6">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
                            {item.step}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <item.icon size={24} weight="bold" className="text-primary" />
                            <h3 className="text-xl font-bold">{item.title}</h3>
                          </div>
                          <p className="text-muted-foreground leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <Badge variant="outline" className="mb-4">
                  Neden Biz?
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Demokratik Katılımın Gücünü Keşfedin
                </h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Modern teknoloji ile geleneksel demokrasiyi buluşturarak, her vatandaşın sesinin 
                  duyulduğu, şeffaf ve katılımcı bir yerel yönetim modeli sunuyoruz.
                </p>
                <div className="space-y-6">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-4"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                          <benefit.icon size={24} weight="bold" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">{benefit.title}</h3>
                        <p className="text-muted-foreground">{benefit.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl" />
                <Card className="relative">
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                        <CheckCircle size={32} weight="fill" className="text-emerald-600 flex-shrink-0" />
                        <div>
                          <div className="font-semibold">Güvenli & Şeffaf</div>
                          <div className="text-sm text-muted-foreground">Tüm verileriniz korunur</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                        <Users size={32} weight="fill" className="text-blue-600 flex-shrink-0" />
                        <div>
                          <div className="font-semibold">Kapsayıcı Platform</div>
                          <div className="text-sm text-muted-foreground">Herkes için erişilebilir</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                        <ChartBar size={32} weight="fill" className="text-purple-600 flex-shrink-0" />
                        <div>
                          <div className="font-semibold">Veri Odaklı</div>
                          <div className="text-sm text-muted-foreground">Gerçek zamanlı istatistikler</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              Kullanıcı Yorumları
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Vatandaşlarımız Ne Diyor?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Platform üzerinden katılım sağlayan vatandaşlarımızın deneyimleri
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="text-5xl mb-4">{testimonial.avatar}</div>
                    <p className="text-muted-foreground mb-6 leading-relaxed italic">
                      "{testimonial.content}"
                    </p>
                    <div className="border-t pt-4">
                      <div className="font-bold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Demokratik Katılımın Bir Parçası Olun
              </h2>
              <p className="text-lg md:text-xl mb-10 opacity-90 leading-relaxed">
                Belediye kararlarında söz sahibi olmak, mahallenizdeki değişime katkıda bulunmak 
                ve şeffaf bir yönetim için hemen platformumuza katılın.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  variant="secondary"
                  onClick={onGetStarted}
                  className="gap-2 px-8"
                >
                  Ücretsiz Başlayın
                  <ArrowRight size={20} weight="bold" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={onLogin}
                  className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  Giriş Yap
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-12 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <CheckSquare size={18} weight="bold" className="text-primary-foreground" />
                </div>
                <span className="font-bold">Dijital Katılım</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Demokratik belediyecilik için modern katılım platformu
              </p>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Platform</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors flex items-center gap-1"><CaretRight size={16} /> Özellikler</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors flex items-center gap-1"><CaretRight size={16} /> Nasıl Çalışır</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors flex items-center gap-1"><CaretRight size={16} /> Hakkımızda</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Destek</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors flex items-center gap-1"><CaretRight size={16} /> Yardım Merkezi</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors flex items-center gap-1"><CaretRight size={16} /> İletişim</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors flex items-center gap-1"><CaretRight size={16} /> SSS</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Yasal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors flex items-center gap-1"><CaretRight size={16} /> Gizlilik Politikası</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors flex items-center gap-1"><CaretRight size={16} /> Kullanım Koşulları</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors flex items-center gap-1"><CaretRight size={16} /> KVKK</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Dijital Katılım Platformu. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
