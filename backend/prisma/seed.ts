import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Event Categories
  const categories = await Promise.all([
    prisma.eventCategory.upsert({
      where: { name: 'music' },
      update: {},
      create: {
        name: 'music',
        displayName: '音楽',
        description: '音楽関連のイベント',
        color: '#FF6B6B',
        icon: '🎵'
      }
    }),
    prisma.eventCategory.upsert({
      where: { name: 'art' },
      update: {},
      create: {
        name: 'art',
        displayName: 'アート',
        description: 'アート・美術関連のイベント',
        color: '#4ECDC4',
        icon: '🎨'
      }
    }),
    prisma.eventCategory.upsert({
      where: { name: 'food' },
      update: {},
      create: {
        name: 'food',
        displayName: 'グルメ',
        description: '食べ物・飲み物関連のイベント',
        color: '#45B7D1',
        icon: '🍽️'
      }
    }),
    prisma.eventCategory.upsert({
      where: { name: 'sports' },
      update: {},
      create: {
        name: 'sports',
        displayName: 'スポーツ',
        description: 'スポーツ関連のイベント',
        color: '#96CEB4',
        icon: '⚽'
      }
    }),
    prisma.eventCategory.upsert({
      where: { name: 'tech' },
      update: {},
      create: {
        name: 'tech',
        displayName: 'テクノロジー',
        description: 'IT・テクノロジー関連のイベント',
        color: '#FFEAA7',
        icon: '💻'
      }
    }),
    prisma.eventCategory.upsert({
      where: { name: 'business' },
      update: {},
      create: {
        name: 'business',
        displayName: 'ビジネス',
        description: 'ビジネス・起業関連のイベント',
        color: '#DDA0DD',
        icon: '💼'
      }
    }),
    prisma.eventCategory.upsert({
      where: { name: 'education' },
      update: {},
      create: {
        name: 'education',
        displayName: '教育',
        description: '教育・学習関連のイベント',
        color: '#98D8C8',
        icon: '📚'
      }
    }),
    prisma.eventCategory.upsert({
      where: { name: 'other' },
      update: {},
      create: {
        name: 'other',
        displayName: 'その他',
        description: 'その他のイベント',
        color: '#A8A8A8',
        icon: '🎪'
      }
    })
  ])

  console.log(`✅ Created ${categories.length} event categories`)

  // Premium Features
  const premiumFeatures = await Promise.all([
    prisma.premiumFeature.upsert({
      where: { name: 'priority_listing' },
      update: {},
      create: {
        name: 'priority_listing',
        displayName: '優先表示',
        description: 'イベント一覧で上位に表示されます',
        price: 500,
        currency: 'JPY',
        isActive: true
      }
    }),
    prisma.premiumFeature.upsert({
      where: { name: 'featured_badge' },
      update: {},
      create: {
        name: 'featured_badge',
        displayName: '注目バッジ',
        description: 'イベントに「注目」バッジが表示されます',
        price: 300,
        currency: 'JPY',
        isActive: true
      }
    }),
    prisma.premiumFeature.upsert({
      where: { name: 'custom_styling' },
      update: {},
      create: {
        name: 'custom_styling',
        displayName: 'カスタムスタイリング',
        description: 'イベントページのデザインをカスタマイズできます',
        price: 1000,
        currency: 'JPY',
        isActive: true
      }
    }),
    prisma.premiumFeature.upsert({
      where: { name: 'analytics' },
      update: {},
      create: {
        name: 'analytics',
        displayName: '詳細分析',
        description: 'イベントの詳細な分析データを確認できます',
        price: 800,
        currency: 'JPY',
        isActive: true
      }
    }),
    prisma.premiumFeature.upsert({
      where: { name: 'unlimited_images' },
      update: {},
      create: {
        name: 'unlimited_images',
        displayName: '画像無制限',
        description: 'イベントに無制限で画像をアップロードできます',
        price: 600,
        currency: 'JPY',
        isActive: true
      }
    })
  ])

  console.log(`✅ Created ${premiumFeatures.length} premium features`)

  console.log('🎉 Seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
