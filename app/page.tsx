import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-32">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Left: Text */}
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
                </span>
                Bilimsel olarak kanıtlanmış metod
              </div>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  1 yılda
                </span>{" "}
                günlük İngilizcedeki{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 rounded-xl bg-blue-600 px-3 py-1 font-extrabold text-white shadow-lg">
                    en sık kullanılan kelimelerin %90'ını
                  </span>
                  <span className="absolute inset-0 translate-x-1 translate-y-1 rounded-xl bg-blue-300/50"></span>
                </span>{" "}
                <span className="relative inline-block">
                  kalıcı öğrenin
                  <svg className="absolute -bottom-2 left-0 w-full text-blue-400" viewBox="0 0 200 12" preserveAspectRatio="none">
                    <path d="M0,7 Q50,3 100,7 T200,7" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round"/>
                  </svg>
                </span>
              </h1>

              <p className="mt-8 text-xl leading-relaxed text-slate-600">
                <span className="font-semibold text-blue-700">
                  "Geçen hafta öğrendiklerimi unuttum"
                </span>{" "}
                döngüsü bitti. Bilimsel aralıklı tekrar sistemiyle, her kelime tam unutmadan önce karşınıza çıkar.
              </p>

              <div className="mt-10 space-y-3">
                <div className="group flex items-start gap-4 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50/50 p-4 shadow-sm transition hover:shadow-md">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Akıllı önceliklendirme</p>
                    <p className="mt-1 text-sm text-slate-600">En çok kullanılan kelimelerden başlayın, ilk aylarda %60 anlama oranına ulaşın</p>
                  </div>
                </div>

                <div className="group flex items-start gap-4 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50/50 p-4 shadow-sm transition hover:shadow-md">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Ana dili seviyesinde içerik</p>
                    <p className="mt-1 text-sm text-slate-600">Profesyonel ses kayıtları ve doğal bağlam içinde örnekler</p>
                  </div>
                </div>

                <div className="group flex items-start gap-4 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50/50 p-4 shadow-sm transition hover:shadow-md">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-600 text-white shadow-lg">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Günde sadece 10–15 dakika</p>
                    <p className="mt-1 text-sm text-slate-600">Kısa oturumlar, kalıcı sonuçlar. Sistematik ilerleme garantili.</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="#"
                  className="group relative inline-flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-base font-semibold text-white shadow-xl transition hover:shadow-2xl hover:shadow-blue-500/50"
                >
                  <span className="relative z-10">Hemen Ücretsiz Başla</span>
                  <svg className="relative z-10 ml-2 h-5 w-5 transition group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-700 opacity-0 transition group-hover:opacity-100"></div>
                </a>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span><span className="font-semibold text-blue-700">100 kart</span> tamamen ücretsiz</span>
                </div>
              </div>
            </div>

            {/* Right: Enhanced Demo placeholder */}
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 opacity-20 blur-2xl"></div>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50 shadow-2xl">
                <div className="flex h-full items-center justify-center p-8">
                  <div className="text-center">
                    <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-xl">
                      <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                      </svg>
                    </div>
                    <p className="text-lg font-semibold text-slate-700">İnteraktif Demo</p>
                    <p className="mt-2 text-sm text-slate-500">Yakında burada canlı kart önizlemesi göreceksiniz</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced background accents */}
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-0 h-96 w-96 translate-x-20 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 opacity-20 blur-3xl"></div>
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 -translate-x-20 rounded-full bg-gradient-to-tr from-purple-400 to-blue-400 opacity-15 blur-3xl"></div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-4xl font-extrabold text-blue-600">10,000</div>
              <div className="mt-2 text-sm font-medium text-slate-600">Kelime Bankası</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-indigo-600">1,000</div>
              <div className="mt-2 text-sm font-medium text-slate-600">Örnek Cümle</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-purple-600">90%</div>
              <div className="mt-2 text-sm font-medium text-slate-600">Kapsama Oranı</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-blue-600">15dk</div>
              <div className="mt-2 text-sm font-medium text-slate-600">Günlük Süre</div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative isolate bg-gradient-to-b from-white to-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Nasıl <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Çalışır</span>
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-600">
              CEFR standardına uygun <span className="font-semibold text-blue-700">10.000 kelime</span> ve
              <span className="font-semibold text-blue-700"> 1.000 kritik cümle</span>. Her kart, tam unutmadan önce karşınıza çıkar.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div className="group relative overflow-hidden rounded-3xl border-2 border-slate-200 bg-white p-8 shadow-lg transition hover:border-blue-300 hover:shadow-2xl">
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 opacity-10 blur-2xl transition group-hover:opacity-20"></div>
              
              <div className="relative">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-lg">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">1</span>
                  A1–C2 Odak
                </div>
                
                <h3 className="mt-4 text-xl font-bold text-slate-900">
                  Frekans Sıralamalı İçerik
                </h3>
                
                <p className="mt-4 leading-relaxed text-slate-600">
                  İlk öğreneceğiniz kelimeler, günlük İngilizcede <span className="font-semibold text-blue-700">en sık kullanılanlar</span>. 
                  İlk 3.600 kelime ile cümlelerin <span className="font-semibold text-blue-700">%60'ını anlarsınız</span>.
                </p>

                <div className="mt-6 rounded-xl bg-blue-50 p-4">
                  <div className="text-sm font-semibold text-blue-900">Örnek İlerleme:</div>
                  <div className="mt-2 text-xs text-slate-600">
                    • 3 ay → 1.800 kelime → %45 anlama<br/>
                    • 6 ay → 3.600 kelime → %60 anlama<br/>
                    • 12 ay → 7.200 kelime → %85 anlama
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="group relative overflow-hidden rounded-3xl border-2 border-slate-200 bg-white p-8 shadow-lg transition hover:border-indigo-300 hover:shadow-2xl">
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 opacity-10 blur-2xl transition group-hover:opacity-20"></div>
              
              <div className="relative">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 text-xs font-bold text-white shadow-lg">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">2</span>
                  Kişiselleştirilmiş
                </div>
                
                <h3 className="mt-4 text-xl font-bold text-slate-900">
                  Bilimsel Aralıklı Tekrar
                </h3>
                
                <p className="mt-4 leading-relaxed text-slate-600">
                  Her kartınız için <span className="font-semibold text-indigo-700">unutma olasılığı</span> hesaplanır. 
                  Sistem, tam unutmadan hemen önce kartı gösterir—böylece <span className="font-semibold text-indigo-700">maksimum kalıcılık</span> sağlanır.
                </p>

                <div className="mt-6 rounded-xl bg-indigo-50 p-4">
                  <div className="text-sm font-semibold text-indigo-900">Akıllı Zamanlama:</div>
                  <div className="mt-2 text-xs text-slate-600">
                    Her doğru cevap → aralık uzar<br/>
                    Her yanlış cevap → aralık kısalır<br/>
                    Zorluk → öncelik artar
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="group relative overflow-hidden rounded-3xl border-2 border-slate-200 bg-white p-8 shadow-lg transition hover:border-purple-300 hover:shadow-2xl">
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 opacity-10 blur-2xl transition group-hover:opacity-20"></div>
              
              <div className="relative">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-xs font-bold text-white shadow-lg">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">3</span>
                  Sürdürülebilir
                </div>
                
                <h3 className="mt-4 text-xl font-bold text-slate-900">
                  Günde 10–15 Dakika Yeter
                </h3>
                
                <p className="mt-4 leading-relaxed text-slate-600">
                  Kısa, odaklı oturumlar. <span className="font-semibold text-purple-700">Tükenmişlik yok</span>, 
                  sadece günlük tutarlı ilerleme. Çok çalışmak değil, <span className="font-semibold text-purple-700">doğru zamanda çalışmak</span>.
                </p>

                <div className="mt-6 rounded-xl bg-purple-50 p-4">
                  <div className="text-sm font-semibold text-purple-900">Ideal Rutiniz:</div>
                  <div className="mt-2 text-xs text-slate-600">
                    Sabah kahvenizle 7 dk<br/>
                    Akşam molasında 8 dk<br/>
                    Haftalık 105 dk = Yılda 7.200 kelime
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Algorithm Explanation */}
          <div className="mt-16 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-1 shadow-2xl">
            <div className="rounded-3xl bg-white p-8 md:p-10">
              <div className="flex items-start gap-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg">
                  <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-900">Bilim Destekli Öğrenme</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">
                    Sistemimiz, her yanıtınızdan öğrenerek kartların gösterim aralıklarını <span className="font-semibold text-blue-700">dinamik olarak ayarlar</span>. 
                    Bu sayede <span className="font-semibold text-blue-700">aynı kalıcılık için %40 daha az süre</span> harcarsınız. 
                    Unutma eğrisiyle savaşmak yerine, onunla uyumlu çalışırsınız.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Value Proposition */}
      <section className="relative bg-slate-900 py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-4xl font-extrabold text-white sm:text-5xl">
              Neden Farklıyız?
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
              Binlerce saat boyunca her kelimeyi <span className="font-semibold text-blue-400">bağlam içinde</span> inceledik
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-700 bg-slate-800/50 p-8 backdrop-blur-sm">
              <div className="mb-4 inline-flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/20 text-red-400">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Diğer Uygulamalar</h3>
              </div>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="text-red-400">✗</span>
                  <span>Yüzeysel, makine çevirisi açıklamalar</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400">✗</span>
                  <span>Bağlam dışı, yapay örnek cümleler</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400">✗</span>
                  <span>Rastgele sıralama, verimsiz ilerleme</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400">✗</span>
                  <span>Robot seslendirme veya ses yok</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-blue-500/50 bg-gradient-to-br from-blue-900/50 to-indigo-900/50 p-8 shadow-2xl shadow-blue-500/20 backdrop-blur-sm">
              <div className="mb-4 inline-flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/20 text-green-400">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Bizim Sistemimiz</h3>
              </div>
              <ul className="space-y-3 text-slate-200">
                <li className="flex items-start gap-3">
                  <span className="text-green-400">✓</span>
                  <span><span className="font-semibold text-white">Ana dili seviyesinde</span> detaylı açıklamalar</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400">✓</span>
                  <span><span className="font-semibold text-white">Gerçek kullanımlardan</span> alınmış doğal örnekler</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400">✓</span>
                  <span><span className="font-semibold text-white">Frekans bazlı</span> akıllı sıralama</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400">✓</span>
                  <span><span className="font-semibold text-white">Profesyonel sesli</span> telaffuz kayıtları</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      /* Objections / FAQ Section */
<section className="relative isolate bg-white py-24">
  <div className="mx-auto max-w-4xl px-6">
    <h2 className="text-center text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
      Sıkça Sorulan Sorular
    </h2>

    <div className="mt-16 space-y-8">
      {/* Question 1 */}
      <div className="rounded-3xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50 p-8 shadow-lg">
        <h3 className="text-2xl font-bold text-slate-900">
          "Ama dilbilgisi olmazsa olmaz değil mi?"
        </h3>
        <div className="mt-4 space-y-4 text-slate-700">
          <p className="leading-relaxed">
            Elbette dilbilgisi önemli—ama <span className="font-semibold text-blue-700">doğru temeli atmak daha da önemli</span>. 
            Araştırmalar gösteriyor ki, <span className="font-semibold text-blue-700">8.000–10.000 kelime</span> bilmek, 
            ileri düzey metinlerin ve konuşmaların büyük bir bölümünü anlamayı sağlıyor.
          </p>
          <div className="rounded-2xl bg-blue-50 p-6">
            <p className="font-semibold text-blue-900">💡 Gerçek: Kelime dağarcığı = Anlama gücü</p>
            <p className="mt-2 text-sm text-slate-600">
              3.000 kelime ile %60 anlama, 7.000 kelime ile %85 anlama, 10.000 kelime ile %90+ anlama sağlarsınız.
            </p>
          </div>
          <p className="leading-relaxed">
            Bu yüzden önce <span className="font-semibold text-blue-700">"en çok kullanılan 10.000 kelime + 1.000 kritik cümle"</span> ile başlıyoruz.
            Dilbilgisini bu sağlam temelin üzerine eklemek çok daha hızlı ve kolay.
          </p>
        </div>
      </div>

      {/* Question 2 */}
      <div className="rounded-3xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50 p-8 shadow-lg">
        <h3 className="text-2xl font-bold text-slate-900">
          "Bu uygulama diğerlerinden ne farkı var?"
        </h3>
        <div className="mt-4 space-y-4 text-slate-700">
          <p className="leading-relaxed">
            <span className="font-semibold text-indigo-700">Kalite ve doğruluk</span>. Binlerce saat boyunca her kelimeyi inceledik:
          </p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <svg className="mt-1 h-5 w-5 shrink-0 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Bağlam içinde, <span className="font-semibold">gerçek kullanımlardan</span> alınmış örnekler</span>
            </li>
            <li className="flex items-start gap-3">
              <svg className="mt-1 h-5 w-5 shrink-0 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Ana dili seviyesinde <span className="font-semibold">detaylı açıklamalar</span></span>
            </li>
            <li className="flex items-start gap-3">
              <svg className="mt-1 h-5 w-5 shrink-0 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Profesyonel <span className="font-semibold">sesli telaffuz</span> her kelimede</span>
            </li>
            <li className="flex items-start gap-3">
              <svg className="mt-1 h-5 w-5 shrink-0 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span><span className="font-semibold">Kullanım sıklığına göre</span> akıllı sıralama</span>
            </li>
          </ul>
          <div className="rounded-2xl bg-indigo-50 p-6">
            <p className="font-semibold text-indigo-900">📊 Sonuç</p>
            <p className="mt-2 text-sm text-slate-600">
              "Bu kullanım doğru mu?" diye takılmadan, güvenle öğrenir ve akıcı ilerlersiniz.
            </p>
          </div>
        </div>
      </div>

      {/* Question 3 - Frequency Explanation */}
      <div className="rounded-3xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50 p-8 shadow-lg">
        <h3 className="text-2xl font-bold text-slate-900">
          "Neden kelime sıralaması bu kadar önemli?"
        </h3>
        <div className="mt-4 space-y-4 text-slate-700">
          <p className="leading-relaxed">
            Kullandığımız kelimeler <span className="font-semibold text-purple-700">kullanım sıklığına göre</span> özel olarak sıralanmış. 
            Yani <span className="font-semibold text-purple-700">en çok kullanacağınız kelimeleri</span> ilk önce öğrenirsiniz.
          </p>
          <div className="rounded-2xl bg-gradient-to-r from-purple-50 to-blue-50 p-6">
            <p className="mb-3 font-bold text-purple-900">🚀 İnanılmaz Hızlı İlerleme:</p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between rounded-lg bg-white p-3">
                <span className="font-semibold text-slate-800">İlk 1.000 kelime</span>
                <span className="rounded-full bg-purple-600 px-3 py-1 text-xs font-bold text-white">%40 anlama</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white p-3">
                <span className="font-semibold text-slate-800">İlk 3.000 kelime</span>
                <span className="rounded-full bg-purple-600 px-3 py-1 text-xs font-bold text-white">%60 anlama</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white p-3">
                <span className="font-semibold text-slate-800">İlk 7.000 kelime</span>
                <span className="rounded-full bg-purple-600 px-3 py-1 text-xs font-bold text-white">%85 anlama</span>
              </div>
            </div>
          </div>
          <p className="leading-relaxed">
            Günde 20 kelime öğrenmeyi seçerseniz, <span className="font-semibold text-purple-700">ilk 6 ay içinde</span> öğreneceğiniz 
            3.600 kelime, İngilizce cümlelerin yaklaşık <span className="font-semibold text-purple-700">%60'ını anlamanızı</span> sağlar!
          </p>
        </div>
      </div>
    </div>
  </div>

  <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-0 h-64 w-64 -translate-x-20 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 opacity-10 blur-3xl"></div>
</section>
      </>)}