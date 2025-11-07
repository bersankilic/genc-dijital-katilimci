# Genç Dijital Katılım Platformu

Belediye Dijital Katılım Platformu, yerel yönetimler ile vatandaşlar arasında dijital bir köprü kurarak demokratik katılımı artırmayı hedefleyen bir web uygulamasıdır. Bu platform, vatandaşların belediye tarafından sunulan önergelere, projelere ve anketlere doğrudan erişimini, oy kullanmasını ve yapıcı yorumlar bırakmasını sağlayarak şeffaf, hesap verebilir ve katılımcı bir yönetim anlayışını destekler.

---

##  Temel Özellikler

*   **Kullanıcı Dostu Arayüz:** React ve Shadcn/UI ile oluşturulmuş modern ve erişilebilir tasarım.
*   **Proje Önerisi Sunma:** Kullanıcıların detaylı proje formları doldurarak önerilerini sunabilmesi.
*   **Yönetici Paneli:** Sunulan projeleri yönetmek, raporları görüntülemek ve istatistikleri takip etmek için kapsamlı bir panel.
*   **Yapay Zeka Analizi:** Proje önerilerini analiz etmek için entegre edilmiş yapay zeka özellikleri.
*   **Yorum ve Tartışma:** Projeler hakkında topluluk üyelerinin yorum yapabilmesi ve fikir alışverişinde bulunabilmesi.

---

##  Teknolojiler

Bu proje, modern ve performans odaklı teknolojiler kullanılarak geliştirilmiştir:

*   **Frontend:** [React](https://reactjs.org/), [Vite](https://vitejs.dev/), [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/), [Shadcn/UI](https://ui.shadcn.com/)
*   **Veri Yönetimi:** [TanStack Query (React Query)](https://tanstack.com/query/v5)
*   **Form Yönetimi:** [React Hook Form](https://react-hook-form.com/), [Zod](https://zod.dev/)
*   **API İletişimi:** [Octokit](https://github.com/octokit/octokit.js) (GitHub API için)
*   **Veri Görselleştirme:** [Recharts](https://recharts.org/)
*   **Animasyonlar:** [Framer Motion](https://www.framer.com/motion/)

---

##  Kurulum ve Başlatma

Projeyi yerel makinenizde çalıştırmak için aşağıdaki adımları izleyin.

### Gereksinimler

*   [Node.js](https://nodejs.org/en/) (v18 veya üstü)
*   [npm](https://www.npmjs.com/) veya [yarn](https://yarnpkg.com/)

### Adımlar

1.  **Projeyi Klonlayın:**
    ```bash
    git clone https://github.com/kullanici-adiniz/proje-repo.git
    cd proje-repo
    ```

2.  **Bağımlılıkları Yükleyin:**
    Projenin ihtiyaç duyduğu tüm paketleri yükleyin.
    ```bash
    npm install
    ```
    *Not: PowerShell'de script çalıştırma hatası alırsanız, PowerShell'i yönetici olarak açıp `Set-ExecutionPolicy RemoteSigned` komutunu çalıştırın.*

3.  **Geliştirme Sunucusunu Başlatın:**
    Projeyi geliştirme modunda başlatın.
    ```bash
    npm run dev
    ```
    Uygulama varsayılan olarak `http://localhost:5173` adresinde çalışacaktır.

---

## scripts Mevcut Komutlar

`package.json` dosyasında tanımlanmış olan bazı kullanışlı komutlar:

*   `npm run dev`: Geliştirme sunucusunu başlatır.
*   `npm run build`: Projeyi üretim için derler ve `dist` klasörüne çıktısını oluşturur.
*   `npm run lint`: Kod stilini ve olası hataları kontrol eder.
*   `npm run preview`: Üretim derlemesinin yerel bir önizlemesini sunar.

---

##  Proje Yapısı

Projenin ana klasör yapısı aşağıdaki gibidir:

```
/src
|-- /components       # Yeniden kullanılabilir React bileşenleri
|   |-- /admin        # Yönetici paneli bileşenleri
|   |-- /auth         # Kimlik doğrulama (giriş/kayıt) bileşenleri
|   |-- /landing      # Açılış sayfası bileşenleri
|   |-- /proposals    # Proje önerileriyle ilgili bileşenler
|   `-- /ui           # Shadcn/UI tarafından sağlanan temel arayüz bileşenleri
|-- /hooks            # Özel React Hook'ları (useAuth, useProposals vb.)
|-- /lib              # Yardımcı fonksiyonlar, tipler ve genel mantık
|-- /styles           # Global stil dosyaları
|-- App.tsx           # Ana uygulama bileşeni ve yönlendirme (routing)
`-- main.tsx          # React uygulamasının başlangıç noktası
```


