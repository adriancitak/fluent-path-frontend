"use client";

import React, { useState } from 'react';
import { Volume2, TrendingUp, Flame, Calendar, Award } from 'lucide-react';

const DUMMY_CARDS = [
  {
    id: 1,
    word: "Serendipity",
    translation: "Tesadüf eseri güzel bir şey bulmak",
    explanation: "Beklenmedik bir şekilde hoş bir şey keşfetme durumu",
    sampleSentence: "Finding that old bookstore was pure serendipity.",
    sampleSentenceTranslation: "O eski kitapçıyı bulmak tamamen tesadüftü.",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    word: "Ephemeral",
    translation: "Geçici, kısa ömürlü",
    explanation: "Çok kısa süren, kalıcı olmayan",
    sampleSentence: "The beauty of cherry blossoms is ephemeral.",
    sampleSentenceTranslation: "Kiraz çiçeklerinin güzelliği geçicidir.",
    imageUrl: "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    word: "Resilient",
    translation: "Dayanıklı, toparlanabilen",
    explanation: "Zorluklardan sonra hızlıca toparlanabilen",
    sampleSentence: "Children are remarkably resilient after difficult experiences.",
    sampleSentenceTranslation: "Çocuklar zor deneyimlerden sonra olağanüstü dayanıklıdır.",
    imageUrl: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    word: "Ambiguous",
    translation: "Belirsiz, çok anlamlı",
    explanation: "Birden fazla anlama gelebilen, net olmayan",
    sampleSentence: "His answer was deliberately ambiguous.",
    sampleSentenceTranslation: "Onun cevabı kasıtlı olarak belirsizdі.",
    imageUrl: "https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    word: "Eloquent",
    translation: "Güzel konuşan, etkili",
    explanation: "Düşüncelerini açık ve etkileyici şekilde ifade edebilen",
    sampleSentence: "She gave an eloquent speech about climate change.",
    sampleSentenceTranslation: "İklim değişikliği hakkında etkileyici bir konuşma yaptı.",
    imageUrl: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&h=300&fit=crop"
  },
  {
    id: 6,
    word: "Diligent",
    translation: "Çalışkan, özenli",
    explanation: "İşini büyük dikkat ve özenle yapan",
    sampleSentence: "She was a diligent student who never missed class.",
    sampleSentenceTranslation: "Hiç ders kaçırmayan çalışkan bir öğrenciydi.",
    imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop"
  },
  {
    id: 7,
    word: "Profound",
    translation: "Derin, köklü",
    explanation: "Çok derin düşünce veya anlam içeren",
    sampleSentence: "The book had a profound impact on my thinking.",
    sampleSentenceTranslation: "Kitap düşüncelerimde derin bir etki yarattı.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop"
  },
  {
    id: 8,
    word: "Meticulous",
    translation: "Titiz, ayrıntılara özen gösteren",
    explanation: "Her detaya dikkat eden, son derece özenli",
    sampleSentence: "He kept meticulous records of all transactions.",
    sampleSentenceTranslation: "Tüm işlemlerin titiz kayıtlarını tuttu.",
    imageUrl: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=300&fit=crop"
  },
  {
    id: 9,
    word: "Ubiquitous",
    translation: "Her yerde bulunan",
    explanation: "Aynı anda veya sürekli olarak her yerde görünen",
    sampleSentence: "Smartphones have become ubiquitous in modern society.",
    sampleSentenceTranslation: "Akıllı telefonlar modern toplumda her yerde bulunur hale geldi.",
    imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop"
  },
  {
    id: 10,
    word: "Tenacious",
    translation: "Azimli, kararlı",
    explanation: "Hedefine ulaşmak için ısrarcı ve kararlı",
    sampleSentence: "Her tenacious efforts finally paid off.",
    sampleSentenceTranslation: "Azimli çabaları sonunda karşılığını buldu.",
    imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop"
  }
];

// Generate dummy activity data for the heatmap
const generateActivityData = () => {
  const data = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString().split('T')[0],
      count: Math.random() > 0.3 ? Math.floor(Math.random() * 50) : 0
    });
  }
  return data;
};

const ActivityHeatmap = () => {
  const activityData = generateActivityData();
  const weeks = [];
  
  for (let i = 0; i < activityData.length; i += 7) {
    weeks.push(activityData.slice(i, i + 7));
  }

  const getColor = (count) => {
    if (count === 0) return 'bg-slate-100';
    if (count < 10) return 'bg-blue-200';
    if (count < 20) return 'bg-blue-400';
    if (count < 30) return 'bg-blue-600';
    return 'bg-blue-800';
  };

  return (
    <div className="overflow-x-auto">
      <div className="inline-flex gap-1">
        {weeks.map((week, weekIdx) => (
          <div key={weekIdx} className="flex flex-col gap-1">
            {week.map((day, dayIdx) => (
              <div
                key={dayIdx}
                className={`h-3 w-3 rounded-sm ${getColor(day.count)}`}
                title={`${day.date}: ${day.count} cards`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default function CardStudyUI() {
  const [studyStarted, setStudyStarted] = useState(false);
  const [newCardsPerDay, setNewCardsPerDay] = useState(20);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [cards] = useState(DUMMY_CARDS);

  const newCards = 15;
  const dueCards = 23;
  const currentStreak = 12;
  const longestStreak = 45;
  const totalCards = 567;

  const estimatedTime = Math.ceil(newCardsPerDay * 0.75);

  const playAudio = () => {
    // Simulated audio play
    console.log('Playing audio...');
  };

  const handleRating = (rating) => {
    if (currentCardIndex < cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setShowAnswer(false);
    } else {
      // Session complete
      setStudyStarted(false);
      setCurrentCardIndex(0);
      setShowAnswer(false);
    }
  };

  const currentCard = cards[currentCardIndex];

  if (!studyStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-extrabold text-slate-900">
              Bugünün <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Çalışması</span>
            </h1>
            <p className="mt-2 text-slate-600">Kelimelerinizi gözden geçirin ve yenilerini öğrenin</p>
          </div>

          {/* Stats Cards */}
          <div className="mb-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border-2 border-blue-200 bg-white p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-600">Yeni Kartlar</p>
                  <p className="mt-1 text-3xl font-extrabold text-blue-600">{newCards}</p>
                </div>
                <div className="rounded-xl bg-blue-100 p-3">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-indigo-200 bg-white p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-600">Tekrar Kartları</p>
                  <p className="mt-1 text-3xl font-extrabold text-indigo-600">{dueCards}</p>
                </div>
                <div className="rounded-xl bg-indigo-100 p-3">
                  <Calendar className="h-6 w-6 text-indigo-600" />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-purple-200 bg-white p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-600">Toplam Kart</p>
                  <p className="mt-1 text-3xl font-extrabold text-purple-600">{totalCards}</p>
                </div>
                <div className="rounded-xl bg-purple-100 p-3">
                  <Award className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </div>
          </div>

          {/* New Cards Selector */}
          <div className="mb-8 rounded-2xl border-2 border-slate-200 bg-white p-8 shadow-lg">
            <div className="mb-6">
              <label className="block text-lg font-bold text-slate-900">
                Günlük Yeni Kart Sayısı: <span className="text-blue-600">{newCardsPerDay}</span>
              </label>
              <p className="mt-1 text-sm text-slate-600">
                Tahmini süre: <span className="font-semibold text-blue-600">{estimatedTime} dakika</span>
              </p>
            </div>
            <input
              type="range"
              min="5"
              max="30"
              step="5"
              value={newCardsPerDay}
              onChange={(e) => setNewCardsPerDay(Number(e.target.value))}
              className="h-3 w-full cursor-pointer appearance-none rounded-full bg-slate-200 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-blue-600 [&::-webkit-slider-thumb]:to-indigo-600 [&::-webkit-slider-thumb]:shadow-lg"
            />
            <div className="mt-3 flex justify-between text-xs font-semibold text-slate-500">
              <span>5</span>
              <span>10</span>
              <span>15</span>
              <span>20</span>
              <span>25</span>
              <span>30</span>
            </div>
          </div>

          {/* Activity Heatmap */}
          <div className="mb-8 rounded-2xl border-2 border-slate-200 bg-white p-8 shadow-lg">
            <h3 className="mb-4 text-lg font-bold text-slate-900">Aktivite Geçmişi</h3>
            <ActivityHeatmap />
            <div className="mt-4 flex items-center justify-end gap-2 text-xs text-slate-600">
              <span>Az</span>
              <div className="flex gap-1">
                <div className="h-3 w-3 rounded-sm bg-slate-100" />
                <div className="h-3 w-3 rounded-sm bg-blue-200" />
                <div className="h-3 w-3 rounded-sm bg-blue-400" />
                <div className="h-3 w-3 rounded-sm bg-blue-600" />
                <div className="h-3 w-3 rounded-sm bg-blue-800" />
              </div>
              <span>Çok</span>
            </div>
          </div>

          {/* Streak Stats */}
          <div className="mb-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-white p-6 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-orange-100 p-3">
                  <Flame className="h-8 w-8 text-orange-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-600">Güncel Seri</p>
                  <p className="text-3xl font-extrabold text-orange-600">{currentStreak} gün</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-white p-6 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-yellow-100 p-3">
                  <Award className="h-8 w-8 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-600">En Uzun Seri</p>
                  <p className="text-3xl font-extrabold text-yellow-600">{longestStreak} gün</p>
                </div>
              </div>
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={() => setStudyStarted(true)}
            className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6 text-xl font-bold text-white shadow-2xl transition hover:scale-105 hover:shadow-blue-500/50"
          >
            Çalışmaya Başla ({newCards + dueCards} kart)
          </button>
        </div>
      </div>
    );
  }

  // Study Session View
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="w-full max-w-2xl">
        {/* Progress */}
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-700">
            <span>İlerleme</span>
            <span>{currentCardIndex + 1} / {cards.length}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-300"
              style={{ width: `${((currentCardIndex + 1) / cards.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Card */}
        <div className="relative mb-8 rounded-3xl border-4 border-slate-200 bg-white p-8 shadow-2xl" style={{ minHeight: '500px' }}>
          {!showAnswer ? (
            // Front of Card
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-6 flex items-center gap-3">
                <h2 className="text-5xl font-extrabold text-slate-900">{currentCard.word}</h2>
                <button
                  onClick={playAudio}
                  className="rounded-full bg-blue-100 p-3 transition hover:bg-blue-200"
                >
                  <Volume2 className="h-6 w-6 text-blue-600" />
                </button>
              </div>

              <p className="mb-8 max-w-lg text-lg italic text-slate-600">
                "{currentCard.sampleSentence}"
              </p>

              <img
                src={currentCard.imageUrl}
                alt={currentCard.word}
                className="mb-8 h-64 w-full rounded-2xl object-cover shadow-lg"
              />

              <button
                onClick={() => setShowAnswer(true)}
                className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:scale-105"
              >
                Cevabı Göster
              </button>
            </div>
          ) : (
            // Back of Card
            <div className="flex h-full flex-col">
              <div className="mb-6 flex items-center gap-3">
                <h2 className="text-4xl font-extrabold text-slate-900">{currentCard.word}</h2>
                <button
                  onClick={playAudio}
                  className="rounded-full bg-blue-100 p-3 transition hover:bg-blue-200"
                >
                  <Volume2 className="h-5 w-5 text-blue-600" />
                </button>
              </div>

              <div className="mb-6 rounded-2xl bg-blue-50 p-6">
                <p className="text-xl font-bold text-blue-900">{currentCard.translation}</p>
                {currentCard.explanation && (
                  <p className="mt-2 text-sm text-slate-700">{currentCard.explanation}</p>
                )}
              </div>

              <div className="mb-6">
                <div className="mb-2 flex items-center gap-2">
                  <p className="font-semibold text-slate-700">Örnek Cümle:</p>
                  <button
                    onClick={playAudio}
                    className="rounded-full bg-indigo-100 p-2 transition hover:bg-indigo-200"
                  >
                    <Volume2 className="h-4 w-4 text-indigo-600" />
                  </button>
                </div>
                <p className="mb-2 italic text-slate-900">"{currentCard.sampleSentence}"</p>
                <p className="text-sm text-slate-600">{currentCard.sampleSentenceTranslation}</p>
              </div>

              <img
                src={currentCard.imageUrl}
                alt={currentCard.word}
                className="mb-6 h-48 w-full rounded-2xl object-cover shadow-lg"
              />

              {/* Rating Buttons */}
              <div className="mt-auto grid grid-cols-4 gap-3">
                <button
                  onClick={() => handleRating(1)}
                  className="rounded-xl bg-red-500 py-3 font-bold text-white transition hover:bg-red-600"
                >
                  Tekrar
                </button>
                <button
                  onClick={() => handleRating(2)}
                  className="rounded-xl bg-orange-500 py-3 font-bold text-white transition hover:bg-orange-600"
                >
                  Zor
                </button>
                <button
                  onClick={() => handleRating(3)}
                  className="rounded-xl bg-green-500 py-3 font-bold text-white transition hover:bg-green-600"
                >
                  İyi
                </button>
                <button
                  onClick={() => handleRating(4)}
                  className="rounded-xl bg-blue-500 py-3 font-bold text-white transition hover:bg-blue-600"
                >
                  Kolay
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Exit Button */}
        <button
          onClick={() => {
            setStudyStarted(false);
            setCurrentCardIndex(0);
            setShowAnswer(false);
          }}
          className="w-full rounded-xl border-2 border-slate-300 bg-white py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Çalışmayı Bitir
        </button>
      </div>
    </div>
  );
}