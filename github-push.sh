#!/bin/bash

# ============================================
# GitHub'a otomatik yükleme scripti
# Mac'te çalıştır: bash github-push.sh
# ============================================

echo ""
echo "╔══════════════════════════════════════════════╗"
echo "║  🐙 GitHub'a Yükleme — Adım Adım            ║"
echo "╚══════════════════════════════════════════════╝"
echo ""

# GitHub kullanıcı adını sor
echo "GitHub kullanıcı adını yaz (ör: teomancakirsen):"
read -r GITHUB_USERNAME

if [ -z "$GITHUB_USERNAME" ]; then
    echo "❌ Kullanıcı adı boş olamaz!"
    exit 1
fi

echo ""
echo "📋 Şimdi GitHub Personal Access Token lazım."
echo ""
echo "Token yoksa şu adımları yap:"
echo "  1. github.com → sağ üst profil foto → Settings"
echo "  2. Sol menüde en altta: Developer settings"
echo "  3. Personal access tokens → Tokens (classic)"
echo "  4. Generate new token (classic)"
echo "  5. Note: english-mastery"
echo "  6. Expiration: 90 days"
echo "  7. Scope: 'repo' kutusunu işaretle ✅"
echo "  8. Generate token → kopyala"
echo ""
echo "Token'ı yapıştır (görünmeyecek, normal):"
read -rs GITHUB_TOKEN

if [ -z "$GITHUB_TOKEN" ]; then
    echo "❌ Token boş olamaz!"
    exit 1
fi

echo ""
echo "🔄 GitHub'da repo oluşturuluyor..."

# GitHub API ile repo oluştur
HTTP_CODE=$(curl -s -o /tmp/gh-response.json -w "%{http_code}" \
  -X POST \
  -H "Authorization: token $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github.v3+json" \
  https://api.github.com/user/repos \
  -d '{
    "name": "english-mastery",
    "description": "AI-powered English learning app for Turkish speakers in the USA. Built with React + Vite + Claude AI.",
    "private": false,
    "has_issues": true,
    "has_projects": false,
    "has_wiki": false
  }')

if [ "$HTTP_CODE" = "201" ]; then
    echo "✅ Repo oluşturuldu: github.com/$GITHUB_USERNAME/english-mastery"
elif [ "$HTTP_CODE" = "422" ]; then
    echo "⚠️  Repo zaten var, devam ediyorum..."
else
    echo "❌ Hata oluştu (HTTP $HTTP_CODE):"
    cat /tmp/gh-response.json
    echo ""
    echo "Manuel olarak github.com'da 'english-mastery' reposu oluştur, sonra bu scripti tekrar çalıştır."
    exit 1
fi

echo ""
echo "📤 Kod yükleniyor..."

# Git init ve push
git init 2>/dev/null
git add .
git commit -m "🚀 Initial commit — English Mastery AI Learning App

Features:
- 8-question level assessment (A1-C2)
- 4 categories: Interview, Tech Terms, Daily American, Business Email
- AI conversation practice with Claude API
- Personalized to user's English level
- Built with React 18 + Vite 6

Built for Turkish speakers in the USA." 2>/dev/null

git branch -M main 2>/dev/null
git remote remove origin 2>/dev/null
git remote add origin "https://$GITHUB_TOKEN@github.com/$GITHUB_USERNAME/english-mastery.git"
git push -u origin main --force

PUSH_STATUS=$?

# Token'ı remote'dan temizle (güvenlik)
git remote set-url origin "https://github.com/$GITHUB_USERNAME/english-mastery.git"

if [ $PUSH_STATUS -eq 0 ]; then
    echo ""
    echo "╔══════════════════════════════════════════════╗"
    echo "║  ✅ GitHub'a yüklendi!                       ║"
    echo "║                                              ║"
    echo "║  🔗 https://github.com/$GITHUB_USERNAME/english-mastery"
    echo "║                                              ║"
    echo "║  Şimdi Vercel'e deploy et:                   ║"
    echo "║  npx vercel                                  ║"
    echo "║                                              ║"
    echo "╚══════════════════════════════════════════════╝"
    echo ""
    
    # Tarayıcıda aç
    open "https://github.com/$GITHUB_USERNAME/english-mastery" 2>/dev/null
else
    echo ""
    echo "❌ Push başarısız oldu."
    echo "Token'ın 'repo' yetkisi olduğundan emin ol."
    echo "Veya manuel olarak:"
    echo "  git remote set-url origin https://github.com/$GITHUB_USERNAME/english-mastery.git"
    echo "  git push -u origin main"
fi
