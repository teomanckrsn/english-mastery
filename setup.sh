#!/bin/bash

# ============================================
# English Mastery — Tek Komutla Kurulum
# Mac'te çalıştır: bash setup.sh
# ============================================

echo ""
echo "╔══════════════════════════════════════════════╗"
echo "║  🇺🇸 English Mastery — Kurulum Başlıyor       ║"
echo "╚══════════════════════════════════════════════╝"
echo ""

# 1. Node.js kontrolü
if ! command -v node &> /dev/null; then
    echo "❌ Node.js bulunamadı. Kuruluyor..."
    if command -v brew &> /dev/null; then
        brew install node
    else
        echo "Homebrew kuruluyor..."
        /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
        brew install node
    fi
else
    echo "✅ Node.js $(node -v) mevcut"
fi

# 2. Git kontrolü
if ! command -v git &> /dev/null; then
    echo "❌ Git bulunamadı. Kuruluyor..."
    brew install git
else
    echo "✅ Git $(git --version | cut -d' ' -f3) mevcut"
fi

# 3. Bağımlılıkları kur
echo ""
echo "📦 Bağımlılıklar kuruluyor..."
npm install

# 4. Build et
echo ""
echo "🔨 Proje build ediliyor..."
npm run build

echo ""
echo "✅ Kurulum tamamlandı!"
echo ""
echo "╔══════════════════════════════════════════════╗"
echo "║  Şimdi ne yapacaksın:                        ║"
echo "╠══════════════════════════════════════════════╣"
echo "║                                              ║"
echo "║  1. Test et:                                 ║"
echo "║     npm run dev                              ║"
echo "║     → Chrome'da localhost:3000 aç            ║"
echo "║                                              ║"
echo "║  2. GitHub'a yükle:                          ║"
echo "║     bash github-push.sh                      ║"
echo "║     → Sana adım adım soracak                ║"
echo "║                                              ║"
echo "║  3. Vercel'e deploy et:                      ║"
echo "║     npx vercel                               ║"
echo "║     → 2 dakikada live site                   ║"
echo "║                                              ║"
echo "╚══════════════════════════════════════════════╝"
echo ""
