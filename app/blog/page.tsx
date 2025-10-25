import Link from "next/link";
import { Clock, Calendar, ArrowRight, TrendingUp } from "lucide-react";

const DUMMY_POSTS = [
  {
    id: 1,
    title: "Aralıklı Tekrar Sistemi Nedir ve Neden Bu Kadar Etkili?",
    excerpt: "Bilimsel araştırmalarla kanıtlanmış aralıklı tekrar metodunun beyin üzerindeki etkilerini ve neden geleneksel öğrenme yöntemlerinden daha başarılı olduğunu keşfedin.",
    category: "Öğrenme Bilimi",
    readTime: "8 dk",
    date: "2025-01-15",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=500&fit=crop",
    featured: true
  },
  {
    id: 2,
    title: "İlk 1000 Kelimeyi Öğrenmek: Başlangıç Rehberi",
    excerpt: "İngilizce öğrenmeye yeni başlayanlar için temel 1000 kelimenin önemi ve bu kelimeleri etkili şekilde öğrenme stratejileri.",
    category: "Başlangıç Rehberi",
    readTime: "6 dk",
    date: "2025-01-12",
    imageUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&h=500&fit=crop",
    featured: false
  },
  {
    id: 3,
    title: "Günde 15 Dakika ile İngilizce Öğrenmek Mümkün mü?",
    excerpt: "Kısa ama düzenli çalışma oturumlarının uzun vadeli başarı üzerindeki etkisi ve günlük rutin oluşturma ipuçları.",
    category: "Motivasyon",
    readTime: "5 dk",
    date: "2025-01-10",
    imageUrl: "https://images.unsplash.com/photo-1501139083538-0139583c060f?w=800&h=500&fit=crop",
    featured: false
  },
  {
    id: 4,
    title: "Kelime Öğrenirken Yapılan 5 Büyük Hata",
    excerpt: "Çoğu öğrencinin düştüğü tuzaklar ve bu hataları nasıl önleyebileceğinize dair pratik öneriler.",
    category: "İpuçları",
    readTime: "7 dk",
    date: "2025-01-08",
    imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=500&fit=crop",
    featured: false
  },
  {
    id: 5,
    title: "Bağlam İçinde Öğrenmenin Gücü",
    excerpt: "Neden kelimeleri izole bir şekilde değil, cümleler ve hikayeler içinde öğrenmeliyiz? Araştırmalar ne diyor?",
    category: "Öğrenme Bilimi",
    readTime: "9 dk",
    date: "2025-01-05",
    imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=500&fit=crop",
    featured: false
  },
  {
    id: 6,
    title: "3 Ayda 3000 Kelime: Gerçek Kullanıcı Hikayesi",
    excerpt: "Ahmet'in sistemimizi kullanarak 3 ay içinde 3000 kelime öğrenme yolculuğu ve ipuçları.",
    category: "Başarı Hikayeleri",
    readTime: "6 dk",
    date: "2025-01-03",
    imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=500&fit=crop",
    featured: true
  },
  {
    id: 7,
    title: "Telaffuz Neden Önemli ve Nasıl Geliştirilebilir?",
    excerpt: "Doğru telaffuzun iletişimdeki rolü ve sesli öğrenme materyallerinden maksimum fayda sağlama yöntemleri.",
    category: "İpuçları",
    readTime: "7 dk",
    date: "2025-01-01",
    imageUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&h=500&fit=crop",
    featured: false
  },
  {
    id: 8,
    title: "CEFR Seviyeleri ve Kelime Dağarcığı İlişkisi",
    excerpt: "A1'den C2'ye kadar her seviyede ihtiyaç duyulan kelime sayısı ve hedef belirleme stratejileri.",
    category: "Başlangıç Rehberi",
    readTime: "10 dk",
    date: "2024-12-28",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop",
    featured: false
  },
  {
    id: 9,
    title: "Unutma Eğrisi: Beyniniz Bilgiyi Nasıl Kaybeder?",
    excerpt: "Hermann Ebbinghaus'un unutma eğrisi teorisi ve bu bilgiyi kullanarak öğrenme stratejinizi nasıl optimize edebilirsiniz.",
    category: "Öğrenme Bilimi",
    readTime: "8 dk",
    date: "2024-12-25",
    imageUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&h=500&fit=crop",
    featured: false
  }
];

const CATEGORIES = [
  "Tümü",
  "Öğrenme Bilimi",
  "Başlangıç Rehberi",
  "Motivasyon",
  "İpuçları",
  "Başarı Hikayeleri"
];

export default function BlogPage() {
  const featuredPost = DUMMY_POSTS.find(post => post.featured);
  const regularPosts = DUMMY_POSTS.filter(post => !post.featured || post.id !== featuredPost?.id);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 py-20">
        <div className="absolute inset-0 bg-grid-white/10" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-5xl font-extrabold text-white md:text-6xl">
            İngilizce Öğrenme Blogu
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-blue-100">
            Bilimsel araştırmalar, öğrenme ipuçları ve başarı hikayeleri ile dolu rehberimiz
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                className={`whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold transition ${
                  category === "Tümü"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-16">
        {/* Featured Post */}
        {featuredPost && (
          <section className="mb-16">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-orange-500" />
              <span className="text-sm font-bold uppercase tracking-wide text-orange-600">
                Öne Çıkan
              </span>
            </div>
            <Link href={`/blog/${featuredPost.id}`}>
              <div className="group relative overflow-hidden rounded-3xl border-2 border-slate-200 bg-white shadow-2xl transition hover:shadow-3xl">
                <div className="grid gap-8 md:grid-cols-2">
                  <div className="relative h-64 overflow-hidden md:h-auto">
                    <img
                      src={featuredPost.imageUrl}
                      alt={featuredPost.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden" />
                  </div>
                  <div className="flex flex-col justify-center p-8 md:p-12">
                    <div className="mb-4 inline-flex items-center gap-2 self-start rounded-full bg-blue-100 px-4 py-1 text-sm font-bold text-blue-700">
                      {featuredPost.category}
                    </div>
                    <h2 className="mb-4 text-3xl font-extrabold leading-tight text-slate-900 transition group-hover:text-blue-600 md:text-4xl">
                      {featuredPost.title}
                    </h2>
                    <p className="mb-6 text-lg text-slate-600">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center gap-6 text-sm text-slate-500">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(featuredPost.date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{featuredPost.readTime} okuma</span>
                      </div>
                    </div>
                    <div className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-600 transition group-hover:gap-4">
                      Devamını Oku
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* Blog Grid */}
        <section>
          <h2 className="mb-8 text-3xl font-extrabold text-slate-900">Tüm Yazılar</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {regularPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.id}`}>
                <article className="group h-full overflow-hidden rounded-2xl border-2 border-slate-200 bg-white shadow-lg transition hover:border-blue-300 hover:shadow-2xl">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                    <div className="absolute right-3 top-3">
                      <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-700 backdrop-blur-sm">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="mb-3 text-xl font-bold leading-tight text-slate-900 transition group-hover:text-blue-600">
                      {post.title}
                    </h3>
                    <p className="mb-4 text-sm text-slate-600 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(post.date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition group-hover:gap-3">
                      Oku
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="mt-20 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-1">
          <div className="rounded-3xl bg-white p-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-slate-900">
              Haftalık İpuçları ve Güncellemeler
            </h2>
            <p className="mb-8 text-lg text-slate-600">
              En yeni blog yazılarımızı ve öğrenme ipuçlarını kaçırmayın
            </p>
            <div className="mx-auto flex max-w-md gap-3">
              <input
                type="email"
                placeholder="E-posta adresiniz"
                className="flex-1 rounded-xl border-2 border-slate-200 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none"
              />
              <button className="whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:shadow-xl">
                Abone Ol
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="text-2xl font-bold text-slate-900">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  İngilizce Master
                </span>
              </div>
              <p className="mt-4 max-w-md text-slate-600">
                Bilimsel aralıklı tekrar sistemiyle İngilizce kelime öğrenmenin en etkili yolu.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900">Ürün</h4>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li><Link href="#" className="transition hover:text-blue-600">Özellikler</Link></li>
                <li><Link href="#" className="transition hover:text-blue-600">Fiyatlandırma</Link></li>
                <li><Link href="#" className="transition hover:text-blue-600">Mobil Uygulama</Link></li>
                <li><Link href="#" className="transition hover:text-blue-600">Blog</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900">Destek</h4>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li><Link href="#" className="transition hover:text-blue-600">Yardım Merkezi</Link></li>
                <li><Link href="#" className="transition hover:text-blue-600">İletişim</Link></li>
                <li><Link href="#" className="transition hover:text-blue-600">Gizlilik Politikası</Link></li>
                <li><Link href="#" className="transition hover:text-blue-600">Kullanım Şartları</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-200 pt-8 text-center text-sm text-slate-600">
            <p>&copy; 2025 İngilizce Master. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}